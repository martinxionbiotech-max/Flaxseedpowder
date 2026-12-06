# 06 — Content gap analysis

This is a content/architecture gap analysis, not a keyword-volume report. Queries below are inferred from rendered H1/title and page intent; no search volume, CPC or competitor position is assumed.

## 1. Current cluster coverage

| Prompt cluster | Existing coverage | Assessment |
|---|---|---|
| A. Flaxseed powder and milling | Pillar `flaxseed-powder-guide` + 5 chapters; 3 mesh product pages + family page | Strong |
| B. Flaxseed cake and meal | Pillar `flaxseed-cake-meal-oil-guide`; expeller-vs-defatted and press-cake-vs-meal articles; one `flaxseed-cake` product page | **Partial** — no public cake-meal or defatted-meal product identity |
| C. Flaxseed oil and oil quality | Pillar `flaxseed-cake-meal-oil-guide`; AV/PV/ALA and storage chapters; oil product page | Strong |
| D. Flaxseed hulls and fractions | Fractions pillar + hulls, hull-powder, kernel and kernel-oil chapters; hulls and hull-powder pages | Strong, but two extension specs are still “to be agreed” |
| E. Flaxseed gum | Fractions pillar + gum viscosity chapter; gum product page | Strong on identity; viscosity evidence still needs a real test method |
| F. Quality, safety and COA | Pillar `flaxseed-quality-safety-guide` + 4 chapters | Strong |
| G. Supplier qualification | Pillar `china-flaxseed-sourcing-guide` + 4 chapters | Strong |
| H. Flaxseed for pet food | Pillar `flaxseed-for-pet-food-guide` + 4 chapters | Strong |
| I. Processing and manufacturing | `/process/`, `/manufacturing-quality/`, HACCP and factory pages; Cake/Meal/Oil pillar | **Partial** — no dedicated processing/manufacturing pillar; process pages are structural, not a buyer guide |
| J. China sourcing and export | Sourcing pillar + `/export-supply/` + documents/MOQ chapters | Strong |

## 2. Highest-value gaps

### P1 — missing product identities

1. **Expeller-pressed flaxseed cake meal**
   - Why it matters: buyers search for “flaxseed meal” and “flaxseed cake meal” as feed/food ingredients; the current site has press cake but not the milled solid.
   - What is missing: process route, residual-oil range, particle size, packaging, supply status.
   - Action: owner review of `content/product-drafts/flaxseed-cake-meal.*`; publish only after the route and specification are confirmed.

2. **Defatted flaxseed meal**
   - Why it matters: a defatted product has different residual oil and protein economics; it is not interchangeable with press-cake meal.
   - What is missing: defatting route, residual oil, solvent/residue status, protein/fibre basis, supply.
   - Action: owner review of `content/product-drafts/defatted-flaxseed-meal.*`; do not publish a “low-oil” claim without analysis.

### P1 — missing commercial application landing

- The source plan names a pet-food application route, but the current public application routes are `/applications/` and `/applications/food/`; there is no dedicated `/applications/pet-food/` landing. The pet-food cluster exists under `/resources/`, so this is a commercial navigation gap rather than a content vacuum.
- Action: decide whether `/applications/pet-food/` should exist; do not create a thin duplicate of the resource pillar.

### P2 — specification and procurement

- Product pages link to specifications but do not include a **packaging options** table with verified formats.
- Product pages have no product-specific FAQ; the procurement table is useful but not a substitute for structured Q&A.
- No public MOQ/lead-time table exists because the owner has not supplied verified values.
- No public sample-request workflow exists; the new product-specific mailto collects the fields without a form.

### P2 — content forms

- The library is strong on guides and comparisons; it has fewer **decision tools/calculators** (e.g. mesh-to-use-case, packaging unit conversion) and **regulatory path selectors**.
- Do not add generic articles for keyword variants. Add a tool or a decision page only when it answers a recurring buyer question with a usable output.

## 3. Pages that should not be added

- A separate page for every mesh/grade of the same identity without a distinct specification: the 40/80/120 family already has three pages; adding more variants would cannibalise them.
- A “flaxseed powder” page duplicating the 40/80/120 pages: the current powder pillar and family page already own that intent.
- A generic “about flaxseed” article with no DINWEYS product or procurement angle.
- A “healthy flaxseed” or medical/disease page: outside the B2B ingredient scope and risks unsupported health claims.
- A page claiming organic, non-GMO, halal, kosher, FDA approval or a named customer without evidence.

## 4. Recommended next content actions

1. Owner review of the two draft product identities (no public route yet).
2. Confirm supply status for all 13 public identities and add a `supplyStatus` field to the product data model.
3. Add the pet-food application decision only if it can link to the existing pillar and products without duplicating them.
4. Add one procurement FAQ per product only after real answers exist for document pack, packaging and lead time.
5. Add a verified packaging table when the owner supplies formats; do not turn the current “confirm actual format” language into a catalogue guess.
