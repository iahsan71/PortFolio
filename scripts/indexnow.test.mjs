import test from "node:test";
import assert from "node:assert/strict";
import {
  parseSitemap, selectUrls, planSubmission, chunk, buildPayload, submitBatch, verifyKeyFile, run,
} from "./indexnow-lib.mjs";

const NOW = Date.parse("2026-12-10T12:00:00Z");
const DAY = 86_400_000;
const KEY = "0123456789abcdef0123456789abcdef";
const xml = (rows) => `<?xml version="1.0"?><urlset>${rows.map(([l, m]) => `<url><loc>${l}</loc>${m ? `<lastmod>${m}</lastmod>` : ""}</url>`).join("")}</urlset>`;
const res = (status, headers = {}, body = "") => ({ ok: status >= 200 && status < 300, status, headers: { get: (k) => headers[k.toLowerCase()] ?? null }, text: async () => body });

test("parseSitemap reads loc and optional lastmod, decoding &amp;", () => {
  const e = parseSitemap(xml([["https://a.com/x?a=1&amp;b=2", "2026-12-09"], ["https://a.com/y", null]]));
  assert.deepEqual(e, [{ loc: "https://a.com/x?a=1&b=2", lastmod: "2026-12-09" }, { loc: "https://a.com/y", lastmod: null }]);
});

test("selectUrls keeps only https URLs on the host, drops excluded prefixes and duplicates", () => {
  const entries = [
    { loc: "https://a.com/", lastmod: null }, { loc: "https://a.com/", lastmod: null },
    { loc: "http://a.com/insecure", lastmod: null }, { loc: "https://b.com/other", lastmod: null },
    { loc: "https://a.com/report/123", lastmod: null }, { loc: "https://a.com/guides/x", lastmod: null },
  ];
  const out = selectUrls(entries, { host: "a.com", exclude: ["/report/", "/api/"] });
  assert.deepEqual(out.map((e) => e.loc), ["https://a.com/", "https://a.com/guides/x"]);
});

test("first run (no state) submits only URLs modified in the last 7 days and records everything", () => {
  const entries = [
    { loc: "https://a.com/new", lastmod: new Date(NOW - 2 * DAY).toISOString() },
    { loc: "https://a.com/old", lastmod: new Date(NOW - 30 * DAY).toISOString() },
    { loc: "https://a.com/nolastmod", lastmod: null },
  ];
  const plan = planSubmission({ entries, state: {}, now: NOW });
  assert.deepEqual(plan.toSubmit, ["https://a.com/new"]);
  const next = plan.apply(new Set(plan.toSubmit));
  assert.equal(Object.keys(next).length, 3);
  assert.equal(next["https://a.com/old"].submittedAt, null);
});

test("later runs submit new URLs and changed lastmod, not unchanged ones", () => {
  const state = {
    "https://a.com/same": { sig: "2026-12-01", submittedAt: NOW - 5 * DAY },
    "https://a.com/changed": { sig: "2026-12-01", submittedAt: NOW - 5 * DAY },
  };
  const entries = [
    { loc: "https://a.com/same", lastmod: "2026-12-01" },
    { loc: "https://a.com/changed", lastmod: "2026-12-09" },
    { loc: "https://a.com/brandnew", lastmod: "2026-12-10" },
  ];
  const plan = planSubmission({ entries, state, now: NOW });
  assert.deepEqual(plan.toSubmit.sort(), ["https://a.com/brandnew", "https://a.com/changed"]);
});

test("a URL submitted within 24h is not submitted again and its change is kept for later", () => {
  const state = { "https://a.com/p": { sig: "2026-12-09", submittedAt: NOW - 3 * 3600_000 } };
  const plan = planSubmission({ entries: [{ loc: "https://a.com/p", lastmod: "2026-12-10" }], state, now: NOW });
  assert.deepEqual(plan.toSubmit, []);
  assert.equal(plan.apply(new Set())["https://a.com/p"].sig, "2026-12-09");
});

test("state only advances for URLs that were actually submitted", () => {
  const entries = [{ loc: "https://a.com/a", lastmod: "2026-12-10" }, { loc: "https://a.com/b", lastmod: "2026-12-10" }];
  const plan = planSubmission({ entries, state: { x: { sig: "1", submittedAt: 1 } }, now: NOW });
  const next = plan.apply(new Set(["https://a.com/a"]));
  assert.equal(next["https://a.com/a"].submittedAt, NOW);
  assert.equal(next["https://a.com/b"], undefined);
});

test("pages without lastmod use a content hash as their signature", () => {
  const state = { "https://a.com/p": { sig: "sha256:aaa", submittedAt: NOW - 5 * DAY } };
  const entries = [{ loc: "https://a.com/p", lastmod: null }];
  assert.deepEqual(planSubmission({ entries, state, now: NOW, hashes: { "https://a.com/p": "sha256:aaa" } }).toSubmit, []);
  assert.deepEqual(planSubmission({ entries, state, now: NOW, hashes: { "https://a.com/p": "sha256:bbb" } }).toSubmit, ["https://a.com/p"]);
});

test("chunk splits into batches and buildPayload has the documented shape", () => {
  assert.deepEqual(chunk([1, 2, 3, 4, 5], 2), [[1, 2], [3, 4], [5]]);
  assert.deepEqual(buildPayload({ host: "a.com", key: KEY, urls: ["https://a.com/x"] }), {
    host: "a.com", key: KEY, keyLocation: `https://a.com/${KEY}.txt`, urlList: ["https://a.com/x"],
  });
});

test("submitBatch: 200 and 202 are success", async () => {
  for (const s of [200, 202]) {
    const r = await submitBatch({ urls: ["u"], host: "a.com", key: KEY, fetchImpl: async () => res(s), sleep: async () => {} });
    assert.deepEqual([r.ok, r.status, r.attempts], [true, s, 1]);
  }
});

test("submitBatch: 429 then success retries with exponential backoff and honours Retry-After", async () => {
  const sleeps = []; const codes = [429, 503, 200];
  const r = await submitBatch({ urls: ["u"], host: "a.com", key: KEY, fetchImpl: async () => res(codes.shift()), sleep: async (ms) => sleeps.push(ms) });
  assert.deepEqual([r.ok, r.attempts], [true, 3]);
  assert.deepEqual(sleeps, [2000, 8000]);
  const sleeps2 = []; const c2 = [429, 200];
  await submitBatch({ urls: ["u"], host: "a.com", key: KEY, fetchImpl: async () => (c2.length === 2 ? (c2.shift(), res(429, { "retry-after": "5" })) : res(200)), sleep: async (ms) => sleeps2.push(ms) });
  assert.deepEqual(sleeps2, [5000]);
});

test("submitBatch: gives up after 3 attempts on 5xx and on network errors", async () => {
  let n = 0;
  const r = await submitBatch({ urls: ["u"], host: "a.com", key: KEY, fetchImpl: async () => { n++; return res(500); }, sleep: async () => {} });
  assert.deepEqual([r.ok, r.attempts, n], [false, 3, 3]);
  let m = 0;
  const r2 = await submitBatch({ urls: ["u"], host: "a.com", key: KEY, fetchImpl: async () => { m++; throw new Error("boom"); }, sleep: async () => {} });
  assert.deepEqual([r2.ok, r2.attempts, m], [false, 3, 3]);
});

test("submitBatch: 400, 403 and 422 are never retried", async () => {
  for (const s of [400, 403, 422]) {
    let n = 0;
    const r = await submitBatch({ urls: ["u"], host: "a.com", key: KEY, fetchImpl: async () => { n++; return res(s); }, sleep: async () => {} });
    assert.deepEqual([r.ok, r.status, r.attempts, n], [false, s, 1, 1]);
  }
});

test("verifyKeyFile requires the key file to contain exactly the key", async () => {
  assert.equal(await verifyKeyFile({ host: "a.com", key: KEY, fetchImpl: async () => res(200, {}, `${KEY}\n`) }), true);
  assert.equal(await verifyKeyFile({ host: "a.com", key: KEY, fetchImpl: async () => res(200, {}, "other") }), false);
  assert.equal(await verifyKeyFile({ host: "a.com", key: KEY, fetchImpl: async () => res(404) }), false);
});

function harness({ key = KEY, sitemap, extraEnv = {}, state = {}, submitStatus = 200 } = {}) {
  const logs = []; const calls = []; let saved = null;
  return {
    logs, calls, get saved() { return saved; },
    opts: {
      env: { SITE_URL: "https://a.com", ...(key ? { INDEXNOW_KEY: key } : {}), ...extraEnv },
      now: NOW, sleep: async () => {},
      readState: async () => state, writeState: async (s) => { saved = s; },
      log: (line) => logs.push(line),
      fetchImpl: async (url, init) => {
        calls.push([String(url), init?.method ?? "GET"]);
        if (String(url).endsWith("/sitemap.xml")) return res(200, {}, sitemap);
        if (String(url).endsWith(`/${KEY}.txt`)) return res(200, {}, KEY);
        if (String(url).includes("indexnow")) return res(submitStatus);
        return res(200, {}, "<html>page</html>");
      },
    },
  };
}

test("run: without INDEXNOW_KEY it skips cleanly and submits nothing", async () => {
  const h = harness({ key: null, sitemap: xml([["https://a.com/x", "2026-12-10"]]) });
  const code = await run(h.opts);
  assert.equal(code, 0);
  assert.equal(h.calls.filter((c) => c[0].includes("indexnow")).length, 0);
  assert.match(h.logs.join("\n"), /not configured/);
});

test("run: dry run lists URLs, submits nothing and writes no state", async () => {
  const h = harness({ sitemap: xml([["https://a.com/x", "2026-12-10"]]), state: { z: { sig: "1", submittedAt: 1 } }, extraEnv: { DRY_RUN: "1" } });
  assert.equal(await run(h.opts), 0);
  assert.equal(h.calls.filter((c) => c[0].includes("indexnow")).length, 0);
  assert.equal(h.saved, null);
  assert.match(h.logs.join("\n"), /dry-run/);
});

test("run: submits changed URLs once, saves state, and never logs the key", async () => {
  const h = harness({ sitemap: xml([["https://a.com/x", "2026-12-10"], ["https://a.com/report/1", "2026-12-10"]]), state: { z: { sig: "1", submittedAt: 1 } }, extraEnv: { INDEXNOW_EXCLUDE: "/report/" } });
  assert.equal(await run(h.opts), 0);
  const posts = h.calls.filter((c) => c[1] === "POST");
  assert.equal(posts.length, 1);
  assert.ok(h.saved["https://a.com/x"].submittedAt === NOW);
  assert.ok(!h.logs.join("\n").includes(KEY), "key must not appear in logs");
  // second run with the saved state submits nothing
  const h2 = harness({ sitemap: xml([["https://a.com/x", "2026-12-10"]]), state: h.saved });
  await run(h2.opts);
  assert.equal(h2.calls.filter((c) => c[1] === "POST").length, 0);
});

test("run: returns 1 when a batch fails permanently, and does not log the key", async () => {
  const h = harness({ sitemap: xml([["https://a.com/x", "2026-12-10"]]), state: { z: { sig: "1", submittedAt: 1 } }, submitStatus: 403 });
  assert.equal(await run(h.opts), 1);
  assert.ok(!h.logs.join("\n").includes(KEY));
  assert.equal(h.saved?.["https://a.com/x"], undefined);
});

test("run: warns and exits 0 when the key file is not reachable yet", async () => {
  const h = harness({ sitemap: xml([["https://a.com/x", "2026-12-10"]]), state: { z: { sig: "1", submittedAt: 1 } } });
  const orig = h.opts.fetchImpl;
  h.opts.fetchImpl = async (u, i) => (String(u).endsWith(`/${KEY}.txt`) ? res(404) : orig(u, i));
  assert.equal(await run(h.opts), 0);
  assert.equal(h.calls.filter((c) => c[1] === "POST").length, 0);
  assert.match(h.logs.join("\n"), /key file/i);
});

test("run: INDEXNOW_FIRST_RUN_DAYS=0 only records a baseline on the first run", async () => {
  const h = harness({ sitemap: xml([["https://a.com/x", "2026-12-10"]]), extraEnv: { INDEXNOW_FIRST_RUN_DAYS: "0" } });
  assert.equal(await run(h.opts), 0);
  assert.equal(h.calls.filter((c) => c[1] === "POST").length, 0);
  assert.equal(h.saved["https://a.com/x"].submittedAt, null);
});

test("run: refuses to submit more URLs than INDEXNOW_MAX_URLS, submits nothing and saves no state", async () => {
  const rows = Array.from({ length: 6 }, (_, i) => [`https://a.com/p${i}`, "2026-12-10"]);
  const h = harness({ sitemap: xml(rows), state: { z: { sig: "1", submittedAt: 1 } }, extraEnv: { INDEXNOW_MAX_URLS: "5" } });
  assert.equal(await run(h.opts), 1);
  assert.equal(h.calls.filter((c) => c[1] === "POST").length, 0);
  assert.equal(h.saved, null);
  assert.match(h.logs.join("\n"), /safety cap/);
  assert.ok(!h.logs.join("\n").includes(KEY));
});

test("run: submits when the number of URLs is within the cap", async () => {
  const rows = Array.from({ length: 5 }, (_, i) => [`https://a.com/p${i}`, "2026-12-10"]);
  const h = harness({ sitemap: xml(rows), state: { z: { sig: "1", submittedAt: 1 } }, extraEnv: { INDEXNOW_MAX_URLS: "5" } });
  assert.equal(await run(h.opts), 0);
  assert.equal(h.calls.filter((c) => c[1] === "POST").length, 1);
});

test("run: the default cap is 100, so a 101-URL change set is refused", async () => {
  const rows = Array.from({ length: 101 }, (_, i) => [`https://a.com/p${i}`, "2026-12-10"]);
  const h = harness({ sitemap: xml(rows), state: { z: { sig: "1", submittedAt: 1 } } });
  assert.equal(await run(h.opts), 1);
  assert.equal(h.calls.filter((c) => c[1] === "POST").length, 0);
});

test("run: a scheduled-style run with an empty state and first-run days 0 never submits (baseline only)", async () => {
  const rows = Array.from({ length: 60 }, (_, i) => [`https://a.com/p${i}`, "2026-12-10"]);
  const h = harness({ sitemap: xml(rows), extraEnv: { INDEXNOW_FIRST_RUN_DAYS: "0" } });
  assert.equal(await run(h.opts), 0);
  assert.equal(h.calls.filter((c) => c[1] === "POST").length, 0);
  assert.equal(Object.keys(h.saved).length, 60);
});

test("run: first-run dry run with 14 days lists recent URLs, prints endpoint and masked keyLocation, never the key", async () => {
  const rows = [["https://a.com/new", "2026-12-09"], ["https://a.com/mid", "2026-12-01"], ["https://a.com/old", "2026-11-01"]];
  const h = harness({ sitemap: xml(rows), extraEnv: { DRY_RUN: "1", INDEXNOW_FIRST_RUN_DAYS: "14" } });
  assert.equal(await run(h.opts), 0);
  const out = h.logs.join("\n");
  assert.match(out, /first_run=true/);
  assert.match(out, /dry-run would submit https:\/\/a\.com\/new/);
  assert.match(out, /dry-run would submit https:\/\/a\.com\/mid/);
  assert.doesNotMatch(out, /dry-run would submit https:\/\/a\.com\/old/);
  assert.match(out, /POST https:\/\/api\.indexnow\.org\/indexnow/);
  assert.match(out, /keyLocation:"https:\/\/a\.com\/\*\*\*\.txt"/);
  assert.ok(!out.includes(KEY), "the key is never logged");
  assert.equal(h.calls.filter((c) => c[1] === "POST").length, 0);
  assert.equal(h.saved, null);
});

test("run: first run with INDEXNOW_FIRST_RUN_URLS submits exactly the allow-list, ignoring lastmod", async () => {
  const rows = [["https://a.com/a", "2026-12-10"], ["https://a.com/b", "2026-12-10"], ["https://a.com/c", "2026-12-10"]];
  const h = harness({ sitemap: xml(rows), extraEnv: { DRY_RUN: "1", INDEXNOW_FIRST_RUN_URLS: "https://a.com/b, https://a.com/missing", INDEXNOW_FIRST_RUN_DAYS: "14" } });
  assert.equal(await run(h.opts), 0);
  const out = h.logs.join("\n");
  assert.match(out, /to_submit=1 first_run=true/);
  assert.match(out, /dry-run would submit https:\/\/a\.com\/b/);
  assert.doesNotMatch(out, /would submit https:\/\/a\.com\/a/);
  assert.match(out, /allow-listed URL is not in the sitemap: https:\/\/a\.com\/missing/);
});
