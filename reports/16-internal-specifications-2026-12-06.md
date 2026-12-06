# Internal control specifications and commercial terms

**Date:** 2026-12-06  
**Scope:** restore public product specifications and set common commercial terms, as instructed by the owner  
**Status:** deployed to `https://chinaflaxseed.com` at `8b90d70`; live checks pass

## 1. Owner instruction

The owner directed that customers need to see specifications, that the specification values may be authored by DINWEYS using Chinese national standards as the reference and set higher (stricter) than those standards, and that the commercial terms be standardized as:

- packaging: standard 25 kg plus OEM packaging;
- shelf life: 24 months;
- MOQ: 500 kg.

## 2. What is now published

### Specification values

- All 15 identity sheets carry a version **1.0** internal control table.
- Values are visible on both the specification page and the product page.
- The table has separate columns for **standard reference**, **DINWEYS internal control**, and **test method**.
- Where a public standard sets a comparable limit, the internal value is equal to or stricter than that limit (for example: LS/T 3317-2019 cake fat ≤7.0% → internal ≤6.0%; protein ≥30.0% → internal ≥32.0%; GB 1886.175-2016 gum viscosity ≥6000 mPa·s → internal ≥8,000 mPa·s).
- Where no dedicated product standard exists, the standard reference column names the GB 19300 / GB 2761 / GB 2762 / GB 2763 / GB 13078 / GB 14881 framework and says the value is an internal control.
- Parameters include moisture, fat, protein, fibre, ash, particle size/mesh, bulk density, acid value, peroxide value, heavy metals, mycotoxins, pesticide residues, microbiology, foreign matter and identity-specific fields.
- Product pages show the same internal values in a dedicated **Product specification (DINWEYS internal control)** table and link to the full sheet.

### Commercial terms

Every specification and product page now shows:

- **Packaging:** standard 25 kg net food-grade packaging (PE-lined bag for solids; food-grade drum or jerrycan for oil); OEM/private-label packaging available after artwork and minimum-run approval.
- **MOQ:** 500 kg per SKU.
- **Shelf life:** 24 months in unopened original packaging.
- **Storage:** cool, dry, ventilated, protected from light and odour.

The same packaging/MOQ/shelf-life values are in `Product.additionalProperty` for all 30 product pages.

## 3. Honesty boundary

The values are **DINWEYS internal control specifications**, not lot test results or COAs. The pages state this explicitly and say the lot COA and contract control the actual shipment. This follows the owner’s authorization to author the values while keeping traceability to the standard framework; it does not turn them into measured batch results.

## 4. Files changed

- `src/data/specifications.ts` — 15 specification objects; internal control rows; version 1.0; standard packaging/storage; `SPEC_COMMERCIAL`.
- `src/components/SpecificationView.astro` — visible internal-control column, packaging/MOQ/shelf-life block, updated document boundary.
- `src/components/ProductView.astro` — product-level specification table, MOQ/shelf-life, updated status labels.
- `src/components/SpecIndex.astro` — index copy and status.
- `src/components/ProductGrid.astro`, `ProductChain.astro`, `PageView.astro` — status and chain copy.
- `src/data/products.ts`, `productDetails.ts` — status labels and oil/process descriptions.
- `src/pages/en|zh/products/[product].astro` — `Product.additionalProperty` packaging/MOQ/shelf life.
- `src/pages/en|zh/specifications/[spec].astro` and index — descriptions.
- `public/diagrams/en|zh/product-chain-overview.svg` — status labels.
- `README.md`, `docs/SPECIFICATIONS.md`, `docs/PRODUCT_RANGE.md`, `content/product-identity-master.md` — synchronized.
- `reports/04-product-identity-audit.md`, `reports/12-implementation-log.md`, `reports/15-remediation-2026-12-06.md` — status notes.

## 5. Verification results

- Build: **184 files / 183 content pages + 404**.
- Specification pages: **15 EN + 15 ZH**; product pages: **15 EN + 15 ZH**; 0 “To be agreed” in specification/product tables.
- 25 kg/OEM/500 kg/24 months present on **30/30 specification pages** and **30/30 product pages**.
- Product schema: **30 Product nodes**, 30 offers, **30/30 with packaging/MOQ/shelf-life additionalProperty**.
- FAQPage: **94**; 240 unique questions.
- hreflang: **183 pages / 366 pairs / 0 issues**; no broken internal links, orphan or unreachable pages.
- English description outliers: **0** (the Chinese-language description rule has its own count).
- Mobile width 390 px: no horizontal page overflow on the checked product/specification pages; tables scroll inside their wrappers.
- Whole-page 5-gram similarity max: **0.693** for the Chinese brown/golden and 40/80/120 specification tables. The shared regulatory table is intentional; identity values, product-specific review notes and the three distinct mesh profiles differentiate the pages. This is a template similarity, not an identity claim.

## 6. Live deployment

Live verification: sitemap **183 URLs**, **183/183 HTTP 200**; checked 60 specification/product URLs for both languages: **0 “To be agreed”** and **0 missing 500 kg**; live spec page shows ≥40.0%, 500 kg, 24 months and OEM; live product page shows the internal-control table, FAQPage and schema properties.

The legacy `reports/14-deep-audit-2026-12-06.md` is the pre-remediation audit record; its finding that demo values were public no longer describes the current build.
