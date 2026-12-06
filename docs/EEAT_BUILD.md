# E-E-A-T build — DINWEYS Flaxseedpowder

- Date: 2026-12-05
- Build: production build, domain `https://chinaflaxseed.com`, 185 HTML pages + 404
- Status: `index,follow`, canonical/hreflang and 185-URL sitemap enabled
- Company source: owner-supplied facts in `src/data/site.ts`; this site is independent of other domains

## Company identity used on the site

| Field | Value |
|---|---|
| Brand | DINWEYS |
| Legal entity | Zhangjiakou Dingwei Biotechnology Co., Ltd. |
| Legal entity (zh) | 张家口鼎维生物科技有限公司 |
| Address | 3# Building, North Silicon Valley, Qiaodong District, Zhangjiakou, Hebei, China |
| Factory site | 20,000 m² |
| Production line | 4,000 m² |
| Employees | 308 |
| Technical team | 15+ experts, including 3 doctoral-level specialists |
| R&D / laboratory | In-house department and laboratory |
| Government status | Local government key project |
| ISO | ISO management system certification (scope/number available on request) |
| Food licence | National food production licence (SC) |
| Feed licence | Feed production licence |
| Customs | China customs registration No. 1307961A3J |
| USCC | 91130702MADY9DX57U |
| Contact | martin@dinweys.com / +86 13323237275 |
| `sameAs` | none; independent site |

The 20,000 m² site figure and 4,000 m² production-line figure are owner-supplied and labelled separately; no other website is used as a source.

## Pages added or rebuilt

- `/en/about/` and `/zh/about/` — company-at-a-glance table, factory, R&D, quality, verification.
- `/en/factory/` and `/zh/factory/` — site/people, processing lines, receiving-to-dispatch, buyer verification.
- `/en/certifications/` and `/zh/certifications/` — ISO, food/feed licences, customs, USCC; separates certificate, specification and lot COA.
- `/en/rnd-lab/` and `/zh/rnd-lab/` — team, laboratory scope, product project sequence.
- `/en/editorial/` and `/zh/editorial/` — who writes/reviews, sources, product-data separation, corrections.
- `/en/methodology/` and `/zh/methodology/` — standard limit vs company spec vs lot COA, what a number cannot prove, challenge route.
- `/en/corrections/` and `/zh/corrections/` — correction/clarification/update/retraction definitions, response targets, public log.
- Home trust strip, compact footer navigation with six legal links, manufacturer lines on product and specification pages.

## Schema and visible trust signals

- `Organization`: legal name, postal address, email, telephone, 308 employees, USCC, customs registration, no external `sameAs`, `hasCredential` owner-reported, factory facts.
- `AboutPage`, `ContactPage`, `Product` (30 product pages), `Article` (10 article pages), `TechArticle` (2 methodology pages), `WebPage` with author/reviewer for company pages.
- Visible byline: “By DINWEYS Technical Editorial Team · Reviewed by Quality & R&D · Updated 5 Dec 2026” on articles and company pages.
- `reviewedBy` is used on company, product, specification and legal pages with the owner-designated team name; no individual person is invented.
- Exactly 0 Chinese characters in English pages after cleanup.

## Verification

```text
HTML pages (site audit): 185
English descriptions: 140–155 characters, 0 out of range
H1 != 1: 0
Duplicate titles: 0
Broken internal links: 0
Unreachable pages: 0
Pages with external links: 168/185
JSON-LD parse errors: 0
Forms in dist: 0
```

Production build generated 185 sitemap URLs, canonical/hreflang and 185 Markdown sidecars. No review or test build is exposed.

## Owner inputs still required

1. Certificate numbers, issuing bodies, scope and validity for ISO, food production and feed production licences.
2. Named technical reviewer(s), job title and a short bio if the owner wants person-level authorship.
3. Permission to publish factory/laboratory photos and certificate images.
4. Final domain, contact aliases and production deployment approval.
5. Confirmation of any product-specific specification values before a signed COA or contract annex is issued.

Do not add a form: the contact path is `mailto:` / `tel:` only.

## Reviewer update

- Owner-designated technical reviewer: **DINWEYS Tech Team**. Used in visible bylines and Article/WebPage `reviewedBy`; no individual name or credential is claimed.
