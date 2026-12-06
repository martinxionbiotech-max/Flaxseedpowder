# 13 — Final QA report

**Build object:** local `dist` on `audit/master-2026-12`  
**Build result:** `npm run build` success — 176 files, 175 content pages + 404  
**Deployment:** not performed. The live domain is the previous production build; live URLs were checked separately and all 175 sitemap URLs returned 200.

## 1. Automated checks

| Check | Result |
|---|---|
| HTML pages (excluding 404) | 175 |
| English / Chinese / root | 87 / 87 / 1 |
| Product detail pages | 26 (13 × 2) |
| Specification pages | 26 (13 × 2) |
| Article pages | 64 (32 × 2) |
| Markdown sidecars | 175 |
| Sitemap URLs | 175 |
| Broken internal links | **0** |
| Orphan pages | **0** |
| Unreachable pages | **0** |
| H1 ≠ 1 | **0** |
| Missing canonical | **0** |
| noindex | **0** |
| Duplicate title / description | **0 / 0** |
| English description outside 140–155 | **0** |
| Hreflang issues | **0** (175 pages, 350 pairs) |
| Forms | **0** |
| English pages containing CJK | **0** |
| JSON-LD parse errors | **0** |
| Product nodes | 26 |
| Product offers | **0** |
| BreadcrumbLists | 172 |
| Duplicate Home nodes | **0** |
| Article / FAQPage | 64 / 64 |
| `llms.txt` sitemap coverage | 175/175; 350 absolute URLs total |
| Near-duplicate 5-gram max | **0.481** (< 0.50) |
| Responsive check | 390 / 768 / 1280; no page-level overflow on sampled pages |
| Live sitemap URLs 200 | 175 / 175 (production, not this branch) |

## 2. Fix verification

- Breadcrumb JSON-LD has one Home node and a current-page node where applicable.
- All Product schemas have no `offers`; no visible price is rendered.
- Product page RFQ is a `mailto:` prefilled with product identity, slug, specification URL and fields.
- Contact page no longer links its primary CTA to itself; it opens the email.
- Legacy/new article dates differ correctly.
- README no longer claims 79 pages, 5 articles or 64 FAQ pages.
- The two missing product identities are drafts only; they are not routed or sitemap-listed.

## 3. Remaining issues

| Priority | Issue | Owner/action |
|---|---|---|
| P1 | `flaxseed-cake-meal` and `defatted-flaxseed-meal` have no public pages | Owner confirms supply/route/spec; then route drafts |
| P1 | No per-SKU supply status; unclear in-house vs contract vs sourced | Owner confirmation; add data field |
| P1 | ISO/food/feed certificates lack number, issuer, scope, expiry | Owner evidence; do not invent |
| P1 | Company facts conflict across dinweys.com / flaxseedspro.com / this site | Owner confirms entity, area labels, potato-vs-flaxseed relationship |
| P2 | Product images missing for kernel oil, hull powder, full-fat powder | Owner photos; no substitutes |
| P2 | No CSP header | Security review and browser test before adding |
| P2 | Images 145–285 KB; no CDN transform in repo | Performance pass |
| P2 | Specification pages have 3–4 inbound links | Add contextual links if desired; not an orphan defect |
| P3 | `llms.txt` descriptions contain HTML entities | Generator polish |
| P3 | No `Accept: text/markdown` negotiation | Optional edge implementation; `.md` URLs already work |

## 4. Acceptance status

**Not ready for production deployment as a finished commercial site** because P1 owner evidence is missing. It is ready for **owner review and staging approval**:

- structurally valid build;
- no invented prices/offers;
- no unverified product pages;
- no broken links or metadata regressions;
- drafts and fact masters available for review.

## 5. Deployment tasks

1. Review the branch and reports.
2. Approve or reject the Product-offer removal (conflicts with the earlier schema-only instruction).
3. Supply certificate, supply-status and photo evidence.
4. Decide whether to route the two draft identities.
5. Run a deployment from `audit/master-2026-12` only after explicit approval; verify canonical/hreflang/sitemap on the deployed build.
