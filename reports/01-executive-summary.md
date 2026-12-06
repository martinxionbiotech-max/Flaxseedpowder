# 01 — Executive summary

**Audit date:** 2026-12-05  
**Audit object:** local production build of `chinaflaxseed.com` at `/home/ubuntu/work/Flaxseedpowder`  
**Branch:** `audit/master-2026-12` (staged; not pushed to production)  
**Live site:** `https://chinaflaxseed.com` responds 200; all 175 sitemap URLs were checked live and returned 200. The staged fixes in this audit are **not live** until the owner approves a deployment.

## Scope

| Item | Count |
|---|---:|
| HTML pages inspected (excluding 404) | 175 |
| English pages | 87 |
| Chinese pages | 87 |
| Root language selector | 1 |
| Product detail pages | 26 (13 identities × 2) |
| Specification pages | 26 (13 × 2) |
| Article pages | 64 (32 × 2) |
| Resource pillars | 6 per language |
| Markdown sidecars | 175 |
| Live sitemap URLs checked | 175; 0 non-200 |

The site is already structurally strong: no broken internal links, no orphan or unreachable pages, one H1 per page, canonical everywhere, reciprocal hreflang, 175/175 Markdown sidecars, 64 FAQPage schemas, and a 350-link `llms.txt`.

## Findings that mattered

### P0 — fixed in this branch

1. **Duplicate Home node in BreadcrumbList / visible breadcrumbs.** The layout prepended Home and the callers also passed Home. This affected 170 of 172 breadcrumbed pages. The builder now deduplicates by `href` and keeps the current page in the list. Result: **0 duplicate Home nodes**, 172 BreadcrumbLists, 462 ListItems.
2. **One arbitrary `AggregateOffer` on every Product schema.** All 26 Product nodes used CNY 4,000–7,500 without a per-SKU basis or unit. The audience prompt explicitly forbids assigning the same unsupported price to every product. Offers were removed from both product templates. Result: **26 Product nodes, 0 offers**; no visible price is shown either.
3. **Product-specific RFQ was only a generic contact link.** Product pages now build a prefilled `mailto:` with product name, slug, specification URL and fields for quantity, packaging, destination, application and documents. Still no form, no endpoint, no invented contact.

### P1 — open, requires owner facts or content approval

- **Two identities in the prompt have no public page:** `flaxseed-cake-meal` and `defatted-flaxseed-meal`. They are structurally different from `flaxseed-cake` and must not be published as if they were confirmed. Four bilingual drafts now exist under `content/product-drafts/` with `DRAFT_NOT_ROUTED`.
- **Supply status is not modelled.** `products.ts` has `status: core | extension | family`, but no `supplyStatus`/evidence field. The audit cannot confirm which identities are made in-house, contract-manufactured, sourced or traded. The matrix marks this `NEEDS_VERIFICATION`.
- **Certificate evidence is absent.** ISO, food licence, feed licence and customs scope are owner claims. No certificate numbers, issuers, scopes or expiry dates are published. `Organization.hasCredential` currently asserts four credential categories without identifiers; this is a trust risk, not a licence.
- **Company-fact conflicts:** existing `dinweys.com` presentation (potato-focused joint venture) and 4,000 m² figure vs this site's flaxseed positioning and 20,000 m² site / 4,000 m² line. The fields can coexist, but the relationship must be confirmed. Full table in `09-company-fact-conflicts.md`.
- **Price policy:** the owner previously asked for a schema-only range; the audience prompt later says do not assign the same arbitrary range to every product. This audit follows the stricter rule and removes offers. If a genuine per-SKU range and unit are supplied, offers can be reintroduced.

### P2 — open

- Product-image coverage: 10 of 13 identities; kernel oil, hull powder and full-fat powder still have no owner photo.
- Specification detail pages have only 3–4 inbound links; acceptable but thin relative to product pages.
- Several images exceed 150 KB (largest product image 285 KB); no image CDN transformation is configured in the repo.
- No Content-Security-Policy header; other security headers are present.
- No Lighthouse/CrUX field data was available in this environment; mobile layout was tested at 390/768/1280 widths, not performance-labelled.

## Build and QA

- `npm run build`: **176 files / 175 content pages + 404**, success.
- `site-audit.py`: 0 broken links, 0 orphan/unreachable, 0 H1 mismatch, 0 noindex, 0 missing canonical, 0 duplicate titles/descriptions.
- English descriptions: **0 out of 140–155** after `html.unescape`; the 87 reported by the generic script are Chinese pages measured with a Latin-character rule.
- Hreflang: 175 pages, 350 reciprocal pairs, 0 issues.
- JSON-LD: 0 parse errors; 26 Product, 64 Article, 64 FAQPage, 172 BreadcrumbList, 175 WebPage.
- Forms: 0.
- English-page CJK: 0.
- Near-duplicate 5-gram: 157 pairs, max **0.481**, below 0.50.
- Responsive check: 390/768/1280; no page-level horizontal overflow on the sampled home, product, article, specification and contact pages. The article table has its own horizontal scroll container.

## Files and deployment

Reports: `reports/01`–`13`, plus `reports/full-site-audit.md`, `reports/full-site-url-inventory.csv`, `reports/keyword-url-mapping.csv`, `reports/content-gap-analysis.md`, `reports/internal-linking-plan.md`.

Source-of-truth files: `content/company-facts-master.md`, `content/product-identity-master.md`, and four draft files under `content/product-drafts/`.

**Deployment:** not performed. The branch is local/staged; no DNS, Cloudflare, or production content was changed. Review and explicit approval are required before pushing or deploying.
