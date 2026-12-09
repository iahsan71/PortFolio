# IndexNow for www.ahsanafzal.com

After a successful **Production** deployment, `.github/workflows/indexnow.yml` runs `scripts/indexnow-submit.mjs`,
which reads `https://www.ahsanafzal.com/sitemap.xml` and submits only new or changed URLs to IndexNow
(Bing, Yandex, Naver, Seznam, Yep). **Google does not use IndexNow**, and a submission is a hint, not a guarantee of indexing.

- **Key file:** this is a static export with no server routes, so `scripts/write-indexnow-key.mjs` (npm `postbuild`) writes `out/<INDEXNOW_KEY>.txt` from the build environment variable. The key is never committed. If the variable is missing or malformed nothing is written and the build still succeeds.
- **Secrets / env (not set by this PR):** `INDEXNOW_KEY` as a GitHub Actions secret and as a Vercel Production environment variable
  (a 8-128 character value of letters, digits and dashes, for example `openssl rand -hex 16`). The key is public once the key file
  is live; it is still never logged. Without the secret the workflow skips cleanly.
- **Duplicates:** state (`url -> lastmod or content hash, submittedAt`) is cached between runs; a URL is not resubmitted within 24 hours.
  The first run only records a baseline snapshot of the sitemap and submits nothing (`INDEXNOW_FIRST_RUN_DAYS: "0"` in the workflow; raise it, e.g. to 7, to also submit recently changed URLs on the first run).
- **Retries:** 429/5xx/network errors retry up to 3 times (2 s, 8 s, or Retry-After); 400/403/422 are never retried.
- **Try it safely:** `SITE_URL=https://www.ahsanafzal.com DRY_RUN=1 node scripts/indexnow-submit.mjs` (no key needed, submits nothing), or run the
  workflow manually (it defaults to a dry run). Tests: `npm run test:indexnow`.
