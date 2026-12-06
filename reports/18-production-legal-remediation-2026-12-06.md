# Production remediation and legal library

**Site:** https://chinaflaxseed.com  
**Date:** 2026-12-06  
**Baseline audit:** `reports/17-content-config-deep-audit-2026-12-06.md` (historical, pre-remediation)  
**Current build:** 185 HTML pages + 404; 92 EN / 92 ZH / 1 root; 185 sitemap URLs; 185 Markdown sidecars.  
**Commit:** `5b8bc2c` (production content and legal library), followed by `770126a` (llms shipment-evidence wording); both deployed to `main`.

## Result

The public site is now a production content build. The review/test labels identified in the prior audit are gone from the built HTML, the `llms.txt` summary and the indexed pages. The packaging, export and shelf-life support pages now use the same 25 kg / OEM / 500 kg / 24-month reference as the product and specification pages. The legal/compliance library has been expanded from six to seven pages per language, including a new **Declarations** page.

**Content status:** PASS for production release labels and stated commercial terms.  
**Owner evidence still open:** certificate numbers/scopes, five real product photographs and lot-specific COAs. These are recorded as evidence gaps, not filled with invented data.

## Fixed in this release

### 1. Review/test labels removed

- Root `/` no longer says `Review build`; it is a production language gateway with `x-default`.
- The nine English specification descriptions no longer append `Review copy.`; all 15 are 140–155 characters.
- `/zh/haccp/` no longer says `用于测试页面结构`.
- `llms.txt` no longer describes specifications as `review templates`; it states that 15 internal control specifications are published and lot COAs/contracts control shipment.
- `404` no longer says “not published in this review build”.
- `robots.txt` source comment no longer says review/noindex.
- `Review build` CSS and the review-mode banner were removed. There is no public `PUBLIC_REVIEW` build path.
- The source status grep now returns **0** for `Review build`, `Review copy`, `review template`, `test dataset`, `用于测试页面结构`, `审核版`, `测试版`, `审核数据`, `审核计划`, `review plan`, `review data` and `review route`.

### 2. HACCP and process pages reframed as production documents

- HACCP is now a **management framework**, not a test dataset. It states that the plant-specific study, validated critical limits and monitoring records are controlled plant documents.
- The 6 control-point values are explicitly **design targets**, not lot results or site validation.
- Scope remains the **nine original core products**; the six extension/new powder identities are outside the framework until separately validated.
- Process routes use production/reference wording; “review route”, “review specification” and “review extraction” were removed.
- No HACCP certification or plant audit is claimed.

### 3. Commercial terms aligned

All 15 product identities and all 30 product/specification pages now use:

- standard **25 kg net food-grade packaging** for solids, food-grade drum or jerrycan for oil;
- **OEM/private-label** packaging after artwork and minimum-run approval;
- **500 kg per SKU** MOQ;
- **24 months** unopened shelf life under the stated storage conditions.

Support pages corrected:

- `/en/packaging-logistics/` and `/zh/packaging-logistics/` no longer say 20/25 kg is unconfirmed or “not a product truth”. 20 kg is described as a custom OEM request, not a second default.
- `/en/export-supply/` and `/zh/export-supply/` now use the standard 25 kg reference and keep only the genuine variable items (liner, pallet, container plan, destination).
- `/zh/standards/` no longer says the 11+4 release specifications are still missing; it now says the 15 identities have internal control specification 1.0 and that lot COA, licences and destination documents still apply per order.
- The food-path FAQ now says internal control 1.0 exists and food-grade release still depends on the lot COA and destination documents.
- The process route for hulls now uses a **25 kg** packing line.

### 4. Legal/compliance library expanded

Seven pages per language, all in the footer and legal side rail:

| Page | English main words | Chinese main characters | Sections | Tables |
|---|---:|---:|---:|---:|
| Privacy Policy / 隐私政策 | 1,685 | 2,498 | 12 | 3 |
| Terms of Use / 使用条款 | 1,884 | 2,788 | 14 | 2 |
| Cookie Policy / Cookie 政策 | 942 | 1,215 | 8 | 1 |
| Accessibility / 无障碍声明 | 936 | 1,240 | 9 | 0 |
| Disclaimer / 免责声明 | 1,041 | 1,488 | 11 | 0 |
| Regulatory Compliance / 监管合规 | 1,450 | 2,178 | 10 | 3 |
| Declarations / 声明 | 880 | 1,251 | 9 | 1 |

The pages are original English/Chinese writing, not a sentence-by-sentence translation. They cover:

- controller/operator, contact, data categories, purposes and legal bases, cookies, retention, processors, international transfers, security, rights, children, external links and changes;
- information-only service, no offer/contract until written confirmation, product/specification/COA distinctions, published commercial reference, standards, acceptable use, intellectual property, third-party links, privacy, export controls, sanctions, anti-bribery, liability and PRC law/jurisdiction;
- accurate no-first-party-analytics/advertising cookie position, Cloudflare security cookies, browser controls and no false consent banner claim;
- WCAG 2.2 AA target (not a certification), implemented measures, known limitations, PDFs, feedback and response targets;
- eleven-section disclaimer including five pre-reliance checks, no professional advice, no COA/warranty, destination responsibility, forward-looking statements, commercial-interest disclosure, corrections and liability;
- food/feed/additive paths, Chinese standards map, certificate/licence scope, labels, export documents, contaminants, traceability and sanctions;
- declarations for company identity, product standards, certificates, routes, origin/HS, documents and claims DINWEYS does **not** make, plus a bank-fraud warning.

Each page has a unique title and description, a visible `Last reviewed: 6 December 2026` (Chinese: `最近复核：2026 年 12 月 6 日`), a `WebPage` JSON-LD node with `dateModified`, canonical, hreflang and footer access. Legal pages do not use FAQPage.

### 5. Schema and configuration

- **Product schema offers removed.** The previous 30 `AggregateOffer` nodes (CNY 4,000–7,500) were schema-only while the page displayed no price. To meet Google structured-data expectations, the Product nodes are now quotation-only with no `offers`; final prices remain in the quotation/contract.
- Product `additionalProperty` still carries Packaging, MOQ and Shelf life; 30/30 products keep `image`, brand, manufacturer and audience fields.
- Root `x-default` added; all 185 pages now have hreflang and x-default.
- **Dead configuration removed:** `public/og-dinweys.svg`, `functions/_middleware.js` and `public/_routes.json`. Direct `.md` sidecars remain the supported machine-readable route; `Accept: text/markdown` negotiation is not claimed.
- Commercial database links (`qcc.com`, `registerchina.com`) removed from references; China Customs link updated to `https://www.customs.gov.cn/`.
- Dates for articles, company pages and legal pages updated to 2026-12-06 where the page was edited.

## Verification

### Local build

```text
npm run build: PASS
Astro: 186 page(s) built (185 content pages + 404)
sitemap: 185 URLs
Markdown sidecars: 185
llms.txt: 370 links (185 HTML + 185 Markdown)
```

### Local checks

```text
English descriptions: 0 outside 140–155
Titles >60: 0
English pages containing CJK: 0
H1 != 1: 0
Noindex: 0
Missing canonical: 0
Forms: 0
Broken internal links: 0
Orphan pages: 0
Unreachable from home: 0
Hreflang: 185 pages / 370 reciprocal pairs / 0 issues
JSON-LD parse errors: 0
Product nodes: 30; Product offers: 0; Product images: 30/30
FAQPage: 94; unique questions: 240
BreadcrumbList: 182 (185 pages minus the three home entry pages)
```

### Live checks (2026-12-06, after deployment)

```text
sitemap: 185 URLs; 185/185 HTTP 200
noindex: 0; missing canonical: 0; H1 != 1: 0; forms: 0
www -> 301 apex; http -> 301 https; unknown path -> 404
/en/privacy/, /en/terms/, /en/cookies/, /en/accessibility/,
/en/disclaimer/, /en/compliance/, /en/declarations/ = 200
/zh/declarations/ = 200
/en/privacy/index.md = 200 text/markdown; charset=utf-8
llms.txt and robots.txt = 200 text/plain
Root, specs, HACCP and legal pages contain no review/test labels
```

The only failed/blank result in the local audit tool was the known Chinese-vs-English description length mismatch; the English set is 0 outliers and the legal English descriptions are 143–151 characters.

## Remaining owner evidence (not writing defects)

1. **Certificate numbers, issuing bodies, scope and validity** for ISO, food production and feed production licences. The site says “owner-reported” and does not publish numbers the owner has not approved.
2. **Five real product photographs** for kernel oil, hull powder, full-fat powder, cake powder and defatted powder. The current labelled vectors are explicitly illustrative, not photographs or a COA.
3. **Plant-specific HACCP validation** and monitoring records. The public page is a framework; it is not a site certificate.
4. **Lot-specific COAs** for actual shipments. Internal control specification 1.0 is not a lot result.
5. **Destination-specific import documents**; the buyer and importer remain responsible for permits and labelling.

## Known limits

- `Accept: text/markdown` content negotiation is not active on this deployment. Direct `index.md` sidecars work and are linked from every page; the site does not claim edge negotiation.
- The specification pages share a standard parameter-table skeleton. The whole-page near-duplicate maximum is 0.693, driven by that shared table; article body similarity is much lower. This is a template floor, not copied article content.
- External links exist on 168/185 pages (1,152 links, 29 unique hosts); legal, contact and root pages intentionally have no external citations.

## Conclusion

**Production-ready content with disclosed evidence gaps.** The previous P0 release-label issues and the packaging/shelf-life contradictions are resolved. The legal library is now a substantive seven-page set per language, with unique metadata, visible review dates, schema, footer access and sitemap/llms coverage. The remaining items require owner documents or photographs; they should not be replaced with invented claims.
