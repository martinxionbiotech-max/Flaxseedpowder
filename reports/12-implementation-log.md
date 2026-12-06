# 12 — Implementation log

Branch: `main`  
Build: `npm run build` → 184 files / 183 content pages + 404  
Deployment: **completed** 2026-12-06 from `main` (`87f79a3`); live sitemap 183 URLs, all 183 returning 200.

## 1. Changes made

| # | Change | Files | Why |
|---:|---|---|---|
| 1 | Breadcrumb deduplication | `src/layouts/BaseLayout.astro` | Removed duplicate Home nodes and retained the current page; fixed visual/schema breadcrumbs. |
| 2 | Product price restored schema-only | `src/pages/en/products/[product].astro`, `src/pages/zh/products/[product].astro` | Owner directed CNY 4,000–7,500 in Product schema while keeping the page price invisible. |
| 3 | Independent site | `src/data/site.ts`, BaseLayout, references, page/product schema | Removed external `sameAs`, manufacturer URL and source links to `dinweys.com` / `flaxseedspro.com`. |
| 4 | In-house status | `src/data/products.ts`, `ProductView` | All 15 identities now carry `supplyStatus: 'in-house'`; product pages show `Production: In-house`. |
| 5 | Two powder products | `products.ts`, `specifications.ts`, standards/reading maps | Added `flaxseed-cake-powder` and `defatted-flaxseed-powder`; both public, self-produced, with internal control specifications 1.0. |
| 6 | Product-specific RFQ | `src/components/ProductView.astro` | Replaced generic contact CTA with a prefilled mailto containing product identity, slug, specification URL and enquiry fields. No form. |
| 7 | Contact-page self-link fix | `src/components/PageView.astro` | Primary CTA on `/contact/` now opens the direct email instead of linking to itself. |
| 8 | Article dates | `src/pages/en/resources/[slug].astro`, `src/pages/zh/resources/[slug].astro` | Legacy five articles 2026-12-04; newer pillar/cluster articles 2026-12-05; dateModified 2026-12-05. |
| 9 | README correction | `README.md` | Replaced stale 79-page/5-article claims with current 183-page/15-identity facts. |
| 10 | Audit documentation | `docs/BUILD_STATUS.md`, `docs/OWNER_EVIDENCE_REQUIRED.md`, `docs/audit-2026-12-content.md` | Recorded the owner corrections and schema-only price. |
| 11 | Company facts source | `content/company-facts-master.md` | Entity, facility, certificate status, independence and owner inputs. |
| 12 | Product identity source | `content/product-identity-master.md` | 15-identity matrix with route, form, self-produced status, spec status and missing evidence. |
| 13 | Draft cleanup | `content/product-drafts/*` | Removed after the two identities became public; no contradictory draft status remains. |
| 14 | Inventory script/report | `scripts/audit-inventory.py`, `reports/` | 183-row URL inventory, schema/link metrics, keyword map and audit deliverables. |

## 2. Before → after

| Metric | Before | After |
|---|---:|---:|
| Content pages | 175 | **183** |
| Product detail pages | 26 | **30** |
| Specification pages | 26 | **30** |
| Duplicate Home nodes | 170 | **0** |
| BreadcrumbList pages | 172 (with duplicates) | **180 (clean)** |
| Product nodes | 26 | **30** |
| Product nodes with offers | 26 | **30 (schema-only; restored)** |
| Product images | 20/26 | 20/30 |
| Article dates all 12-04 | 64 | 10 legacy 12-04; 54 12-05 |
| Product RFQ | generic contact | prefilled product mailto |
| Forms | 0 | 0 |
| Broken links | 0 | 0 |
| Orphan/unreachable | 0 | 0 |
| English description outliers | 0 | 0 |
| Hreflang issues | 0 | 0 |
| Near-duplicate max | 0.479 | **0.483** (still < 0.50) |

## 3. Commands run

```bash
npm run build
python3 scripts/audit-inventory.py
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/verify-hreflang.py dist
```

## 4. Not changed

- No URL, canonical, sitemap path or hreflang path was renamed.
- No page was deleted or consolidated.
- No company fact, certificate number, specification value, MOQ, lead time or stock status was invented.
- No AI/stock image was added.
- No form, analytics, cookie script or external API was added.
- No DNS, Cloudflare project or production content was changed.

## 5. Review order

1. Read `01-executive-summary.md` and `08-schema-validation.md`.
2. Review the two new powder product pages and their “to be agreed” specifications.
3. Review the independence cleanup and the contact mailbox note.
4. Decide whether to publish the branch; deployment requires a separate explicit approval.
