import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, readdirSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { writeIndexNowKey } from "./write-indexnow-key.mjs";

const KEY = "0123456789abcdef0123456789abcdef";
const tmp = () => join(mkdtempSync(join(tmpdir(), "ixkey-")), "out");

test("writes out/<key>.txt containing exactly the key", () => {
  const outDir = tmp();
  const logs = [];
  const f = writeIndexNowKey({ key: KEY, outDir, log: (l) => logs.push(l) });
  assert.ok(f.endsWith(`${KEY}.txt`));
  assert.equal(readFileSync(f, "utf8"), KEY);
  assert.ok(!logs.join("\n").includes(KEY), "key must not be logged");
});

test("writes nothing, and does not fail, when the key is missing", () => {
  const outDir = tmp();
  assert.equal(writeIndexNowKey({ key: undefined, outDir, log: () => {} }), null);
  assert.equal(existsSync(outDir), false);
});

test("rejects keys with an invalid shape (path traversal, spaces, too short/long)", () => {
  for (const bad of ["short", "../../etc/passwd", "has space in it!", "a".repeat(129), "key.with.dots.1234"]) {
    const outDir = tmp();
    assert.equal(writeIndexNowKey({ key: bad, outDir, log: () => {} }), null, bad);
    assert.equal(existsSync(outDir), false);
  }
});
