# 08 — Schema validation

**Method:** parse every `<script type="application/ld+json">` in the 175-page local build with `json.loads`, flatten nested nodes, and count by `@type` and route family. No “JSON-LD exists” shortcut.

## 1. Validation summary

| Check | Result |
|---|---|
| Pages with JSON-LD | 175 / 175 |
| JSON-LD parse errors | **0** |
| Product nodes | **26** (13 identities × 2 languages) |
| Product nodes with `image` | **20** (10 identities × 2) |
| Product nodes with `offers` | **0** after repair |
| Article nodes | **64** |
| FAQPage nodes | **64** |
| BreadcrumbList nodes | **172** |
| Breadcrumb ListItems | **462** |
| Duplicate Home nodes | **0** after repair |
| WebPage nodes | 251 |
| Organization nodes | 509 (one graph per page plus entity nodes; not 509 companies) |
| `reviewedBy` on Article | 64; all `Organization` `DINWEYS Tech Team` |
| Article dates | 10 legacy `2026-12-04 → 2026-12-05`; 54 `2026-12-05 → 2026-12-05` |

## 2. Product schema

Before repair, all 26 Product nodes carried the same `AggregateOffer` (CNY 4,000–7,500) with no unit and no SKU distinction. That is not a supportable product price. The `offers` block was removed from both language templates.

Current Product nodes include:

- `name`, `description`, `brand`, `manufacturer`, `category`, `additionalProperty`, `audience`;
- `image` for 10 of 13 identities (20 of 26 language pages);
- no `sku`, `mpn`, `review`, `aggregateRating`, `availability` or `offers`.

Missing fields are deliberate:

- **No offers** until a per-SKU price and unit are approved.
- **No reviews/ratings** because no verified reviews exist.
- **No availability** because stock is not confirmed.
- **No image** for kernel oil, hull powder and full-fat powder; do not substitute a stock/AI image.

## 3. Organization schema

One Organization graph is repeated on each page with:

- brand `DINWEYS`;
- legal name `Zhangjiakou Dingwei Biotechnology Co., Ltd.`;
- URL, logo, description, slogan, email, telephone, address;
- employee count, USCC and customs number;
- site area and production-line area as `additionalProperty`;
- `sameAs`: dinweys.com, flaxseedspro.com, data.flaxseedspro.com;
- four `hasCredential` names: ISO management system, food production licence, feed production licence, China customs registration.

**Issue:** `hasCredential` names four categories without certificate numbers, issuers, scopes or expiry dates. The visible site correctly says numbers are not published, but the schema still asserts the credentials. Either add `identifier`/issuer/scope after owner evidence, or treat the visible prose (“reports ISO…”) as the primary claim and remove the unsupported credential graph. This is recorded as P1 in the company-fact report; it was not silently “fixed” by inventing identifiers.

## 4. Article schema

- `author`: `DINWEYS Technical Editorial Team` as `Organization`.
- `reviewedBy`: `DINWEYS Tech Team` as `Organization`.
- No person author, no invented reviewer.
- `datePublished` uses the first publication batch (legacy five articles 2026-12-04; new pillar/cluster pages 2026-12-05); `dateModified` is 2026-12-05.
- `mainEntityOfPage` points to the route path; publisher is DINWEYS.
- FAQPage is present on all 64 article pages.

## 5. Breadcrumb schema

Before repair, 170 pages had two Home nodes because BaseLayout prepended Home while callers also supplied Home. The builder now:

1. starts with one Home;
2. appends caller breadcrumbs;
3. deduplicates by `href`;
4. keeps the current page when supplied;
5. omits BreadcrumbList on home pages that only have Home.

Result: 172 BreadcrumbLists, 462 ListItems, **0 duplicate Home nodes**. The visual breadcrumb and JSON-LD use the same array.

## 6. WebSite / WebPage

- `WebSite`: 175 nodes; `inLanguage` is `en` or `zh-CN`.
- `WebPage`: 251 nodes across the graph; includes `isPartOf` WebSite and publisher Organization.
- `AboutPage`, `ContactPage`, `TechArticle`: present on the mapped company/methodology routes.
- No `Product` on non-product routes.

## 7. Validation commands

```bash
python3 scripts/audit-inventory.py
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist
```

For a release, additionally run Google Rich Results Test on one product page, one article, one specification and one company page after deployment. Do not mark the schema “rich-result ready” while Product has no image/offer and the credentials lack identifiers.
