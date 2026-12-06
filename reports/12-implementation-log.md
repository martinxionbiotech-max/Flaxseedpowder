# 12 — Implementation log

Branch: `audit/master-2026-12`  
Build: `npm run build` → 176 files / 175 content pages + 404  
Deployment: **not performed**; local/staged only.

## 1. Changes made

| # | Change | Files | Why |
|---:|---|---|---|
| 1 | Breadcrumb deduplication | `src/layouts/BaseLayout.astro` | Removed duplicate Home nodes and retained the current page; fixed visual/schema breadcrumbs across 170 pages. |
| 2 | Product offers removed | `src/pages/en/products/[product].astro`, `src/pages/zh/products/[product].astro` | The same CNY 4,000–7,500 range was applied to all 13 identities without a unit or SKU basis. The prompt forbids an arbitrary product price. |
| 3 | Product-specific RFQ | `src/components/ProductView.astro` | Replaced generic contact CTA with a prefilled mailto containing product identity, slug, specification URL and enquiry fields. No form added. |
| 4 | Contact-page self-link fix | `src/components/PageView.astro` | On `/contact/`, the primary CTA pointed back to `/contact/`; it now opens the direct email. |
| 5 | Article dates | `src/pages/en/resources/[slug].astro`, `src/pages/zh/resources/[slug].astro` | Split legacy five articles (2026-12-04) from newer pillar/cluster articles (2026-12-05); dateModified 2026-12-05. |
| 6 | README correction | `README.md` | Replaced stale 79-page/5-article/64-FAQ claims with current 175-page/64-article facts; documented branch and remaining owner inputs. |
| 7 | Audit documentation | `docs/BUILD_STATUS.md`, `docs/OWNER_EVIDENCE_REQUIRED.md`, `docs/audit-2026-12-content.md` | Removed the obsolete visible/offers assumption; recorded the master-audit corrections. |
| 8 | Company facts source | `content/company-facts-master.md` | One source of truth for entity, facility, certificates, conflicts and verification status. |
| 9 | Product identity source | `content/product-identity-master.md` | 15-identity matrix with route, form, supply status, spec status and missing evidence. |
| 10 | Missing product drafts | `content/product-drafts/flaxseed-cake-meal.{en,zh}.md`, `content/product-drafts/defatted-flaxseed-meal.{en,zh}.md` | Prompt-required identities are drafted but not routed; no unverified specs or supply claims. |
| 11 | Inventory script/report | `scripts/audit-inventory.py`, `reports/` | 175-row URL inventory, schema and link metrics, keyword map and audit deliverables. |

## 2. Before → after

| Metric | Before | After |
|---|---:|---:|
| Content pages | 175 | 175 |
| Duplicate Home nodes | 170 | **0** |
| BreadcrumbList pages | 172 (with duplicates) | **172 (clean)** |
| Product nodes | 26 | 26 |
| Product nodes with offers | 26 | **0** |
| Product images | 20/26 | 20/26 |
| Article dates all 12-04 | 64 | 10 legacy 12-04; 54 12-05 |
| Product RFQ | generic contact | prefilled product mailto |
| Forms | 0 | 0 |
| Broken links | 0 | 0 |
| Orphan/unreachable | 0 | 0 |
| English description outliers | 0 | 0 |
| Hreflang issues | 0 | 0 |
| Near-duplicate max | 0.479 | **0.481** (still < 0.50) |

## 3. Commands run

```bash
npm run build
python3 scripts/audit-inventory.py
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/verify-hreflang.py dist
```

## 4. Not changed

- No URL, canonical, sitemap or hreflang path was renamed.
- No page was deleted or consolidated.
- No company fact, certificate number, specification value, price, MOQ, lead time or stock status was invented.
- No AI/stock image was added.
- No form, analytics, cookie script or external API was added.
- No DNS, Cloudflare project or production content was changed.

## 5. Review order

1. Read `01-executive-summary.md` and `08-schema-validation.md`.
2. Approve or reject Product-offer removal (the prior owner instruction conflicts with the master prompt).
3. Review the two product drafts and company-fact conflicts.
4. Decide whether to publish the branch; deployment requires a separate explicit approval.
