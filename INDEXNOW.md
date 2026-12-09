# IndexNow for www.ahsanafzal.com

After a successful **Production** deployment, and once a week, `.github/workflows/indexnow.yml` runs `scripts/indexnow-submit.mjs`,
which reads `https://www.ahsanafzal.com/sitemap.xml` and submits only new or changed URLs to IndexNow
(Bing, Yandex, Naver, Seznam, Yep). **Google does not use IndexNow**, and a submission is a hint, not a guarantee of indexing.

- **Key file:** this is a static export with no server routes, so `scripts/write-indexnow-key.mjs` (npm `postbuild`) writes `out/<INDEXNOW_KEY>.txt` from the build environment variable. The key is never committed. If the variable is missing or malformed nothing is written and the build still succeeds.
- **Secrets / env (not set by this PR):** `INDEXNOW_KEY` as a GitHub Actions secret and as a Vercel Production environment variable
  (8-128 characters of letters, digits and dashes, for example `openssl rand -hex 16`). The key is public once the key file
  is live; it is still never logged.
- **Key missing:** the first step of the job checks the secret. If `INDEXNOW_KEY` is not set, the job stops there: it does not read the
  sitemap, restore or save the cache, or submit anything (it only prints "IndexNow is not configured"). This applies to deployment and
  scheduled runs alike. A manual run still works as a dry run without the key.
- **First run is baseline-only:** with no saved snapshot, the run records the current sitemap and submits nothing
  (`INDEXNOW_FIRST_RUN_DAYS: "0"`).
- **Weekly run (Monday, UTC):** incremental, exactly like a deployment run. It compares the live sitemap with the saved snapshot and submits only
  URLs that are new or changed since then. It cannot send the whole sitemap: unchanged URLs are skipped, a URL is not resubmitted within
  24 hours, and a run that would send more than `INDEXNOW_MAX_URLS` (100) URLs refuses, submits nothing, saves no state and fails visibly.
  Reading the snapshot also keeps it from being evicted (GitHub deletes caches unused for 7 days). If the snapshot is ever lost, the next
  run re-baselines instead of submitting everything.
- **Retries:** 429/5xx/network errors retry up to 3 times (2 s, 8 s, or Retry-After); 400/403/422 are never retried.
- **Pinned actions:** `actions/checkout` v4.4.0, `actions/setup-node` v4.4.0 and `actions/cache` v4.3.0, pinned to full commit SHAs
  (version in the comment). Update them deliberately.
- **Try it safely:** `SITE_URL=https://www.ahsanafzal.com DRY_RUN=1 node scripts/indexnow-submit.mjs` (no key needed, submits nothing), or run the
  workflow manually (it defaults to a dry run). Tests: `npm run test:indexnow`.
