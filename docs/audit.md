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
