# Build status — DINWEYS Flaxseedpowder

- Date: 2026-12-06
- Build: `npm run build` → 186 files (185 HTML pages + 404), Astro 5.18.2
- Mode: production build — domain `https://chinaflaxseed.com`, canonical/hreflang/sitemap enabled
- Source pack: `source/DINWEYS_Flaxseed_Powder_Documents_v1.zip`
- Pack SHA-256: `b832e4feb85279357ea6e0dd72c4909decb5bf907b7cc7f9a9847cd4bb64912f`

## Implemented

- Language selector `/`
- English and Chinese homes
- 8 core pages × 2 languages:
  - products
  - applications
  - manufacturing-quality
  - export-supply
  - about
  - resources
  - contact
  - home
- 7 legal / compliance pages × 2 languages:
  - privacy
  - terms
  - cookies
  - accessibility
  - disclaimer
  - compliance
  - declarations
- 6 company / E-E-A-T pages × 2 languages:
  - factory
  - certifications
  - rnd-lab
  - editorial
  - methodology
  - corrections
- 15 product detail routes × 2 languages:
  - eleven core forms: brown / golden flaxseed; 40 / 80 / 120 mesh powder; hulls; cake; oil; gum; cake powder; defatted powder
  - chain extensions: kernel, kernel oil, hull powder and full-fat powder family
- 32 resource articles × 2 languages (64 pages), each with Article + FAQPage JSON-LD
- 3 support pages × 2 languages: Quality Assurance, Packaging & Logistics, Technical Data
- 1 food-grade applications page × 2 languages (`/en/applications/food/`, `/zh/applications/food/`)
- 1 standards matrix page × 2 languages (`/en/standards/`, `/zh/standards/`) with product-level standard links
- 15 specification sheets × 2 languages (`/en/specifications/`, `/zh/specifications/`)
- 1 product-chain page × 2 languages (`/en/product-chain/`, `/zh/product-chain/`)
- 1 process-route page × 2 languages with nine vector diagrams (`/en/process/`, `/zh/process/`)
- 1 HACCP management framework page × 2 languages (`/en/haccp/`, `/zh/haccp/`)
- Header, footer, language switch, mobile navigation
- PageView, ProductView, ProductGrid, ReferenceLinks
- Responsive CSS design system
- Organization / WebSite / WebPage / Breadcrumb JSON-LD
- Organization: legal name, address, 308 employees, 20,000 m² site, USCC, customs registration, no external `sameAs`, `hasCredential` certificate scope and number available on request
- AboutPage / ContactPage / Product / TechArticle / Article schema
- Visible author and reviewer byline on resource articles
- Footer company-site and registry verification links
- Production index/follow for every published page; no unpublished build is exposed
- `public/robots.txt`, `public/_headers`, `favicon.svg`, `logo.svg`, `og-dinweys.png`
- 404 page

## Verified

```text
HTTP routes: /, /en/, /zh/, all core pages, all product, specification, process and HACCP pages = 200
Unknown route = 404
HTML pages (site audit): 185
Article pages: 64
FAQPage pages: 94
Broken internal links: 0
Unreachable pages: 0
Orphan pages: 0
H1 != 1: 0
Title out of range: 0
Duplicate titles: 0
Duplicate descriptions: 0
English descriptions: 0 outliers; all interior English descriptions are 140–155; homepage meta is 149.
Chinese descriptions: written in Chinese; character length is not compared with the English 140–155 rule
External links: 168/185 pages have at least one external reference; the legal/contact/root pages intentionally have none. Article pages carry 4–8 distinct external hosts.
Markdown sidecars: 185; HTML pages with rel=alternate markdown: 185
Product photographs: 10 primary (40/80/120 mesh, cake, gum, brown seed, golden seed, oil serving reference, hulls dish, dehulled kernel); factory photographs: 4; plus five labelled vector illustrations for the remaining identities; all WebP/SVG, no AI photographs
Product schema image URLs: 30/30 (real photographs where available; vector product visuals for the five identities without a product photo); offers: none; the site is quotation-only and does not publish a schema-only price. All 15 identities are produced in-house.
Explicit English stance pages: 33 (32 resource articles + methodology); localized Chinese stance pages: 33
Near-duplicate pairs: 352 (max 0.693); specification pages share a standard parameter table, while values and identity notes are product-specific. The article and company-page pairs remain substantially lower.
```

## Deliberately not done

- Production domain / canonical / hreflang: `https://chinaflaxseed.com`.
- Sitemap / llms.txt: `scripts/generate-seo.mjs` writes 185 URLs, `llms.txt` and 185 Markdown sidecars on the production build.
- Contact: email/phone links only; **no website form**, no form endpoint, no Turnstile/D1/mail API.
- Specification internal control values, standard 25 kg/OEM packaging, 500 kg MOQ and 24-month shelf life are included; lot COA, certificate numbers and HACCP plant validation still need verification.
- Product photos: 10 real product photographs and 4 factory photographs integrated; kernel oil, hull powder and full-fat powder still need product photos. No stock or AI substitutes.
- All six planned pillars are live; further work is evidence maintenance, not another pillar batch.
- Chinese pages are independently written, not a sentence-by-sentence translation. Technical abbreviations (COA, TDS, PV, AV) remain in Latin form by convention.

## Next build step

1. Owner fills `docs/EXECUTION_PLAN.md` Phase 0 inputs.
2. Deploy the production build to `chinaflaxseed.com` and connect Cloudflare Pages or the chosen host.
3. Attach lot COA and HACCP plant validation; add certificate numbers and scopes after owner approval. The version 1.0 internal control sheets are owner-authorized, not lot results.
4. Add real factory/laboratory photos, certificate copies and lot evidence where the owner authorises publication.
5. Rebuild and run full link/meta/schema/translation checks.

## Reviewer

- Technical reviewer: **DINWEYS Tech Team** (owner-designated). Visible on articles, company pages, product pages, specification pages, process and HACCP pages; Article/WebPage schema uses `reviewedBy` with this team name. No individual personal name is published.
