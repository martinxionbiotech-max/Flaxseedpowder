# Full-site content audit — chinaflaxseed.com

- Audit date: 2026-12-05
- Audit object: local production build of `Flaxseedpowder` / `main` (121 HTML pages + 404)
- Live check: `https://chinaflaxseed.com` returns 200; live CSS hash matches local build `dist/_astro/_page_.BKvdyc3E.css`
- Build command: `npm run build` → 122 pages (121 content + 404), 121 sitemap URLs
- Method: `site-audit.py`, `verify-hreflang.py`, live curl checks, custom product/specification and citation checks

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
- New chain-extension products (kernel, kernel oil, hull powder) carry “specification to be agreed” on the product page and in the spec. Their review values must not be treated as released product data.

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
