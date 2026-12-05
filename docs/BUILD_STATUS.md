# Build status — DINWEYS Flaxseedpowder

- Date: 2026-12-05
- Build: `npm run build` → 92 files (91 HTML pages + 404), Astro 5.18.2
- Mode: review build (`PUBLIC_REVIEW=true`) — all pages `noindex,nofollow`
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
- 6 company / E-E-A-T pages × 2 languages:
  - factory
  - certifications
  - rnd-lab
  - editorial
  - methodology
  - corrections- 9 product detail routes × 2 languages
  - brown / golden flaxseed; 40 / 80 / 120 mesh powder; hulls; cake; oil; gum
- 5 resource articles × 2 languages (10 pages), each with Article + FAQPage JSON-LD
- 3 support pages × 2 languages: Quality Assurance, Packaging & Logistics, Technical Data
- 1 food-grade applications page × 2 languages (`/en/applications/food/`, `/zh/applications/food/`)
- 1 standards matrix page × 2 languages (`/en/standards/`, `/zh/standards/`) with product-level standard links
- 9 specification sheets × 2 languages (`/en/specifications/`, `/zh/specifications/`)
- 1 process-route page × 2 languages with nine vector diagrams (`/en/process/`, `/zh/process/`)
- 1 HACCP management framework page × 2 languages (`/en/haccp/`, `/zh/haccp/`)
- Header, footer, language switch, mobile navigation
- PageView, ProductView, ProductGrid, ReferenceLinks
- Responsive CSS design system
- Organization / WebSite / WebPage / Breadcrumb JSON-LD
- Organization: legal name, address, 308 employees, 20,000 m² site, USCC, customs registration, `sameAs`, `hasCredential`
- AboutPage / ContactPage / Product / TechArticle / Article schema
- Visible author and reviewer byline on resource articles
- Footer company-site and registry verification links
- Review banner and production flag (`PUBLIC_REVIEW`)
- `public/robots.txt`, `public/_headers`, `favicon.svg`, `logo.svg`, `og-dinweys.svg`
- 404 page

## Verified

```text
HTTP routes: /, /en/, /zh/, all core pages, all product, specification, process and HACCP pages = 200
Unknown route = 404
HTML pages (site audit): 91
Article pages: 10
FAQPage pages: 10
Broken internal links: 0
Unreachable pages: 0
Orphan pages: 0
H1 != 1: 0
Title out of range: 0
Duplicate titles: 0
Duplicate descriptions: 0
English descriptions: 140–155 characters
Chinese descriptions: written in Chinese; character length is not compared with the English 140–155 rule
Pages with external links: 91/91
Near-duplicate pairs: 83 (max 0.496); product, article and specification families share templates, but each has product- or topic-specific notes
```

## Deliberately not done

- Production domain / canonical / hreflang: `PUBLIC_SITE_URL` is empty.
- Sitemap / llms.txt: `scripts/generate-seo.mjs` is wired into `npm run build`; it skips when `PUBLIC_SITE_URL` is empty.
- Contact: email/phone links only; **no website form**, no form endpoint, no Turnstile/D1/mail API.
- Review specification values, packaging, MOQ and HACCP limits are included; real COA and certificate numbers still need verification.
- Product photos: no licensed factory/product photos were supplied; no stock or AI photos were used.
- Further resource articles beyond the first five are planned.
- Chinese pages are independently written, not a sentence-by-sentence translation. Technical abbreviations (COA, TDS, PV, AV) remain in Latin form by convention.

## Next build step

1. Owner fills `docs/EXECUTION_PLAN.md` Phase 0 inputs.
2. Set `PUBLIC_SITE_URL`, `PUBLIC_CONTACT_EMAIL`, `PUBLIC_REVIEW=false` only after contact/data verification.
3. Replace review specification and HACCP values with real plant data; expand the resource library beyond the first five notes.
4. Add verified email/phone link and privacy note; do not add a form.
5. Rebuild and run full link/meta/schema/translation checks.
