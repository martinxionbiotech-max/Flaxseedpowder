# chinaflaxseed.com — full content audit and pillar/cluster plan

- Date: 2026-12-05
- Site: `https://chinaflaxseed.com`
- Repository: `martinxionbiotech-max/Flaxseedpowder` / `main`
- Audit object: production build, **121 HTML pages + 404**, 60 English + 60 Chinese + root language selector
- This is a content-architecture audit, not a page-by-page rewrite. SERP checks below record result types only; **no search volume, ranking, or difficulty is claimed**.

## 0. Execution status

- **Wave 1, Pillar 1 is live:** `/en/resources/flaxseed-powder-guide/` and its Chinese counterpart, with four new cluster pages and the two existing powder articles attached as chapters.
- **Wave 1, Pillar 2 is live:** `/en/resources/flaxseed-quality-safety-guide/` and its Chinese counterpart, with contaminants, COA, sampling and food/feed-path chapters.
- **Wave 1, Pillar 3 is live:** `/en/resources/china-flaxseed-sourcing-guide/` and its Chinese counterpart, with document-pack, factory-audit and MOQ/packaging/lead-time chapters.
- **P1 is live:** Cake/Meal/Oil and Pet Food pillars, with processing, oil-quality, dog, cat, oil-vs-ground and fiber chapters.
- **P2 is live:** Fractions pillar with hulls, gum, kernel, kernel-oil and hull-powder chapters.
- Current build after P0 + P1 + P2: **175 HTML pages + 404**; 175 sitemap URLs; 175 Markdown sidecars.
- All six planned pillars are live. The next work is evidence maintenance: product-level reading links, legacy article depth, remaining photos, certificate scope and named review.

## 1. Executive verdict

The site has a strong technical and trust base but not yet a content engine.

- 121 pages, 121 sitemap URLs, 121 Markdown sidecars, 0 broken links, 0 orphan pages, 0 forms.
- 13 product identities and 13 specification sheets per language; 5 resource articles per language; 2 application pages; 3 technical hubs; 7 company/editorial pages; 6 legal pages.
- **Pillar pages: 0.**
- **Resource articles: 5 per language**, all at 608–700 English words, presented as a flat list.
- **Contextual product → article links: effectively absent.** Product pages link to the resources hub through the shared footer, not to the two or three articles that answer the buyer’s next question.
- Resource article inbound links: **1–5 per article**; the resources hub is the only strong hub at 60 inbound links.
- Product pages are 642–842 English words; useful identity pages, but they do not cover selection, formulation, oxidation, or application questions.
- Application depth is thin: `/en/applications/` and `/en/applications/food/` are the only application pages; there is no pet-food formulation cluster.
- Fractions (hulls, gum, kernel, kernel oil, hull powder) have product and specification pages but almost no editorial explanation.

**Content-architecture maturity: early.** The measurable structure is 0/6 pillars, 5/26 planned clusters, 2 application pages, and no contextual product-to-article link on any of the 13 product pages. This is separate from the site’s technical/SEO score; the loss is structure and coverage, not metadata or crawlability.

## 2. Page inventory

| Page family | EN | ZH | Median EN words | What it does now |
|---|---:|---:|---:|---|
| Home | 1 | 1 | 987 | Brand, range, trust strip, product-chain entry |
| Products hub | 1 | 1 | 1,077 | 13 product identities, grouped into core + extensions |
| Product detail | 13 | 13 | 699 | Identity, process, buyer notes, spec link |
| Specification hub | 1 | 1 | 505 | 13-sheet index |
| Specification detail | 13 | 13 | 641 | Standard basis, table, release checks |
| Resource hub | 1 | 1 | 649 | Flat cards for 5 articles |
| Resource articles | 5 | 5 | 667 | Five buying/quality notes |
| Application pages | 2 | 2 | 629–758 | Commercial application overview |
| Technical hubs | 3 | 3 | 1,357 | Process, HACCP, standards |
| Company/editorial | 7 | 7 | 678 | About, factory, certifications, R&D, editorial, methodology, corrections |
| Support | 5 | 5 | 461–1,588 | Product chain, quality, packaging, technical data, contact |
| Legal | 6 | 6 | 828–1,196 | Privacy, terms, cookies, accessibility, disclaimer, compliance |

## 3. Content findings

### 3.1 What is already strong

- The product identity layer is unusually explicit: powder, cake, oil, hulls, gum, kernel, kernel oil, hull powder and the full-fat family are separated.
- Standards are not flattened into “all GB”: GB/T, LS/T, NY/T, GB and NHC paths are distinguished.
- The HACCP, process and specification pages provide evidence that most competitor content does not.
- The five existing articles are not thin: 608–700 words each, each with a table, FAQ, references and an editorial position.
- AIO infrastructure is complete: 121 sidecars, `rel=alternate`, `llms.txt`, Product/Article/FAQ/TechArticle schema, canonical and hreflang.
- Photographic evidence now covers 8 of 13 product identities and four factory views; missing photos are not filled with stock or AI images.

### 3.2 The main gaps

| Gap | Evidence | Consequence |
|---|---|---|
| No pillar layer | 5 flat articles, 0 pillar pages | Buyers cannot see a learning path; internal authority is not concentrated |
| Powder selection missing | 40/80/120 product pages; no comparison article | The three commercial pages compete without an educational entry point |
| Quality content starts too late | One COA article; standards/HACCP are separate hubs | Buyers meet COA and contaminants only after they already have a quote |
| Sourcing is a single checklist | One 667-word article; `/export-supply/` is commercial | No supplier audit, document-pack, sample-approval or MOQ cluster |
| Cake/meal/oil is process-fragmented | One comparison article; product pages carry the rest | Expeller-pressed vs defatted, residual oil and oil AV/PV are not answered in one path |
| Pet food is a positioning claim, not a content cluster | 2 application pages; 0 formulation articles | The strongest commercial differentiator has the weakest editorial support |
| Fractions have no editorial layer | Hulls, gum and kernel product/spec pages only | Buyers cannot compare viscosity, fiber, separation or kernel-oil identity |
| Contextual links are weak | Article inbound 1–5; product pages link only generic resources | New pages would launch into a low-link environment unless the hub and product mapping are fixed first |

### 3.3 Existing articles and their current role

| Existing URL | Current role | Recommended pillar | Action |
|---|---|---|---|
| `/resources/flaxseed-powder-vs-meal/` | Comparison | Powder & Mesh | Keep; upgrade to 900–1,100 words; order 2 |
| `/resources/full-fat-flaxseed-specifications/` | Specification guidance | Powder & Mesh | Keep; add mesh/oxidation table; order 3 |
| `/resources/press-cake-vs-meal/` | Process comparison | Cake, Meal & Oil | Keep; add residual-oil and basis table; order 2 |
| `/resources/read-flaxseed-coa/` | COA reading | Quality, Safety & COA | Keep; add sampling/release fields; order 2 |
| `/resources/china-flaxseed-supplier-checklist/` | Supplier checklist | China Sourcing | Keep; add document-pack and audit questions; order 2 |

Do not create second pages targeting these exact comparisons.

## 4. SERP and competitor evidence

SERP checks were run on 2026-12-05 with generic web search. They are evidence of query and result-type existence, not traffic estimates.

| Query checked | What the result set shows | Content implication |
|---|---|---|
| `flaxseed powder for pet food` | Consumer/vet articles and branded ingredient pages (Glanbia PetFlax); little B2B selection material | Build a B2B powder selection pillar, not another consumer “benefits” article |
| `flaxseed meal for pet food` | Scoular product pages and a Petfood Industry technical article | Explain process identity and residual oil; do not compete on generic “meal” definitions |
| `full fat flaxseed powder` | The owner’s existing flaxseedspro.com page plus retail/consumer pages | Keep the product page commercial; use a pillar for mesh, oxidation and specification choices |
| `flaxseed gum supplier` | Supplier pages (Waycoochem, Anruibio) with little grade/viscosity guidance | A technical gum grade and viscosity cluster can differentiate |
| `flaxseed COA specification` | Standards, PDFs and generic COAs | The existing COA article is useful; expand into sampling and release evidence |
| `China flaxseed supplier` | Marketplaces and the owner’s own site | Do not write a broad “China supplier” article to fight marketplaces; the home/product/trust pages own that commercial query |
| `flaxseed powder vs meal` | Consumer and technical comparison pages | Keep the existing article; differentiate it with B2B process and specification decisions |
| `flaxseed in dog food ALA` | Vet/consumer advice pages | Use a formulation/process angle only; do not make medical or therapeutic claims |

### Competitor map

- **Direct B2B ingredient suppliers:** Glanbia (PetFlax), Scoular (milled brown flax), Waycoochem and Anruibio (flaxseed gum).
- **Technical authorities:** Petfood Industry, Feedipedia, AAFCO, FEDIAF, FDA animal food, NHC/SAMR standards.
- **Marketplaces/directories:** Alibaba, Made-in-China — demand signals, not content competitors to copy.
- **Existing company reference:** `flaxseedspro.com` has 15 English consumer-facing posts (gel, oil safety, storage, hull processing, brown vs golden, etc.). These are useful topic signals but should not be copied; the new site is a B2B ingredient site, not a consumer wellness blog.

## 5. Pillar and cluster architecture

All pillars use the existing `/resources/` collection; do not create a parallel `/guides/` template. The `/resources/` hub becomes the library index with six pillar cards. Existing articles become chapters, not duplicate pages.

### Pillar map

| Priority | Pillar | URL | Primary intent | Existing assets | New clusters | Target EN words |
|---|---|---|---|---|---|---:|
| P0 | Flaxseed Powder & Mesh | `/en/resources/flaxseed-powder-guide/` | Choose a powder form, mesh and specification | 2 articles + 3 mesh products + 3 specs | 3 | 1,400–1,600 |
| P0 | Quality, Safety & COA | `/en/resources/flaxseed-quality-safety-guide/` | Qualify a lot and understand evidence | COA article + standards + HACCP | 3 | 1,400–1,600 |
| P0 | China Flaxseed Sourcing & Supplier Qualification | `/en/resources/china-flaxseed-sourcing-guide/` | Qualify a Chinese supplier without confusing documents | Supplier checklist + export page + factory/company pages | 3 | 1,300–1,500 |
| P1 | Flaxseed Cake, Meal & Oil | `/en/resources/flaxseed-cake-meal-oil-guide/` | Separate press cake, meal and oil identities | Press-cake comparison + 3 product/spec families | 3 | 1,400–1,600 |
| P1 | Flaxseed for Pet Food | `/en/resources/flaxseed-for-pet-food-guide/` | Formulate with flaxseed ingredients | Applications pages + product range | 4 | 1,400–1,600 |
| P2 | Flaxseed Fractions: Hulls, Gum & Kernel | `/en/resources/flaxseed-fractions-guide/` | Select and specify separated fractions | 5 product/spec identities, no editorial layer | 5 | 1,300–1,500 |

Why this order:

- P0 closes decisions that block a quote: which powder, what evidence, and whether the supplier can provide documents.
- P1 covers the two commercial stories that need the most explanation: cake/meal/oil and pet-food formulation.
- P2 waits for the extension identities to have confirmed release values; writing a large fraction library before the specs are agreed would create content that must be rewritten.

### P0 — Flaxseed Powder & Mesh

**Pillar URL:** `/en/resources/flaxseed-powder-guide/`  
**Primary query:** flaxseed powder guide / flaxseed powder for pet food  
**Not targeting:** `40 mesh flaxseed powder`, `80 mesh flaxseed powder` or `120 mesh flaxseed powder`; those stay with the product pages.

| Order | Cluster URL | Working title | Primary query / intent | EN words | Existing? |
|---:|---|---|---|---:|---|
| 0 | `/resources/flaxseed-powder-guide/` | Flaxseed Powder & Mesh: A Buyer's Guide | powder selection, mesh, process | 1,400–1,600 | new pillar |
| 1 | `/resources/flaxseed-powder-mesh-selection/` | 40 vs 80 vs 120 Mesh Flaxseed Powder: Selection Matrix | mesh comparison by process and dust | 900–1,100 | new |
| 2 | `/resources/flaxseed-powder-vs-meal/` | Full-Fat Flaxseed Powder vs. Flaxseed Meal | identity and process comparison | 900–1,100 | upgrade existing |
| 3 | `/resources/full-fat-flaxseed-specifications/` | Key Specifications for Full-Fat Flaxseed Powder | fat, moisture, mesh and oxidation limits | 900–1,100 | upgrade existing |
| 4 | `/resources/flaxseed-powder-flow-dust-dispersion/` | Particle Size, Flow and Dust in Flaxseed Powder Blends | dry-blend behaviour and trial design | 850–1,000 | new |
| 5 | `/resources/flaxseed-powder-oxidation-storage/` | Flaxseed Powder Oxidation and Storage | packaging, holding time and rancidity checks | 850–1,000 | new |

Required original devices: a mesh × process × dust decision table; a “what the mesh number does not tell you” table; a retained-sample/storage checklist. Link to all three mesh product pages and three mesh specifications.

### P0 — Quality, Safety & COA

**Pillar URL:** `/en/resources/flaxseed-quality-safety-guide/`  
**Primary query:** flaxseed quality specification / flaxseed testing and COA  
**Not targeting:** “how to read a COA” exactly; the existing article owns that.

| Order | Cluster URL | Working title | Primary query / intent | EN words | Existing? |
|---:|---|---|---|---:|---|
| 0 | `/resources/flaxseed-quality-safety-guide/` | Flaxseed Quality, Safety and COA: Buyer's Guide | evidence layers and release decisions | 1,400–1,600 | new pillar |
| 1 | `/resources/flaxseed-contaminants-testing/` | Flaxseed Contaminants: Mycotoxins, Heavy Metals and Pesticides | what to test and what a result proves | 1,000–1,200 | new |
| 2 | `/resources/read-flaxseed-coa/` | How to Read a Flaxseed Ingredient COA | lot, method, basis, result | 950–1,100 | upgrade existing |
| 3 | `/resources/flaxseed-sampling-retained-samples/` | Flaxseed Sampling and Retained Samples | sample plan and dispute evidence | 850–1,000 | new |
| 4 | `/resources/flaxseed-food-feed-grade-paths/` | Food, Feed or Food Additive: Flaxseed Grade Paths | regulatory path by use | 1,000–1,200 | new |

Required original devices: three-layer evidence table (standard limit / company spec / lot COA); an acceptance table that does not assign a universal limit; a “what the number cannot prove” list. Link to standards, HACCP, methodology and relevant product specifications.

### P0 — China Sourcing & Supplier Qualification

**Pillar URL:** `/en/resources/china-flaxseed-sourcing-guide/`  
**Primary query:** how to qualify a flaxseed supplier in China  
**Not targeting:** `China flaxseed supplier` as a head commercial term; home/product/trust pages own that.

| Order | Cluster URL | Working title | Primary query / intent | EN words | Existing? |
|---:|---|---|---|---:|---|
| 0 | `/resources/china-flaxseed-sourcing-guide/` | China Flaxseed Sourcing: Supplier Qualification Guide | supplier selection and document consistency | 1,300–1,500 | new pillar |
| 1 | `/resources/china-flaxseed-supplier-checklist/` | Questions to Ask a Flaxseed Supplier in China | first-call checklist | 950–1,100 | upgrade existing |
| 2 | `/resources/flaxseed-supplier-document-pack/` | Flaxseed Supplier Document Pack | TDS, COA, licences, origin, packing list | 900–1,000 | new |
| 3 | `/resources/flaxseed-factory-audit-questions/` | Flaxseed Factory Audit Questions | plant walk-through and evidence | 950–1,100 | new |
| 4 | `/resources/flaxseed-moq-packaging-lead-time/` | Flaxseed MOQ, Packaging and Lead Time | commercial terms without invented prices | 850–1,000 | new |

Required original devices: document consistency matrix; a five-stage qualification flow (sample → specification → audit → trial → release); a “red flag” list. Link to factory, certifications, export supply and contact pages.

### P1 — Flaxseed Cake, Meal & Oil

**Pillar URL:** `/en/resources/flaxseed-cake-meal-oil-guide/`  
**Primary query:** flaxseed meal and oil processing / press cake vs meal  
**Not targeting:** the exact product head terms owned by `/products/flaxseed-cake/` and `/products/flaxseed-oil/`.

| Order | Cluster URL | Working title | Primary query / intent | EN words | Existing? |
|---:|---|---|---|---:|---|
| 0 | `/resources/flaxseed-cake-meal-oil-guide/` | Flaxseed Cake, Meal and Oil: Process Guide | route and identity decisions | 1,400–1,600 | new pillar |
| 1 | `/resources/press-cake-vs-meal/` | Flaxseed Press Cake vs. Expeller-Pressed Meal | solid vs milled identity | 950–1,100 | upgrade existing |
| 2 | `/resources/expeller-pressed-vs-defatted-flaxseed-meal/` | Expeller-Pressed vs. Defatted Flaxseed Meal | oil-removal route and residual oil | 1,000–1,200 | new |
| 3 | `/resources/flaxseed-oil-av-pv-ala/` | Flaxseed Oil Quality: AV, PV and ALA | oil release indicators | 950–1,100 | new |
| 4 | `/resources/flaxseed-oil-storage-packaging/` | Flaxseed Oil Storage and Packaging | oxygen, light, temperature and holding time | 850–1,000 | new |

Required original devices: process-route diagram in text/table form; residual-oil/basis table; oil release indicator table. Link to cake, oil, kernel-oil and specification pages.

### P1 — Flaxseed for Pet Food

**Pillar URL:** `/en/resources/flaxseed-for-pet-food-guide/`  
**Primary query:** flaxseed for pet food formulation  
**Not targeting:** `flaxseed ingredients for pet food` commercial page; `/applications/` owns that.

| Order | Cluster URL | Working title | Primary query / intent | EN words | Existing? |
|---:|---|---|---|---:|---|
| 0 | `/resources/flaxseed-for-pet-food-guide/` | Flaxseed for Pet Food: Formulation Guide | form, dose, process and evidence | 1,400–1,600 | new pillar |
| 1 | `/resources/flaxseed-in-dog-food-formulation/` | Flaxseed in Dog Food Formulation | ALA, fiber, extrusion and palatability | 1,000–1,200 | new |
| 2 | `/resources/flaxseed-in-cat-food-formulation/` | Flaxseed in Cat Food Formulation | cat-specific formulation and limits | 1,000–1,200 | new |
| 3 | `/resources/flaxseed-oil-vs-ground-flaxseed-in-pet-food/` | Flaxseed Oil vs. Ground Flaxseed in Pet Food | form choice and stability | 900–1,000 | new |
| 4 | `/resources/flaxseed-fiber-in-pet-food/` | Flaxseed Fiber in Pet Food | fiber function and specification | 850–1,000 | new |

Guardrails: no therapeutic, veterinary, or disease-treatment claims; distinguish ALA from EPA/DHA; label any inclusion-rate discussion as formulation guidance, not a universal dose. Link to applications, product-range and pet-food specification pages.

### P2 — Flaxseed Fractions: Hulls, Gum & Kernel

**Pillar URL:** `/en/resources/flaxseed-fractions-guide/`  
**Primary query:** flaxseed hulls, gum and kernel fractions  
**Not targeting:** commercial product terms owned by `/products/flaxseed-gum/`, `/products/flaxseed-hulls/`, `/products/flaxseed-kernel/`.

| Order | Cluster URL | Working title | Primary query / intent | EN words | Existing? |
|---:|---|---|---|---:|---|
| 0 | `/resources/flaxseed-fractions-guide/` | Flaxseed Fractions: Hulls, Gum and Kernel Guide | separation and identity | 1,300–1,500 | new pillar |
| 1 | `/resources/flaxseed-hulls-fiber-specification/` | Flaxseed Hulls: Fiber and Specification | fiber basis, purity and separation | 900–1,000 | new |
| 2 | `/resources/flaxseed-gum-viscosity-grade/` | Flaxseed Gum: Viscosity, Grade and Function | viscosity conditions and grade | 1,000–1,200 | new |
| 3 | `/resources/flaxseed-kernel-vs-whole-seed/` | Flaxseed Kernel vs. Whole Seed | dehulling and fraction identity | 850–1,000 | new |
| 4 | `/resources/flaxseed-kernel-oil-vs-seed-oil/` | Flaxseed Kernel Oil vs. Whole-Seed Oil | starting fraction and oil quality | 850–1,000 | new |
| 5 | `/resources/flaxseed-hull-powder-vs-hulls/` | Flaxseed Hull Powder vs. Hulls | particle form and use | 800–950 | new |

Do not publish this pillar until the extension specifications’ “to be agreed” values are stable. Use the existing product and spec pages as the source of truth; do not invent grade or viscosity values.

## 6. Anti-cannibalization rules

| Existing page | Owns this query/intent | Do not create | New cluster must target |
|---|---|---|---|
| `/resources/flaxseed-powder-vs-meal/` | powder vs meal comparison | another powder-vs-meal page | mesh selection, flow, oxidation |
| `/resources/full-fat-flaxseed-specifications/` | full-fat powder specification | another “full-fat specification” page | specification audit, storage, application |
| `/resources/press-cake-vs-meal/` | cake vs meal | another cake-vs-meal page | expeller vs defatted, oil quality |
| `/resources/read-flaxseed-coa/` | how to read a COA | another COA reading guide | contaminants, sampling, grade paths |
| `/resources/china-flaxseed-supplier-checklist/` | supplier first-call checklist | another generic supplier checklist | document pack, factory audit, MOQ |
| `/products/flaxseed-powder-40-mesh/` etc. | product + mesh commercial term | article targeting the same product term | comparison and process selection |
| `/products/flaxseed-gum/` | flaxseed gum supplier/product | article targeting “flaxseed gum supplier” | viscosity/grade/functional selection |
| `/applications/` | flaxseed ingredients for pet food | article targeting the same commercial term | formulation and species-level guidance |
| `/` | China flaxseed supplier / brand | broad “China supplier” article | supplier qualification and evidence |

One query has one owner. Articles link to product pages; product pages link back to two contextual articles, not all articles.

## 7. Internal-link and hub rules

1. Upgrade `/resources/` from a flat list to a library hub with **six pillar cards**, each showing a one-sentence promise and chapter count.
2. Every cluster links to:
   - its pillar;
   - two sibling chapters;
   - one product or specification page;
   - one standards/quality/trust page.
3. Every pillar links to:
   - all chapters;
   - three relevant products;
   - two trust/evidence pages (standards, HACCP, methodology or factory).
4. Each product page gets a “Further reading” block with two articles:
   - 40/80/120 mesh → powder pillar + mesh selection/oxidation;
   - brown/golden seed → buyer guide + product forms or supplier checklist;
   - cake → cake/meal/oil pillar + press-cake comparison;
   - oil → cake/meal/oil pillar + oil AV/PV;
   - hulls/hull gum/kernel → fractions pillar + the matching fraction article.
5. `/applications/` links to the pet-food pillar and two formulation articles.
6. `/standards/`, `/haccp/` and `/methodology/` link to the quality pillar and COA/sampling articles.
7. No new page ships without at least four contextual inbound links; the pillar must be reachable from `/resources/`, the home knowledge block, and at least one commercial page.
8. Use `Article` schema, visible author/reviewer byline, FAQ only where the page has real questions, and a Markdown sidecar.

## 8. Delivery waves

### Wave 0 — structure before writing

- Add `pillar` and `order` fields to the resource article model.
- Upgrade `/resources/` to grouped pillar cards with dynamic counts.
- Add the “Further reading” data map to product pages.
- Define the canonical link map; do not publish new articles yet.

### Wave 1 — P0, English first

- 3 pillars: powder, quality, sourcing.
- 3 new clusters in each; upgrade the four existing articles in those pillars.
- 12 new pages (3 pillars + 9 clusters) in English; Chinese follows only after the English page passes review.
- Expected English resource library: 5 existing + 12 new = 17 resource pages.

### Wave 2 — P1

- 2 pillars: cake/meal/oil and pet food.
- 7 new clusters; upgrade `press-cake-vs-meal`.
- 9 new pages in English.

### Wave 3 — P2

- 1 fractions pillar + 5 clusters.
- 6 new pages in English, only after extension-spec status is stable.

### Chinese sequence

Write Chinese independently after each English pillar has a stable outline and claims. Do not translate sentence by sentence. Target 1,200–1,800 Chinese characters for a pillar and 800–1,200 for a cluster; retain technical abbreviations only where the Chinese page already uses them.

### Publishing

Use the existing static deployment but stage new URLs: publish 2 pages per day rather than 20 at once, and keep a page out of the sitemap until its links, schema and sidecar pass. The site already has `llms.txt` and Markdown sidecars; every new page must join both.

## 9. Acceptance criteria

- 6 pillars and 21 new clusters per language, plus 5 upgraded existing articles.
- Pillars 1,300–1,600 English words; clusters 800–1,200; Chinese equivalents within the targets above.
- At least 2 substantive tables per page, not decorative FAQ padding.
- Every page has a quick answer, a decision framework, a failure/limitation section, an `In our view` / `我们的看法` block, and real sources.
- No invented COA values, certification claims, customer cases, search volume, prices, or health claims.
- Every new page has one H1, a 45–60 character title where possible, a 140–155 character English description, an Article schema and a Markdown sidecar.
- Each article has at least four contextual inbound links; each product page links to two relevant articles; `/resources/` links all six pillars.
- Build stays at 0 broken internal links, 0 orphan/unreachable pages, 0 forms, and no CJK on English pages.
- Duplicate-content target: no same-language article pair above **0.50** 5-gram Jaccard; aim for <0.45.
- Do not create a second URL for an existing comparison. Upgrade the existing page and give it `order` inside the pillar.

## 10. Owner inputs and blockers

The following cannot be invented and will block specific clusters:

- Actual lot values and released specifications for each SKU; current values are review data.
- Certificate numbers, issuing bodies, scopes and expiry dates for ISO/food/feed/customs.
- Named technical reviewer and job title.
- Remaining product photos for hulls, kernel, kernel oil, hull powder and the full-fat family.
- Confirmed MOQ, packaging formats, lead times, and destination-market document requirements.
- Any claim about a specific market approval or customer reference.

Until those exist, the pages can still be written around method, decision logic, document checklists and “what to verify”, but not around measured performance or approvals.
