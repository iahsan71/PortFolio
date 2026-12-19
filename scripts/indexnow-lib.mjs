// IndexNow submitter. Dependency-free (Node >= 20). Not wired to any secret by itself.
// The key is a public verification token (it is served at /<key>.txt) but is still never logged.
import { createHash } from "node:crypto";

const DAY_MS = 86_400_000;
export const ENDPOINT = "https://api.indexnow.org/indexnow";

const decode = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'");

export function parseSitemap(xml) {
  const out = [];
  for (const m of xml.matchAll(/<url>([\s\S]*?)<\/url>/g)) {
    const loc = /<loc>\s*([^<]+?)\s*<\/loc>/.exec(m[1]);
    if (!loc) continue;
    const lm = /<lastmod>\s*([^<]+?)\s*<\/lastmod>/.exec(m[1]);
    out.push({ loc: decode(loc[1]), lastmod: lm ? lm[1] : null });
  }
  return out;
}

export function selectUrls(entries, { host, exclude = [] }) {
  const seen = new Set();
  const out = [];
  for (const e of entries) {
    let u;
    try { u = new URL(e.loc); } catch { continue; }
    if (u.protocol !== "https:" || u.hostname !== host) continue;
    if (exclude.some((p) => p && u.pathname.startsWith(p))) continue;
    if (seen.has(e.loc)) continue;
    seen.add(e.loc);
    out.push(e);
  }
  return out;
}

export function chunk(arr, size) {
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

export function buildPayload({ host, key, urls }) {
  return { host, key, keyLocation: `https://${host}/${key}.txt`, urlList: urls };
}

const sigOf = (e, hashes) => e.lastmod ?? hashes[e.loc] ?? null;

/** Decide what to submit. `apply(okSet)` returns the next state, advancing only submitted URLs. */
/**
 * First run (empty state): submit URLs whose lastmod is within `firstRunDays`, or, when `firstRunUrls` (a Set) is given,
 * exactly those URLs. The allow-list exists for sites whose sitemap lastmod is not a real per-page date.
 */
export function planSubmission({ entries, state, now, hashes = {}, minIntervalMs = DAY_MS, firstRunDays = 7, firstRunUrls = null }) {
  const firstRun = Object.keys(state).length === 0;
  const toSubmit = [];
  const decided = new Map();
  for (const e of entries) {
    const sig = sigOf(e, hashes);
    const prev = state[e.loc];
    if (firstRun) {
      const t = e.lastmod ? Date.parse(e.lastmod) : NaN;
      const wanted = firstRunUrls ? firstRunUrls.has(e.loc) : Number.isFinite(t) && now - t <= firstRunDays * DAY_MS;
      if (wanted) toSubmit.push(e.loc);
      decided.set(e.loc, { sig });
      continue;
    }
    if (sig === null) { if (prev) decided.set(e.loc, prev); continue; }
    const changed = !prev || prev.sig !== sig;
    if (!changed) { decided.set(e.loc, prev); continue; }
    if (prev?.submittedAt && now - prev.submittedAt < minIntervalMs) { decided.set(e.loc, prev); continue; }
    toSubmit.push(e.loc);
    decided.set(e.loc, { sig });
  }
  return {
    toSubmit,
    firstRun,
    apply(okSet) {
      const next = {};
      for (const [loc, v] of decided) {
        if (toSubmit.includes(loc)) {
          if (okSet.has(loc)) next[loc] = { sig: v.sig, submittedAt: now };
          else if (state[loc]) next[loc] = state[loc];
        } else if (firstRun) next[loc] = { sig: v.sig, submittedAt: null };
        else next[loc] = v;
      }
      return next;
    },
  };
}

const NO_RETRY = new Set([400, 403, 422]);

export async function submitBatch({ urls, host, key, fetchImpl = fetch, sleep = (ms) => new Promise((r) => setTimeout(r, ms)), maxAttempts = 3, baseDelayMs = 2000, endpoint = ENDPOINT }) {
  let status = null;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    let retryAfterMs = null;
    try {
      const r = await fetchImpl(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json; charset=utf-8" },
        body: JSON.stringify(buildPayload({ host, key, urls })),
      });
      status = r.status;
      if (status === 200 || status === 202) return { ok: true, status, attempts: attempt };
      if (NO_RETRY.has(status)) return { ok: false, status, attempts: attempt };
      const ra = Number(r.headers?.get?.("retry-after"));
      if (Number.isFinite(ra) && ra > 0) retryAfterMs = Math.min(ra * 1000, 60_000);
    } catch {
      status = null;
    }
    if (attempt < maxAttempts) await sleep(retryAfterMs ?? baseDelayMs * 4 ** (attempt - 1));
  }
  return { ok: false, status, attempts: maxAttempts };
}

export async function verifyKeyFile({ host, key, fetchImpl = fetch }) {
  try {
    const r = await fetchImpl(`https://${host}/${key}.txt`);
    return r.status === 200 && (await r.text()).trim() === key;
  } catch {
    return false;
  }
}

const sha = (s) => `sha256:${createHash("sha256").update(s).digest("hex")}`;

/** Full job. All I/O is injected so it can be tested; the key is never passed to `log`. */
export async function run({ env, fetchImpl = fetch, sleep, now = Date.now(), readState, writeState, log = console.log }) {
  const siteUrl = (env.SITE_URL ?? "").replace(/\/+$/, "");
  if (!siteUrl) { log("indexnow: SITE_URL is not set"); return 1; }
  const host = new URL(siteUrl).hostname;
  const key = env.INDEXNOW_KEY;
  const dry = ["1", "true"].includes(String(env.DRY_RUN ?? "").toLowerCase());
  if (!key && !dry) { log(`indexnow: skipped, INDEXNOW_KEY is not configured (host=${host})`); return 0; }

  const sm = await fetchImpl(`${siteUrl}/sitemap.xml`);
  if (sm.status !== 200) { log(`indexnow: sitemap fetch failed host=${host} status=${sm.status}`); return 1; }
  const exclude = (env.INDEXNOW_EXCLUDE ?? "").split(",").map((s) => s.trim()).filter(Boolean);
  const entries = selectUrls(parseSitemap(await sm.text()), { host, exclude });

  const hashes = {};
  for (const e of entries.filter((x) => !x.lastmod).slice(0, 50)) {
    try { hashes[e.loc] = sha(await (await fetchImpl(e.loc)).text()); } catch { /* leave unsigned */ }
  }

  const state = await readState();
  const firstRunDays = env.INDEXNOW_FIRST_RUN_DAYS === undefined || env.INDEXNOW_FIRST_RUN_DAYS === "" ? 7 : Number(env.INDEXNOW_FIRST_RUN_DAYS);
  const allow = (env.INDEXNOW_FIRST_RUN_URLS ?? "").split(/[\s,]+/).filter(Boolean);
  const firstRunUrls = allow.length ? new Set(allow) : null;
  const plan = planSubmission({ entries, state, now, hashes, firstRunDays, firstRunUrls });
  log(`indexnow: host=${host} sitemap_urls=${entries.length} to_submit=${plan.toSubmit.length} first_run=${plan.firstRun}`);
  if (plan.firstRun) {
    log(firstRunUrls
      ? `indexnow: first run uses an allow-list of ${firstRunUrls.size} URL(s), not lastmod`
      : `indexnow: first run submits URLs with lastmod in the last ${firstRunDays} day(s) (INDEXNOW_FIRST_RUN_DAYS)`);
    if (firstRunUrls) for (const u of firstRunUrls) if (!entries.some((e) => e.loc === u)) log(`::warning::indexnow: allow-listed URL is not in the sitemap: ${u}`);
  }

  // Safety valve: an unexpectedly large change set (for example a lastmod bump on every page)
  // is never sent automatically. Nothing is submitted and no state is saved, so it is reported
  // on every run until a person decides.
  const maxUrls = env.INDEXNOW_MAX_URLS === undefined || env.INDEXNOW_MAX_URLS === "" ? 100 : Number(env.INDEXNOW_MAX_URLS);
  if (plan.toSubmit.length > maxUrls) {
    log(`::error::indexnow: ${plan.toSubmit.length} URLs would be submitted, above the safety cap of ${maxUrls}; nothing submitted and no state saved (host=${host})`);
    return 1;
  }

  if (dry) {
    // The key itself is never printed. keyLocation is shown with the key replaced by ***.
    log(`indexnow: dry-run request: POST ${ENDPOINT} body={host:"${host}", key:"***", keyLocation:"https://${host}/${key ? "***" : "<INDEXNOW_KEY>"}.txt", urlList:[${plan.toSubmit.length} URL(s)]}`);
    if (key) log(`indexnow: dry-run key file reachable at keyLocation: ${await verifyKeyFile({ host, key, fetchImpl })}`);
    else log("indexnow: dry-run has no INDEXNOW_KEY, so the key file was not checked");
    for (const u of plan.toSubmit) log(`indexnow: dry-run would submit ${u}`);
    log("indexnow: dry-run, nothing submitted and no state written");
    return 0;
  }
  if (plan.toSubmit.length === 0) { await writeState(plan.apply(new Set())); return 0; }

  if (!(await verifyKeyFile({ host, key, fetchImpl }))) {
    log(`::warning::indexnow: key file is not reachable at https://${host}/<key>.txt yet; nothing submitted`);
    return 0;
  }

  const ok = new Set();
  let failed = false;
  for (const batch of chunk(plan.toSubmit, 100)) {
    const r = await submitBatch({ urls: batch, host, key, fetchImpl, sleep });
    log(`indexnow: host=${host} urls=${batch.length} status=${r.status ?? "network_error"} attempts=${r.attempts}`);
    if (r.ok) batch.forEach((u) => ok.add(u)); else failed = true;
  }
  await writeState(plan.apply(ok));
  return failed ? 1 : 0;
}
