# 03 — Technical SEO audit

**Object:** local `dist` at `audit/master-2026-12`; production is the previously deployed build. The previous production build (175-page sitemap) returned 200 for all checked URLs on 2026-12-05. The local 183-page build includes staged changes and is not deployed.

## 1. Crawl and status

| Check | Result |
|---|---|
| Local content pages | 183 (plus 404 = 184 HTML files) |
| sitemap-0.xml URLs | 183 |
| Live production URLs returning 200 | 175 / 175 (previous build); local build 183 |
| Apex HTTPS | 200 |
| `www` | 301 → `https://chinaflaxseed.com/` |
| HTTP | 301 → HTTPS |
| Unknown path | 404 |
| robots.txt | `User-agent: *`, `Allow: /`, sitemap-index reference |
| Broken internal links | 0 |
| Orphan pages | 0 |
| Unreachable from home | 0 |
| Click depth | 0:1, 1:33, 2:90, 3:59 |

The root `/` is the language selector and is not linked from either language home; it is an entry page, not an orphan in the commercial sense.

## 2. Metadata

| Check | Result |
|---|---|
| H1 ≠ 1 | 0 |
| Empty title / description | 0 |
| Title >60 decoded | 0 |
| Duplicate titles | 0 |
| Duplicate descriptions | 0 |
| Duplicate canonical | 0 |
| Canonical missing | 0 |
| noindex pages | 0 |
| English description outside 140–155 | 0 |
| Chinese description rule | Chinese pages are written by Chinese character count; the generic 140–155 Latin-character rule does not apply. The scanner’s 87 “out of range” rows are Chinese pages, not English defects. |
| OG coverage | 183/183 title, image, site_name, url |
| Twitter card | 183/183 |
| Image missing alt | 0 tags |

No title or description rewrite is required in this round.

## 3. Hreflang / language

| Check | Result |
|---|---|
| Pages with alternates | 183 |
| Reciprocal pairs | 366 |
| Hreflang issues | 0 |
| English pages containing CJK | 0 |
| English markdown sidecars containing CJK | 0 |
| Language selector | `/` → `/en/`, `/zh/`; no forced JS redirect |

`x-default` points to `/` on the sampled pages. The site is a default-language selector, not a root-level Chinese/English duplicate.

## 4. Internal links and breadcrumbs

- BreadcrumbLists: **180** (all non-home pages); ListItems: **486**.
- Duplicate Home nodes: **0** after the BaseLayout fix.
- Breadcrumb items now include the current page when supplied, deduplicated by `href`.
- Home pages intentionally have no BreadcrumbList because they only have a Home node.
- Specification detail pages have **3–4** incoming links (product page, specification index, section navigation). This is not an orphan defect; it is a thin contextual path. See `07-internal-linking-plan.md`.
- Product pages have specification, product-chain, food-application, related-product, article and contact paths.

## 5. Structured data

| Type | Count / result |
|---|---|
| JSON-LD parse errors | 0 |
| Product nodes | 30 (15 × 2) |
| Product nodes with `image` | 20 (10 identities × 2) |
| Product nodes with `offers` | **30** (schema-only CNY 4,000–7,500; not visible) |
| Article nodes | 64 |
| FAQPage nodes | 64 |
| BreadcrumbList nodes | 180 |
| WebPage nodes | 251 |
| Organization nodes | 521 (one per schema graph; this is not 521 companies) |
| `reviewedBy` on Article | 64, all `{ "@type": "Organization", "name": "DINWEYS Tech Team" }` |
| Article date pairs | 10 legacy `2026-12-04 → 2026-12-05`; 54 newer `2026-12-05 → 2026-12-05` |

Open schema issues:

1. **`Organization.hasCredential` contains four credential names without identifiers or scopes.** Treat these as owner claims, not verified certificates. Either add `identifier`, issuer and scope after evidence arrives, or move the claim to visible prose with “documents available on request”.
2. **Product pages without an image**: kernel oil, hull powder, full-fat powder, cake powder, defatted powder. A Product node without `image` is incomplete for rich results; do not use a stock/AI image to fill it.
3. **No visible price**: `offers` is present in schema only, per the owner’s latest instruction. The range is not a per-SKU quote; do not add availability or a visible price.
4. **Article dates** are now split by the first publication batch; no article has a person author. The team byline and organization reviewer are consistent.

## 6. Images and layout

- 10 product images + 4 factory images; all WebP; all `img` tags have alt.
- Largest product image: `flaxseed-cake.webp` 285 KB; `brown-flaxseed.webp` 251 KB; `flaxseed-powder-120-mesh.webp` 248 KB.
- Product hero images are `loading="eager"`; gallery images lazy.
- `width`/`height` attributes are present on product images.
- Responsive test: 390, 768 and 1280 px on home, product, article, specification index and contact. No page-level horizontal overflow. The article table uses `table-wrap` horizontal scrolling; this is intentional.
- Mobile navigation uses `<details class="mobile-nav">`; it is present at 390 px, while `.desktop-nav` is hidden. The earlier automated selector looked for a `.menu-toggle` class and missed the native `<details>`; that is a test-script gap, not a missing menu.
- No Lighthouse/CrUX data was available. No JS bundle was found in the built pages; JSON-LD scripts are data, not runtime JS. Performance work is therefore image-weight and CSS only, not hydration.

## 7. Security / deployment configuration

| Check | Result |
|---|---|
| X-Frame-Options | DENY |
| X-Content-Type-Options | nosniff |
| Referrer-Policy | strict-origin-when-cross-origin |
| Permissions-Policy | camera/microphone/geolocation disabled |
| CSP | **absent** |
| Markdown sidecar Content-Type | `text/markdown; charset=utf-8` live |
| Markdown negotiation | Static `_headers` rule exists; no edge function performs `Accept: text/markdown` negotiation. Agents that request the `.md` URL get Markdown; content negotiation is not implemented. |
| Forms | 0 |
| External form submission | 0 |

CSP is a P2 hardening item. Adding one requires checking inline JSON-LD and any inline styles; do not add a header that breaks the site without a browser test.

## 8. Verdict

Technical SEO is structurally sound: stable URLs, clean canonicals, reciprocal hreflang, no broken links, complete sitemap, sidecars, and valid JSON-LD. The meaningful fixes were **duplicate breadcrumbs**, **independent entity links removed**, **schema-only price restored**, **two confirmed powder product identities added**, and **product-specific enquiry paths**, not a metadata rewrite.
