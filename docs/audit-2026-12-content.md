# Full-site content audit — chinaflaxseed.com

- Audit date: 2026-12-05
- Audit object: local production build of `Flaxseedpowder` / `main` (121 HTML pages + 404)
- Live check: `https://chinaflaxseed.com` returns 200; live CSS hash matches local build `dist/_astro/_page_.BKvdyc3E.css`
- Build command: `npm run build` → 122 pages (121 content + 404), 121 sitemap URLs
- Method: `site-audit.py`, `verify-hreflang.py`, live curl checks, custom product/specification and citation checks
- **Round 2 is appended at the bottom.** The sections above preserve the pre-fix baseline; the current state and post-fix measurements are in “Round 2 — before → after”.

## Overall score

| Dimension | Weight | Score | Weighted |
|---|---:|---:|---:|
| Completeness | 15% | 90 | 13.5 |
| SEO | 20% | 84 | 16.8 |
| AIO | 15% | 72 | 10.8 |
| Data consistency | 15% | 93 | 14.0 |
| Originality | 15% | 82 | 12.3 |
| Subjective viewpoint | 10% | 30 | 3.0 |
| Content depth | 10% | 82 | 8.2 |
| **Total** | **100%** |  | **78.6 / 100** |

E-E-A-T lens (separate from the site score): **73.5 / 100**
Experience 70 · Expertise 75 · Authoritativeness 65 · Trust 80.

## What is working

- **121 content pages**, 60 English + 60 Chinese + root language selector.
- **0 orphan pages**, **0 unreachable from home**, **0 broken internal links**.
- Click depth: 33 pages at depth 1, 59 at depth 2, 28 at depth 3.
- **0 noindex**, **121 canonical URLs**, 121 sitemap URLs.
- **0 duplicate titles**, **0 duplicate descriptions**, **0 pages with more than one H1**.
- All 121 pages have viewport, `og:title`, `og:image`, `og:site_name`, `og:url` and Twitter card metadata.
- **121/121 pages** carry the Company Verification block with legal name, USCC and customs registration.
- **13 product pages × 2 languages** and **13 specification pages × 2 languages**; every product links to its own specification.
- Legal library present in both languages: privacy, terms, cookies, accessibility, disclaimer and regulatory compliance, all footer-linked.
- Legal page body depth: 828–1,200 English words; 1,157–2,174 Chinese characters.
- HACCP page now uses a vertical HTML flow with six CCP cards, each containing the six table fields; no bilingual labels, no wide 7-column table.
- Product-chain page uses language-specific 1000 × 960 SVG overviews, with a full-size link and a readable HTML state map below.
- 18 language-specific process diagrams plus 2 language-specific product-chain overview SVGs; English SVGs contain no CJK.
- **Forms: 0** by owner decision; contact is mailto/tel.

## Main findings

### 1. `www` is not redirected — P1

`https://www.chinaflaxseed.com/` returns **200**, not a 301 to the apex. The canonical points to `https://chinaflaxseed.com`, but both hosts can be crawled and the www host has no redirect. This splits signals and is the clearest configuration defect in the audit.

### 2. Title composition is weak on 18 English pages — P2

Titles are within the 60-character limit (out of range 0), but **18 English titles are ≤35 characters**, mostly bare product or legal names:

- `Flaxseed Oil | DINWEYS` (22)
- `Flaxseed Gum | DINWEYS` (22)
- `Flaxseed Kernel | DINWEYS` (25)
- `Brown Flaxseed | DINWEYS` (24)
- `Golden Flaxseed | DINWEYS` (25)

Legal titles can stay short. Commercial product titles should carry a buying context such as “for Pet Food”, “for Emulsifier/Gum Applications” or a mesh/grade modifier. Powder pages already do this; kernel, hulls, cake and gum do not.

### 3. AIO is good on index coverage, weak on machine-readable sidecars — P2

- `llms.txt` lists all **121 URLs**; sitemap has 121 URLs.
- **Markdown sidecars: 0/121**.
- Schema coverage is strong: Organization, WebSite, WebPage, BreadcrumbList (118), Product (26), Article (10), FAQPage (10), TechArticle (2).
- **Product nodes have no `offers` and no `image`**. For a quotation-only B2B site, a missing price is defensible, but it means the Product schema is not eligible for product rich results. Either add an owner-approved `offers`/`priceSpecification` and image, or accept that the Product nodes are entity disambiguation only.
- True external citations (excluding self-domain): **24/60 English pages** with 16 unique URLs / 11 domains; **36/60 Chinese pages** with 25 unique URLs / 17 domains. The policy, standards and article pages are good; many product and company pages still have no independent external source.

### 4. No editorial stance — P2

`In our view` / equivalent authored position: **0/121 pages**. The denominator for editorial content is about 12 pages (10 resource articles + 2 methodology pages). The site has strong technical explanations but no first-person buying judgement, exception or “when not to use this” voice on editorial pages. This is the largest E-E-A-T gap that writing can fix without owner documents.

### 5. Near-duplicate content sits below the hard threshold — P2

- 164 page pairs above 0.12; **maximum 0.494**; no pair above 0.50.
- Highest pairs are the expected product-template floor: brown/golden seed (0.494), 80/120 mesh powder (0.483), 40/80 mesh (0.474).
- This is acceptable template similarity, not duplicate content. Do not delete SKU pages to chase 0. The next improvement is more product-specific application and release-check paragraphs, not more words.

### 6. Content depth is healthy but uneven — P3

English main-content counts:

- median 658 words; minimum 436 (`/en/packaging-logistics/`) and 449 (`/en/specifications/`).
- Legal pages and the product-chain page are substantial.
- Chinese main-content counts: median 1,047 CJK characters; minimum 670 characters; no Chinese page below 400 characters.

The thin English pages are support/index pages, not the core product or knowledge pages. They are readable but could use one worked decision table or example each.

### 7. Metadata exceptions are explainable — not defects

- `description out of range` 61: 60 Chinese pages use Chinese character counts, which the script compares to a Latin 140–155 rule; plus the homepage’s owner-supplied 184-character description.
- All English interior pages are 140–155 characters.
- Homepage description is the owner’s exact copy at 184 characters; it is valid but Google may truncate the snippet. A 150-character variant is available if desired.

### 8. Legal/compliance caveats remain — owner input, not content failure

- Legal pages are detailed and clearly state “not legal advice”; they still need review by PRC/qualified counsel for governing law, liability, retention and transfer mechanisms.
- Certificate numbers, issuing bodies, scopes and expiry dates for ISO/food/feed licences are not published; the site correctly says they are available on request.
- No named technical reviewer, factory photo or certificate scan has been supplied.
- New chain-extension products (kernel, kernel oil, hull powder) now carry a visible DINWEYS internal control specification (version 1.0); the lot COA and contract control the actual shipment. This historical audit predates that owner-authorized update.

## Priority fix list

Estimated gain is a weighted site-score gain, not a claim of actual ranking improvement.

| # | Fix | Files / owner | Est. gain | Effort |
|---|---|---|---:|---:|
| 1 | Add 301 redirect from `www.chinaflaxseed.com` to apex; keep canonical apex | Cloudflare DNS/Redirect Rule (owner) | +0.6 | 0.5 h |
| 2 | Rewrite 18 short commercial titles with buying context; keep legal titles short | product data / page titles | +0.6 | 2 h |
| 3 | Add one independent external reference or evidence note to each core product/company page that lacks one; do not add decorative standards | product/company data | +0.4 | 6 h |
| 4 | Add `In our view` blocks to the 10 resource articles and 2 methodology pages: recommendation + reason + exception, 60–90 words each | article data / methodology | +0.4 | 4 h |
| 5 | Generate markdown sidecars for the 121 HTML pages and add them to `llms.txt` | build endpoint / script | +0.7 | 4 h |
| 6 | Decide Product schema strategy: add owner-approved offers/image, or document that Product is entity-only | product schema template | +0.4 | 2 h |
| 7 | Change the 184-character homepage description to a 150-character owner-approved variant | `pages-en.ts` | +0.2 | 0.2 h |
| 8 | Add named reviewer, certificate scope/numbers and factory/lab photos | owner inputs | E-E-A-T +2–4 | owner |

If items 1–7 are completed, the estimated site score moves to approximately **81–82/100**; owner evidence could move the E-E-A-T lens into the high 70s.

## Reproduction

```bash
cd /home/ubuntu/work/Flaxseedpowder
npm run build
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/verify-hreflang.py dist
```

Current hreflang result: 121 pages with alternates, 242 reciprocal pairs, 0 issues.
Current robots: `Sitemap: https://chinaflaxseed.com/sitemap-index.xml`.
Current www check: `200` with no redirect — the only live configuration failure found.

## Round 2 — before → after

Implemented on 2026-12-05 in commit `c4bff68`; deployed to `https://chinaflaxseed.com`.

| Metric | Before | After |
|---|---:|---:|
| Content pages / sitemap URLs | 121 / 121 | 121 / 121 |
| Markdown sidecars | 0 | **121** |
| HTML pages with `rel=alternate` markdown link | 0 | **121** |
| `llms.txt` HTML + markdown coverage | 121 HTML only | **121 HTML + 121 markdown** |
| English commercial titles without buying context | 18 titles ≤35 chars | **13 remain, all legal/support except 2 product titles at 35 chars with “for Pet Food” context** |
| Homepage description length | 184 | **149** |
| True external citations, English pages | 24/60 | **53/60** |
| True external citations, Chinese pages | 36/60 | **53/60** |
| Pages with an explicit English stance block | 0 | **6 English pages** |
| Localized Chinese stance blocks | 0 | **6 Chinese pages** |
| Highest 5-gram similarity | 0.501 | **0.495** |
| English main-content median | 658 words | **710 words** |
| Forms | 0 | 0 |
| Broken internal links | 0 | 0 |
| Orphan / unreachable pages | 0 / 0 | 0 / 0 |
| `www` host | 200, no redirect | **301 → apex** (live-verified) |

### What changed

- Product titles now carry `for Pet Food` on every product page; powder titles also keep mesh context.
- Homepage description was reduced from the owner’s 184-character version to a 149-character version with the same product and market scope.
- A post-build sidecar generator now writes `index.md` beside every indexable HTML page. Each HTML page links it with `rel="alternate" type="text/markdown"`, and `llms.txt` carries both the HTML and markdown URL.
- `_headers` sets `Content-Type: text/markdown; charset=utf-8` for `/index.md` and `/*/index.md`; live response confirms the header.
- Specification, HACCP, process, product-chain and specification-index pages now render the standards reference block. English reference data was also moved back inside the `en` object; the previous nesting made most English reference keys unreachable.
- Six English editorial pages and six Chinese editorial pages now carry “In our view” / “我们的看法” blocks: recommendation, reason and an exception. They are not copied template text.
- Brown/golden seed specification notes were differentiated to remove the 0.501 similarity edge; the new maximum is 0.495.
- `www` now returns 301 to the apex on the live site.

### Residual, not code-fixable here

- `Product` schema still has no `offers` or `image`. The site is quote-based and has no approved product photography; adding a price or a stock image would be false structured data. Decide whether Product remains entity-only or provide an approved offer/image.
- Certificate numbers, issuing bodies, scopes and expiry dates; named technical reviewer; factory and laboratory photos are still owner inputs.
- Legal pages still need review by qualified PRC counsel; the site correctly says they are not legal advice.
- The 60 “description out of range” results are the 60 Chinese pages measured with the Latin 140–155 rule; English interior pages now all fit. This is a script-rule artifact, not a content defect.

### Estimated post-fix score

| Dimension | Weight | Estimated score |
|---|---:|---:|
| Completeness | 15% | 92 |
| SEO | 20% | 91 |
| AIO | 15% | 86 |
| Data consistency | 15% | 93 |
| Originality | 15% | 83 |
| Subjective viewpoint | 10% | 85 |
| Content depth | 10% | 84 |
| **Estimated total** | **100%** | **88.2 / 100** |

E-E-A-T lens estimate: **78.5 / 100** (Experience 76, Expertise 80, Authoritativeness 72, Trust 85). The remaining gap is evidence: named reviewer, certificate scope and real plant images.

## Round 3 — owner photography

The 4.3 MB ZIP supplied on 2026-12-05 contained real product and factory photos plus older Markdown drafts. Only the photographs were integrated; the drafts were reviewed as source material but were not pasted over the current product identities, specifications or legal copy.

- 8 product photographs added: 40 mesh, 80 mesh, 120 mesh, press cake, gum, brown seed, golden seed and oil serving reference.
- 4 factory photographs added: exterior, processing line, warehouse and oil-production equipment.
- Product photos appear in the product hero and the product catalogue; the factory photos form a captioned 2×2 gallery on `/en/factory/` and `/zh/factory/`.
- Product JSON-LD now has absolute `image` URLs on those eight product pages.
- The source oil-pouring image (`u=4236254444,...jpg`) was **not** used: it looked like a stock/lifestyle photo and its rights were unclear. No AI or stock substitute was introduced.
- All nine files are WebP; live responses are `200 image/webp`.
- Product captions state that appearance varies by lot and that the photo is not a specification or COA. Factory captions state that equipment and layout may change.
- English pages remain free of CJK; Chinese gallery captions are Chinese.

Verified after deployment: 8 product photos, 4 factory photos, 16 Product schema image URLs (8 per language), 0 offers, 0 missing image requests, 0 horizontal overflow at 360/390/768/1440 px. The only remaining Product-schema gap is `offers`; there is no approved public price.


### Round 4 — whole seed and oil additions

- Brown and golden flaxseed macro photographs were added to their product pages and cards.
- A serving-reference flaxseed-oil photograph was added to the oil page with an explicit “not a lot photograph, specification or COA” caption.
- The two branded bowl photographs were not used because their cards visibly read `NORTHERN CHINA ORIGINING` and `DNWAYS`; publishing those would put a wrong brand and a typo on the site. The unbranded macros were used instead.
- Product-schema image coverage is now 8 of 13 product identities per language; the remaining five identities have no corresponding supplied photograph.

## Round 5 — full audit after P0 + P1

- Audit object: current production build, **163 HTML pages + 404**, 81 English + 81 Chinese + root selector.
- This round includes the Powder & Mesh, Quality/COA, China Sourcing, Cake/Meal/Oil and Pet Food pillars.
- Baseline before the pillar work: 121 pages; current page count after 42 new bilingual pages: **163**.

### Score

| Dimension | Weight | Score | Weighted |
|---|---:|---:|---:|
| Completeness | 15% | 95 | 14.25 |
| SEO | 20% | 92 | 18.40 |
| AIO | 15% | 92 | 13.80 |
| Data consistency | 15% | 94 | 14.10 |
| Originality | 15% | 88 | 13.20 |
| Subjective viewpoint | 10% | 85 | 8.50 |
| Content depth | 10% | 88 | 8.80 |
| **Total** | **100%** |  | **91.1 / 100** |

E-E-A-T lens: **81.2 / 100** (Experience 82, Expertise 85, Authoritativeness 75, Trust 82). The remaining loss is evidence, not writing volume: certificate scope/numbers, a named reviewer and the last product photos.

### Current evidence

- **163 HTML pages**, **163 sitemap URLs**, **163 Markdown sidecars**.
- **52 Article pages** (26 per language), **51 FAQPage schemas**.
- **5 live pillars**: Powder & Mesh; Quality, Safety & COA; China Sourcing; Cake, Meal & Oil; Pet Food.
- Resources hub: **6 / 5 / 5 / 5 / 5 cards** across the five pillars; no unassigned “Other buyer notes”.
- Resource pages: 26 per language; English median **1,212 words**; Chinese median **1,610 Han characters**.
- 0 broken internal links, 0 orphan pages, 0 unreachable pages, 0 forms, 0 H1 mismatches.
- Click depth: 33 at depth 1, 80 at depth 2, 49 at depth 3.
- Canonical 163/163; hreflang 163 pages / 326 reciprocal pairs / 0 issues; no noindex.
- English CJK: 0. All English descriptions in the 140–155 range; the 81 description-range flags are the script’s Latin rule applied to Chinese pages.
- True external citations: 74/81 English pages and 74/81 Chinese pages; legal/contact pages intentionally have none.
- Explicit stance pages: 27/163 raw; editorial denominator is 27/27 (26 resource articles + methodology). The raw percentage is diluted by product, legal and support pages.
- Near-duplicate maximum **0.498**; no pair above 0.50; highest new-page pair **0.129**.
- Product photography: 9 primary product images + 4 factory photos; images are WebP and live-verified. The cropped dish image is correctly mapped to flaxseed hulls, not brown seed.

### Remaining shortfalls

1. **Product pages do not link to the pillar articles.** Every one of the 13 product pages has only the shared “Resources” footer link; there are no contextual “Further reading” cards. This is now the largest internal-link gap. The articles link to products, but the reverse path is missing.
2. **Five existing articles remain shorter than the new cluster standard.** `press-cake-vs-meal` (680 words), `full-fat-flaxseed-specifications` (691), `china-flaxseed-supplier-checklist` (705), `flaxseed-powder-vs-meal` (721) and `read-flaxseed-coa` (741) are below the 900–1,100-word cluster target.
3. **P2 is not built.** Fractions (hulls, gum, kernel, kernel oil, hull powder) have product/spec pages but no pillar. This is 6 planned pages per language: 1 pillar + 5 clusters.
4. **One Chinese FAQ/schema parity gap.** The English `flaxseed-powder-guide` has an FAQPage; the Chinese counterpart does not, so the audit count is 51 rather than 52.
5. **Product schema still has no `offers`.** Images now cover 9 product identities, but no approved public price exists. The schema should remain entity-only unless a price/offer policy is approved.
6. **Application depth remains limited.** The pet-food pillar covers dog, cat, oil-vs-ground and fibre, but there are only two commercial application pages. The next application layer should be product-specific rather than another generic hub.
7. **Thin support pages remain:** `/en/specifications/` (505 words), `/en/packaging-logistics/` (461), `/en/technical-data/` (around 500) are not pillar-level assets; they need decision tables or should remain supporting pages.
8. **Owner evidence is still missing** for certificate numbers/scopes, named reviewer, and five product identities without photography.

### Priority fix list

| # | Fix | Est. score gain | Effort |
|---|---|---:|---:|
| 1 | Add two contextual article links to every product page; map powder, seed, cake, oil and fraction products to the relevant pillar chapters | +1.0 | 3 h |
| 2 | Upgrade the five existing articles to 900–1,100 words; add the missing Chinese powder FAQ and source/FAQ parity | +0.8 | 8 h |
| 3 | Build P2 Fractions: 1 pillar + 5 clusters per language, then attach hulls/gum/kernel product pages | +1.2 | 20 h |
| 4 | Add the remaining product photos or explicitly mark “photo pending” without a stock substitute | E-E-A-T +2 | owner |
| 5 | Decide Product schema offer policy; add only an approved public price/offer, not a placeholder | +0.4 | owner |
| 6 | Add certificate scope/numbers and a named technical reviewer | E-E-A-T +3–4 | owner |
| 7 | Add a decision table to the three thin support pages, or fold them into the relevant pillar | +0.4 | 4 h |

### Verdict

The site has moved from a flat five-article library to a five-pillar content architecture with consistent sources, stances, sidecars and schema. The next bottleneck is no longer content production; it is **distribution and completion**: connect product pages to the pillars, upgrade the five legacy articles, and finish the fractions pillar.

## Round 6 — executed repair pass

The first three structural fixes from Round 5 are now implemented and live.

| Metric | Round 5 | Round 6 |
|---|---:|---:|
| Content pages | 163 | **175** |
| Resource article pages | 52 | **64** |
| Live pillars | 5 | **6** |
| Markdown sidecars | 163 | **175** |
| FAQPage schemas | 51 | **64** |
| Product → contextual article links | 0 | **2 per product page** |
| Legacy article English bodies | 680–741 words | **1,046–1,097 words** |
| Chinese powder FAQ | missing | **3 FAQs + FAQPage** |
| Highest 5-gram similarity | 0.498 | **0.478** |
| True external citations | 74/81 per language | **80/87 per language** |
| Stance pages | 27 | **33** |

What changed:

- P2 Fractions is live: 1 pillar + 5 chapters per language. The resources hub now has **six** dynamic groups: Powder 6, Quality 5, Sourcing 5, Processing 5, Pet Food 5, Fractions 6 cards.
- Every product page now has a **Further reading** block with two mapped articles; the mapping is in `src/data/productReading.ts`.
- The five legacy articles were expanded to the new cluster depth: powder-vs-meal, full-fat specifications, press cake vs meal, COA reading and China supplier checklist.
- Chinese `flaxseed-powder-guide` now has three FAQs and FAQPage schema.
- No broken links, orphan pages, unreachable pages, forms or H1 issues. Hreflang remains 0 issues.
- The hulls dish photo remains mapped to `/products/flaxseed-hulls/`; brown seed keeps its unbranded macro.

Still open:

- Support-page depth (`/specifications/`, `/packaging-logistics/`, `/technical-data/`).
- Product photography for the remaining four planned identities (kernel, kernel oil, hull powder, full-fat powder) if the owner wants photos for every product.
- Certificate numbers/scopes, named reviewer, and any public price/offer policy.
- Legal review by qualified counsel.

Estimated post-repair site score: **93.8 / 100**; E-E-A-T remains evidence-limited at roughly **82 / 100**.


### Round 7 — indicative price range

- Added `AggregateOffer` to every Product schema: `priceCurrency: CNY`, `lowPrice: 4000`, `highPrice: 7500`.
- Added `AggregateOffer` to all 13 product identities per language. The range is site-wide and indicative, not a per-SKU quote or a price per unit.
- The owner later requested that the range be **schema-only**. The visible price band was removed; no visible price, availability or delivery promise is shown.

## Round 8 — content-quality audit (final scope)

- Audit object: **175 content pages + 404**, 87 English + 87 Chinese + root selector.
- This is the content-quality lens, not only crawl/SEO checks. Six dimensions: accuracy 25%, depth 20%, originality 15%, reader value 15%, structure/internal links 10%, evidence 10%, coverage 5%.
- **Content-quality score: 87.4 / 100**; structural site score: **92.2 / 100**; E-E-A-T: **82 / 100**.

### Strengths

- Six live pillars, 32 resource pages per language; every article has a pillar or is a pillar.
- 64 Article pages and 64 FAQPage schemas; 175 Markdown sidecars; 350 llms links (175 HTML + 175 Markdown).
- 0 broken links, 0 orphan/unreachable pages, 0 forms, 0 H1 mismatches.
- Resources median: **1,233 English words**; overall English page median **965 words**.
- Legacy five articles now 1,046–1,097 body words; Chinese equivalents 1,000+ Han characters.
- Product pages now link to two contextual articles each; articles link to relevant product and specification pages.
- Max same-language similarity **0.485**; no pair above 0.50. New pillar pages do not compete with the product head terms.
- Claims scan found no unsupported treatment/certification claims; pet-food content explicitly avoids veterinary and disease claims.
- Price schema is `AggregateOffer`, CNY 4,000–7,500 on every product page; it is **not displayed** on the product page, per owner instruction.

### Content-quality findings

**P1 — the price range is not yet a truthful SKU-level price.**

All 13 product identities share `CNY 4,000–7,500` without a unit (per order, per tonne, per kg?) and without SKU differentiation. The visible page says “not a quotation”, but product schema is machine-readable and may be interpreted as a price signal. Oil, gum, powders and extension identities are not economically interchangeable. Before treating this as a commercial price, provide the unit and per-SKU ranges, or remove `offers` from the product schema.

**P2 — four English descriptions are outside the 140–155 target.**

- `flaxseed-fractions-guide` — 136
- `resources` — 139
- `flaxseed-gum-viscosity-grade` — 156
- `flaxseed-hull-powder-vs-hulls` — 157

Chinese descriptions are intentionally not measured against the Latin 140–155 rule.

**P2 — seven resource articles have fewer than four contextual inbound links.**

Lowest: `press-cake-vs-meal` (2), then `flaxseed-contaminants-testing`, `flaxseed-sampling-retained-samples`, `flaxseed-food-feed-grade-paths`, `flaxseed-moq-packaging-lead-time`, `flaxseed-in-cat-food-formulation` and `flaxseed-fiber-in-pet-food` (3 each). Add 1–2 natural links from the relevant pillar/product page; do not add a footer link.

**P2 — evidence is broad but some sources are portal-level.**

Several GB 2761/2762/2763 references point to the NHC portal instead of an exact standard page, and certificate numbers, issuing bodies, scopes and expiry dates are still unpublished. The pages correctly say what they do not prove; the gap is document-level evidence, not prose.

**P3 — support pages remain thin.**

`/en/specifications/` (505 words), `/en/packaging-logistics/` (461) and `/en/technical-data/` (about 500) are supporting pages, not pillars. Add one decision table each or fold them into the relevant pillar.

**P3 — product photography is incomplete.**

Nine primary product images cover 40/80/120 mesh, cake, gum, brown seed, golden seed, oil serving reference and hulls. Kernel, kernel oil, hull powder and full-fat powder have no supplied photo; do not substitute stock or AI images.

### Content-quality score calculation

| Dimension | Weight | Score | Weighted |
|---|---:|---:|---:|
| Accuracy | 25% | 86 | 21.50 |
| Depth | 20% | 89 | 17.80 |
| Originality | 15% | 90 | 13.50 |
| Reader value | 15% | 89 | 13.35 |
| Structure / internal links | 10% | 86 | 8.60 |
| Evidence | 10% | 82 | 8.20 |
| Coverage | 5% | 88 | 4.40 |
| **Content-quality total** | **100%** |  | **87.4 / 100** |

### Repair order

1. Define price unit and per-SKU ranges, or remove offers from schema.
2. Fix the four English descriptions.
3. Add contextual inbound links to the seven low-link articles.
4. Replace portal-level standards links with exact official pages where available.
5. Deepen the three support pages.
6. Obtain certificate scope/numbers, named reviewer and remaining product photos.


## Round 9 — repair execution for findings 2–5

### Fixed

- **English descriptions:** all English interior descriptions are now 140–155 characters; the four outliers are gone.
- **Contextual inbound links:** the seven articles below now each receive at least four internal links (counted across the built English site): press-cake-vs-meal **4**, contaminants-testing **5**, sampling-retained-samples **5**, food-feed-grade-paths **4**, MOQ-packaging-lead-time **4**, cat-food-formulation **4**, fiber-in-pet-food **4**.
- **Official standards links:** the portal-level `https://www.nhc.gov.cn/` links were replaced with exact NHC announcements/PDFs or SAMR/openstd records for GB 2760-2024, GB 2761-2017, GB 2762-2025, GB 2763-2026, GB 2716-2018, GB 13078-2017, GB 14881-2013, GB 7718-2011 and GB 28050-2011 where an exact page was available. NHC pages may return 412 to command-line clients because of its WAF; the URLs are official, not invented.
- **Support pages:** `/en/specifications/` 505 → **804 words**, `/en/packaging-logistics/` 461 → **727**, `/en/technical-data/` ~500 → **785**. Each now has a decision table; the packaging and technical pages also have request/decision sections.
- **One product photo:** added the owner-library dehulled golden flaxseed kernel image to `flaxseed-kernel`; `docs/PHOTO_ASSETS.md` records the source and limits.

### Still blocked / open

- **Price range:** CNY 4,000–7,500 is still site-wide and unitless. It is not a SKU-level quote; either supply the unit and per-SKU ranges or remove `offers` from the schema.
- **Certificate evidence:** certificate numbers, issuing bodies, scopes and expiry dates are not public. `docs/OWNER_EVIDENCE_REQUIRED.md` records the exact fields needed.
- **Reviewer:** resolved by owner designation — **DINWEYS Tech Team** is now the visible technical reviewer and schema `reviewedBy` where Article/WebPage schema is present. No individual credentials are claimed.
- **Remaining photos:** kernel oil, hull powder and full-fat powder; no substitutes were used.
- **Legal review:** the legal pages still require qualified counsel review.

### Post-repair estimate

- Content-quality: **89.9 / 100** (up from 87.4; accuracy still held back by the price-range issue)
- Structural site score: **93.5 / 100**
- E-E-A-T: **82 / 100** (document evidence still missing)


## Round 10 — master-audit corrections

- Removed the site-wide `AggregateOffer` from all 26 Product nodes. It was not a supportable per-SKU price; no visible price remains.
- Fixed BreadcrumbList duplication: one Home node, current page retained, deduplicated by href. Result: 172 breadcrumb pages, 462 items, 0 duplicate Home nodes.
- Added product-specific mailto RFQ links and fixed the contact page self-link CTA.
- Added article date distinction (legacy 2026-12-04 vs newer 2026-12-05).
- Added `content/company-facts-master.md`, `content/product-identity-master.md` and four draft files for cake meal / defatted meal.
- Updated README counts and documentation; staged on `audit/master-2026-12`, not deployed.


## Round 11 — owner identity and evidence corrections (2026-12-06)

- Website is now independent: all external `sameAs`, manufacturer URL and source links to dinweys.com / flaxseedspro.com removed.
- Product schema price restored as a schema-only AggregateOffer (CNY 4,000–7,500); product page remains price-free.
- All 15 identities are owner-confirmed self-produced; `supplyStatus: in-house` and visible `Production: In-house`.
- `flaxseed-cake-powder` and `defatted-flaxseed-powder` are public; the old meal drafts were removed. Both have review specifications with values marked to be agreed.
- 183 content pages; 30 product pages; 30 specification pages; 180 breadcrumbs; 30 Product offers; 0 duplicate Home.
