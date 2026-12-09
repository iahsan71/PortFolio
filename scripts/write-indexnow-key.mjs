// Writes the IndexNow verification file into the static export (out/<key>.txt).
// The key comes from the build environment only; nothing is written (and the build still
// succeeds) when INDEXNOW_KEY is missing or is not a valid IndexNow key (8-128 of A-Z a-z 0-9 -).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

export function writeIndexNowKey({ key = process.env.INDEXNOW_KEY, outDir = "out", log = console.log } = {}) {
  if (!key) {
    log("indexnow: INDEXNOW_KEY not set, no key file written");
    return null;
  }
  if (!/^[A-Za-z0-9-]{8,128}$/.test(key)) {
    log("indexnow: INDEXNOW_KEY has an invalid shape, no key file written");
    return null;
  }
  mkdirSync(outDir, { recursive: true });
  const file = join(outDir, `${key}.txt`);
  writeFileSync(file, key);
  log("indexnow: key file written to the export");
  return file;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeIndexNowKey();
}
