# 13 — Final QA report

**Build object:** local `dist` on `audit/master-2026-12`  
**Build result:** `npm run build` success — 184 files, 183 content pages + 404  
**Deployment:** not performed. The live domain is the previous production build; its 175 sitemap URLs returned 200 in the earlier live check.

## 1. Automated checks

| Check | Result |
|---|---|
| HTML pages (excluding 404) | 183 |
| English / Chinese / root | 91 / 91 / 1 |
| Product detail pages | 30 (15 × 2) |
| Specification pages | 30 (15 × 2) |
| Article pages | 64 (32 × 2) |
| Markdown sidecars | 183 |
| Sitemap URLs | 183 |
| Broken internal links | **0** |
| Orphan pages | **0** |
| Unreachable pages | **0** |
| H1 ≠ 1 | **0** |
| Missing canonical | **0** |
| noindex | **0** |
| Duplicate title / description | **0 / 0** |
| English description outside 140–155 | **0** |
| Hreflang issues | **0** (183 pages, 366 pairs) |
| Forms | **0** |
| English pages containing CJK | **0** |
| JSON-LD parse errors | **0** |
| Product nodes | 30 |
| Product offers | **30 (schema-only; no visible price)** |
| BreadcrumbLists | 180 |
| Duplicate Home nodes | **0** |
| Article / FAQPage | 64 / 64 |
| `llms.txt` sitemap coverage | 183/183; 366 absolute URLs total |
| Near-duplicate 5-gram max | **0.483** (< 0.50) |
| Responsive check | 390 / 768 / 1280; no page-level overflow on sampled pages |
| Live sitemap URLs 200 | 175 / 175 (previous production, not this branch) |

## 2. Owner corrections verified

- Independent site: external `sameAs`, manufacturer URL, references and source links removed; no public `dinweys.com` / `flaxseedspro.com` link remains.
- Product schema offers restored on 30 nodes: CNY 4,000–7,500; product pages still show no price.
- All 15 identities carry `supplyStatus: 'in-house'`; product pages show `Production: In-house`.
- `flaxseed-cake-powder` and `defatted-flaxseed-powder` are public, with SPEC-014/SPEC-015 review sheets; no `meal` naming remains for the new products.
- Breadcrumb JSON-LD has one Home node and a current-page node where applicable.
- Product page RFQ is a prefilled `mailto:`; contact page CTA no longer self-links.
- Legacy/new article dates differ correctly.
- README no longer claims 79 pages or 5 articles.

## 3. Remaining issues

| Priority | Issue | Owner/action |
|---|---|---|
| P1 | ISO/food/feed certificate numbers, issuers, scopes, expiry absent | Owner evidence; do not invent |
| P1 | Specification values for four extensions and two new powders are “to be agreed” | Owner release data |
| P2 | Product images missing for kernel oil, hull powder, full-fat powder, cake powder, defatted powder | Owner photos; no substitutes |
| P2 | Capacity / stock / MOQ / lead time not supplied | Owner confirmation |
| P2 | No CSP header | Security review and browser test before adding |
| P2 | Images 145–285 KB; no CDN transform in repo | Performance pass |
| P2 | Some specification pages have 3–4 inbound links | Add contextual links if desired; not orphaned |
| P3 | `llms.txt` descriptions contain HTML entities | Generator polish |
| P3 | No `Accept: text/markdown` negotiation | Optional edge implementation; `.md` URLs already work |
| P2 | `sales@chinaflaxseed.com` is not verified active | Owner must provision the mailbox or forwarding |

## 4. Acceptance status

**Ready for owner review and staging.** It is not presented as a finished commercial release because certificate evidence, release specifications, capacity and photos are still owner inputs.

The build is structurally valid, all 15 identities are present in both languages, the schema-only price is restored, and there are no broken links or metadata regressions.

## 5. Deployment tasks

1. Review the branch and reports.
2. Review the two new powder product pages and their “to be agreed” specifications.
3. Supply certificate, photo and release-spec evidence.
4. Decide whether to deploy; deployment requires explicit approval.
5. After deployment, verify canonical/hreflang/sitemap on the deployed build and run Rich Results Test on a product, article, specification and company page.
