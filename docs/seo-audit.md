# SEO and AdSense audit (Step 0)

Date: 26 December 2026. Measured on the production build of commit `7d4290a` and on https://docbrio.me.

## What the site is

DocBrio is a set of 31 online tools that run in the visitor's browser: PDF tools (merge, edit, sign, crop), document
converters (PDF, Word, Excel, PowerPoint, JPG), image converters and editors, and a few generators and text tools.
It also has 28 guides under `/blog/`. It hosts no downloadable books or papers, so there is no third party PDF
copyright risk.

## Framework and rendering

Next.js 14 (App Router) with `output: 'export'`, hosted on Cloudflare. Every page is static HTML, so all article and
tool text is in the HTML response. Only the tool widgets need JavaScript.

## Already in good shape

- AdSense script once in the `<head>` of every page (from `NEXT_PUBLIC_ADSENSE_ID`), `ads.txt` served.
- `http` and `www` redirect with one 301 to `https://docbrio.me/`. Unknown URLs return 404.
- `robots.txt` allows everything and points to `sitemap.xml` (66 URLs). No public page is `noindex`.
- One H1 and a canonical tag on every public page. No broken internal links, no placeholder or "coming soon" page.
- About, Contact, Privacy Policy and Terms exist. `lang="en"`, charset and viewport are set.

## Lighthouse, mobile, live site

| Page | Performance | SEO | LCP | CLS |
|---|---|---|---|---|
| `/` | 80 | 100 | 4.9 s | 0 |
| `/tools/merge-pdf/` | 94 | 100 | 1.2 s | 0 |

## Problems, ranked

1. **The main PDF tool pages are thin.** Visible words including page chrome inside `<main>`: merge-pdf 249,
   word-to-pdf 286, pdf-to-excel 324, pdf-to-word 343, powerpoint-to-pdf 352, crop-pdf 363, sign-pdf 379,
   pdf-to-powerpoint 387, edit-pdf 408, password-generator 239, qr-code-generator 235, word-counter 230,
   case-converter 216. Target is 600+.
2. **Image converter pages and guides overlap.** 12 format pairs each have a long tool page and a long
   `how-to-convert-…` guide on the same subject. Reviewers can read this as repetitive content.
3. **Popular tools are missing:** compress PDF, split PDF, rotate PDF.
4. **Missing PDF guides** from the plan: compress without losing quality, reduce size for email, safety of online
   tools, PDF vs DOCX, sign on a phone, PDF will not open, images to PDF on a phone.
5. **Snippets:** most guide titles are over 60 characters; many descriptions are under 120.
6. **Sharing and structured data:** no `og:image`, no Twitter card, no `WebApplication` or `BreadcrumbList`
   JSON-LD, no visible breadcrumbs.
7. **Trust pages:** no Disclaimer; Terms is 172 words.
8. **Internal links:** nothing links to `/tools/`; the home page does not link to guides.
9. **Sitemap:** every URL gets the build time as `lastmod`.
10. **Home page LCP** 4.9 s, above the 2.5 s target.

## Decisions

- **URLs stay under `/tools/…`.** The plan suggests `/merge-pdf`, but the current URLs are already indexed and
  moving them on a new domain would lose that for no ranking gain.
- **No page was deleted.** Whether to merge or remove the overlapping image guides (problem 2) is the owner's call.
- Guides stay at `/blog/<slug>/`, with the existing slug style.

## After the changes (26 December 2026, branch `seo-adsense`, not yet deployed)

- 78 public pages: 34 tools, 36 guides, 8 others. `npm run build` now runs `scripts/check-seo.js`, which fails on a
  title over 60 characters, a description outside 120 to 155, a missing H1, canonical or sitemap entry, `noindex`,
  a broken internal link or an orphan page. It passed.
- New tools (split, rotate, compress) were run in headless Chrome on a 4 page test PDF. No page errors, and no
  horizontal scrolling at 375 px on the pages checked.
- Lighthouse mobile on the local build (not comparable one to one with the live figures above):
  `/` performance 86, SEO 100, LCP 4.2 s. `/tools/merge-pdf/` performance 92, SEO 100, LCP 3.3 s.

## Still open

- LCP is above the 2.5 s target.
- Some new guides are under the 800 word target (about 750 to 800 visible words including page chrome).
- JSON-LD has not been checked with Google's Rich Results Test (needs the deployed URLs).
- Problem 2 is resolved: with the owner's approval the 12 overlapping image guides were removed and `public/_redirects`
  sends their old URLs to the tool pages with a 301. The site now has 24 guides and 66 public pages.
- Owner to confirm: the contact page promises a reply in under 4 hours; keep it only if it is true.
- Owner to review the facts in the new guides and add real screenshots and experience.
- The blog index is not paginated, and the older guides have no FAQ section.
