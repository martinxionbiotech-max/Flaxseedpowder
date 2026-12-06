# Remediation report — chinaflaxseed.com

**Date:** 2026-12-06  
**Scope:** execute the fixes identified in `reports/14-deep-audit-2026-12-06.md`  
**Update:** after this remediation, the owner authorized DINWEYS-authored internal control values, standard 25 kg/OEM packaging, 500 kg MOQ and 24-month shelf life. See `reports/16-internal-specifications-2026-12-06.md`; the “To be agreed” statements below describe the earlier remediation state, not the current build.
**Build:** 184 files / 183 content pages + 404  
**Status:** deployed to `https://chinaflaxseed.com` on 2026-12-06 (commit `69ebd2b`); live spot checks pass. The remaining items are owner evidence, not code.

---

## 1. What changed

### P0 — specification values

The public specification pages no longer display illustrative analytical values.

- Removed the exact demo values from the public data template (`moisture`, fat, protein, fiber, ash, AV/PV, microbiology, contaminants).
- The specification table now shows:
  - published **standard reference** and **method** fields;
  - `DINWEYS release status` = `To be agreed (owner approval required)`.
- Removed exact packaging/MOQ/shelf-life claims that were not owner-approved.
- `docs/SPECIFICATIONS.md` now describes the sheets as review templates, not demo values.
- `llms.txt` now says specifications are review templates until owner-approved values and lot documents exist.
- `ProductView` explains that the linked specification is a review template, not a released specification or COA.

**Before:** exact demo values on 9 core specification sheets; public `DINWEYS value` column; `llms.txt` said specs were published only after verification.  
**After:** 0 public exact demo values; 0 spec-page leaks of the old values; source template values neutralized.

### P0/P1 — product imagery and social image

- Added five labelled, art-directed SVG illustrations:
  - kernel oil
  - hull powder
  - full-fat powder
  - cake powder
  - defatted powder
- Generated 1000×1000 WebP derivatives for product cards, product hero, and `Product.image`.
- Captions and alt text explicitly say **illustrative vector, not a product photograph or COA**.
- Added a 1200×630 vector-origin `og-dinweys.png`; all 183 pages now use the PNG, not the 1.1 KB SVG.
- Product schema image coverage: **30/30** Product pages; all 30 have an absolute image URL.
- Real owner photographs remain the preferred replacement for the five vector illustrations; the vectors do not claim to be photographs.

### P1 — certification-claim calibration

- Changed definitive wording on About/Manufacturing from “has established and obtained” to “the company reports”.
- Added “owner-reported” to compliance table labels.
- `Organization.hasCredential` entries now carry descriptions that say the scope/number is available on request; no certificate numbers were invented.
- Kept the existing boundary: no FDA approval, organic, non-GMO, halal/kosher or ISO/IEC 17025 claim.

### P1 — product-page modules and FAQs

The 30 product pages now include:

- a **form / oil status / specification status** table;
- **packaging, storage and sample** text sourced from the review template, with a “to be agreed” boundary;
- **procurement questions** with product-specific answers;
- **related specification sheets** links;
- an explicit HACCP/process scope note for the six extension/new identities;
- `FAQPage` schema for every product page.

### P1 — product/spec differentiation

- Added product-specific review checks for all 15 specification identities.
- Added unique colour/grade/retention notes for brown and golden seed.
- Added mesh-specific sampling, dust, oversize, distribution and packaging notes for 40/80/120.
- Added unique procurement answers for the new powder identities.
- Re-measured body-content similarity:
  - English specifications: max **0.496**
  - Chinese specifications: max **0.495**
  - English products: max **0.484**
  - Chinese products: max **0.488**
  - Whole-page `site-audit.py` max: **0.499**
- All families are now below the 0.50 threshold; articles remain far below it.

### P1 — HACCP and process scope

- HACCP page now says the six extension/new powder identities are outside the nine-core review and require separate process validation.
- Product pages for those identities show the same scope boundary.
- Process/HACCP pages retain their “review data” labels; no production certificate is claimed.

### P2 — standards, language, links, support pages, security and AIO

- Added `MOA feed catalogue` to the new cake/defatted powder standard sets.
- Qualified `LS/T 3317-2019` as a cake/meal reference, not a powder product approval.
- Added a Chinese-source note block to every specification page: MOA catalogue, LS/T 3317, and the NHC 2017 letter.
- Ran an American-English pass; public English pages now have **0** occurrences of the tracked British spellings (`colour`, `fibre`, `licence`, `behaviour`, `optimisation`, `organisation`, `programme`, `analyse`, `mould`, etc.).
- Added related-specification links from every product page; the four new product/spec URLs each have 4 inbound links and 0 orphan pages.
- Expanded applications, export-supply and quality-assurance pages to the support-page target; current English lengths: applications **720**, export **713**, quality **705**.
- Added CSP and HSTS headers; retained XFO, nosniff, referrer and permissions headers.
- Added Cloudflare Pages `functions/_middleware.js` and `_routes.json` for `Accept: text/markdown` negotiation; direct `.md` remains available on the current deployment, while edge negotiation awaits a Functions-capable deployment.
- Kept `llms.txt` at 183 HTML + 183 Markdown links; all 183 pages have `llms.txt` coverage and sidecars.

---

## 2. Current measured state

| Check | Result |
|---|---:|
| Content pages + 404 | **184 files / 183 pages** |
| English / Chinese / root | **91 / 91 / 1** |
| Product pages | **30** (15 × 2) |
| Specification pages | **30** (15 × 2) |
| Articles | **64** (32 × 2) |
| FAQPage schemas | **94** |
| FAQ questions | **240, all unique** |
| Product nodes with image | **30/30** |
| Product offers | **30, schema-only** |
| OG image | **183/183 PNG (1200×630)** |
| `llms.txt` links | **366** (183 HTML + 183 Markdown) |
| Markdown sidecars | **183** |
| Hreflang | **183 pages / 366 pairs / 0 issues** |
| Broken internal links | **0** |
| Orphan / unreachable pages | **0 / 0** |
| Duplicate title / description | **0 / 0** |
| H1 errors / missing canonical / noindex | **0 / 0 / 0** |
| English description outliers | **0** |
| English pages containing CJK | **0** |
| Forms | **0** |
| Exact demo values in public spec pages | **0** |
| Tracked British spellings in English HTML | **0** |
| Body similarity maxima (EN/ZH) | **0.496 / 0.495 spec; 0.484 / 0.488 product** |
| Whole-page similarity max | **0.499** |
| Support pages | applications 720; export 713; quality 706 |
| Security headers | CSP + HSTS + XFO + nosniff + referrer + permissions |
| Markdown negotiation | direct `.md` returns `text/markdown`; `Accept` negotiation is implemented in `functions/_middleware.js` but the current Cloudflare deployment mode does not execute Pages Functions |
| Direct `.md` content type | `text/markdown; charset=utf-8` |
| Live domain | deployed; new product page, vector image, PNG OG, specification placeholder and CSP header verified |

---

## 3. Remaining owner inputs

These are not writing problems and should not be invented:

1. **Real owner photographs** for kernel oil, hull powder, full-fat powder, cake powder and defatted powder. The site currently uses labelled vector illustrations because no real photos were supplied.
2. **Certificate/licence evidence**: ISO standard/edition, number, body, site, scope, issue/expiry; food and feed licence numbers, categories and dates.
3. **Approved release specifications** for all 15 identities, including unit, basis, method, type and lot evidence.
4. **Price decision**: the 30 Product nodes still carry the owner-requested schema-only CNY 4,000–7,500 range. It is not a per-SKU quotation and still conflicts with the master prompt’s no-arbitrary-price criterion. Keep only if the owner accepts that exception.
5. **Editorial author identity**: `DINWEYS Technical Editorial Team` is still an organizational byline; the owner confirmed the reviewer, not a named author. Confirm the team or use the approved `DINWEYS Tech Team` / `DINWEYS` byline.
6. **Optional MOQ/capacity/lead time** if the owner wants them public; otherwise they remain “to be agreed”.

---

## 4. Remaining known gaps

| Priority | Gap | Status |
|---|---|---|
| P1 | Real photographs for 5 identities | Vector illustrations are in place; owner photos still needed for photographic evidence. |
| P1 | Certificate scope and numbers | Qualified as owner-reported; original documents still needed. |
| P1 | Price schema exception | Owner decision required; not silently changed. |
| P2 | New product/spec inbound links are still 4 | Related specification links added; further contextual links can be added if desired. |
| P2 | Some English support pages are 641–705 words | Above the 700 target for the three decision pages; factory/certifications are within their trust-page ranges. |
| P3 | `llms-full.txt` absent | Optional; `llms.txt` + sidecars cover every page. |
| P2 | `Accept: text/markdown` negotiation | Direct sidecars work and are advertised in every page; edge negotiation requires a Pages Functions-capable deployment (Git integration or Wrangler), not the current direct-upload setup. |

---

## 5. Quality gate

**STATUS: REPAIR → PASS for technical delivery; CONDITIONAL for commercial evidence.**

- P0 data-integrity issue is fixed in the build.
- Technical SEO, page inventory, metadata, links, hreflang, sidecars and responsive checks pass.
- The site still cannot be called fully evidence-verified until the owner supplies certificates, approved release values and real photos.
- The schema-only price is a documented owner exception, not a verified quotation.

---

*This remediation changed public content, data, images, headers and the Pages middleware. It still requires the normal build, live deployment and post-deploy checks.*
