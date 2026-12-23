# Portfolio audit (www.ahsanafzal.com)

Audit date: 2026-12-23. Source: repository inspection plus local `tsc` and `next build`. Nothing here was verified against Search Console, GA4, Clarity or Vercel dashboards (all unverified).

## Stack
Next.js 14.2.35 (App Router, `src/app`), React 18.3.1, TypeScript 6, Bootstrap + SCSS, framer-motion 11. No Tailwind, no Three.js, no GSAP. Deployed on Vercel.

## Routes (16 sitemap URLs)
| Route | Notes |
|---|---|
| `/` | Home. Canonical set in root metadata. |
| `/about/` | Own metadata and canonical. |
| `/work/` | Project index. |
| `/work/[slug]/` | 6 case studies. Each has SoftwareApplication, BreadcrumbList and FAQPage JSON-LD. |
| `/privacy/` | Discloses GA4 and Clarity. |
| `/games/` + 5 games (`zip`, `signal`, `flood`, `merge`, `mines`) | Arcade section. |
| `/llms-full.txt` | Route handler. `public/llms.txt` is static. |
| `not-found` | Custom 404. |

## Must not break
- Contact and resume links (`public/Ahsan_Afzal_Resume.pdf`).
- Case study URLs and their structured data.
- The Person JSON-LD with `@id` `https://www.ahsanafzal.com/#person`. The other four sites reuse this id.
- IndexNow key file and the `postbuild` script (`scripts/write-indexnow-key.mjs`).
- Games under `/games/*`.

## SEO baseline
- Sitemap: `src/app/sitemap.ts`, 16 URLs with git-derived `lastmod` (falls back to file mtime or a fixed date on shallow clones).
- `public/robots.txt`: allows `*`, OAI-SearchBot, Claude-SearchBot, PerplexityBot, GPTBot, ClaudeBot and others. Blocks CCBot and Bytespider. Googlebot and Bingbot are not blocked.
- Titles use "Ahsan Afzal | Full Stack AI Engineer" with template `%s | Ahsan Afzal`.
- Canonicals are set per route with trailing slashes.
- JSON-LD: one Person in the root layout (sameAs from `src/lib/siteLinks.ts`), BreadcrumbList via `BreadcrumbData` client component, plus the case-study types above.
- Wording still reading "Full Stack AI Developer": `About.tsx`, `Contact.tsx`, `Footer.tsx`, `Hero.tsx`, `faqData.ts`, `portfolioData.ts`, `about/page.tsx`, `manifest.json`, `llms.txt`, and the resume PDF (binary, not editable here).

## Analytics
One instance of each in `src/app/layout.tsx`: GoogleAnalytics, Clarity, Vercel Analytics, SpeedInsights. No duplicates found. Consent behaviour is described on `/privacy/`.

## Quality gates (this branch, before changes)
| Check | Result |
|---|---|
| `tsc --noEmit` | pass |
| `npm run test:indexnow` | pass |
| `next build` | pass |
| Lint | not configured as a script (eslint 8 config exists in `package.json`) |
| App tests | none (only IndexNow script tests) |

## Dependencies
Next 14.2.35 is not the latest patched release; see the upgrade branch. Detailed `npm audit` output is intentionally not committed (public repo).

## Gaps
- No Lighthouse or field Core Web Vitals data was collected here.
- Photo `public/ahsan-afzal.jpg` did not exist at audit time.

## Status since audit
Updated 2026-12-23, after the changes below were merged to `main`. The sections above describe the repository before them.

- **Framework:** now Next.js 16.5.3 and React 19.3.1 (was Next 14.2.35, React 18.3.1). framer-motion is 15.0.3 and lucide-react 0.577.0, because the old versions do not support React 19. The sitemap sets `dynamic = "force-static"` as the static export requires.
- **Dependencies:** no known vulnerabilities in production dependencies. Some advisories remain in dev tooling and need a forced upgrade; they are not listed here because this repository is public.
- **Identity:** the real photo (`public/ahsan-afzal.jpg`, a 1122x1122 crop; `ahsan-afzal-256.jpg` for the Hero avatar) is shown in the Hero and on `/about`. `/about` has a ProfilePage whose `mainEntity` is the shared Person `@id`. The Person JSON-LD no longer carries email or `alumniOf` and now has the photo and Gujrat locality. "Full Stack AI Developer" became "Full Stack AI Engineer" everywhere it described the owner, and location reads "Gujrat, Pakistan". Shared constants are in `src/lib/identity.ts`.
- **Performance:** `main > #home ~ *` uses `content-visibility: auto`. A trace showed three full-tree layouts; the change skips layout of below-the-fold sections. Lighthouse medians of 5 on a noisy machine: TBT 110 ms after, against 150 ms and 409 ms in two baseline sets. Screenshots were not compared.
- **3D pilot:** `/lab` (noindex, not in the sitemap) loads a procedural three.js scene through a lazy wrapper. The 3D chunk is about 932 KB raw and 246 KB gzipped, referenced by no page HTML. The home page's initial JS is unchanged at 917,944 bytes.
- **CI:** `.github/workflows/ci.yml` runs typecheck and build on pull requests, with no secrets.
- **Still open:** no lint script; no application tests (only the IndexNow script tests); no field Core Web Vitals data.
