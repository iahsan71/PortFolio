#!/usr/bin/env node
// Usage: SITE_URL=https://example.com INDEXNOW_KEY=... node scripts/indexnow-submit.mjs
// Env: DRY_RUN=1 (print only), INDEXNOW_EXCLUDE=/report/,/api/ (path prefixes), INDEXNOW_STATE (default .indexnow-state.json)
import { readFile, writeFile } from "node:fs/promises";
import { run } from "./indexnow-lib.mjs";

// --dry-run prints the URLs without sending anything (same as DRY_RUN=1).
if (process.argv.includes("--dry-run")) process.env.DRY_RUN = "1";

const stateFile = process.env.INDEXNOW_STATE || ".indexnow-state.json";
const code = await run({
  env: process.env,
  readState: async () => { try { return JSON.parse(await readFile(stateFile, "utf8")); } catch { return {}; } },
  writeState: async (s) => writeFile(stateFile, JSON.stringify(s, null, 1)),
});
process.exit(code);
