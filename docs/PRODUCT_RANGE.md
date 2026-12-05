# DINWEYS — Owner-Supplied Product Range

- Source of truth: owner message, 2026-12-04
- Supersedes the seven-form list in the source document pack and `docs/EXECUTION_PLAN.md`
- Status: product identity and demo analytical/commercial fields completed for the test project
- Standards: see `docs/STANDARDS_MATRIX.md`; not every product has a dedicated GB product standard
- Public mode: review build (`PUBLIC_REVIEW=true`); all pages `noindex`

## Product identities

| # | English name | 中文名 | Form | Confirmed input | Demo/test data |
|---:|---|---|---|---|---|
| 1 | Brown Flaxseed | 棕色亚麻籽 | Whole seed | Product identity, seed colour, demo oil/moisture/impurity values | Replace demo values with real lot data before issue |
| 2 | Golden Flaxseed | 黄金亚麻籽 | Whole seed | Product identity, colour, demo oil 41.2%, moisture 7.1%, impurity 0.6% | Replace demo values with real lot data |
| 3 | 40 Mesh Flaxseed Powder | 40目亚麻籽粉 | Powder | 40 mesh; demo fat 39.5%, protein 22.5%, moisture 7.0% | Replace demo values with real lot data |
| 4 | 80 Mesh Flaxseed Powder | 80目亚麻籽粉 | Powder | 80 mesh; demo fat 39.0%, protein 22.8%, moisture 6.8% | Replace demo values with real lot data |
| 5 | 120 Mesh Flaxseed Powder | 120目亚麻籽粉 | Powder | 120 mesh; demo fat 38.5%, protein 23.0%, moisture 6.5% | Replace demo values with real lot data |
| 6 | Flaxseed Hulls | 亚麻籽皮 | Hulls | Product identity; demo purity 96.2%, fibre 34.8% | Replace demo values with real lot data |
| 7 | Flaxseed Cake | 亚麻籽饼 | Cake | Product identity; demo fat 6.2%, protein 32.5%, moisture 10.8% | Replace demo values with real lot data |
| 8 | Flaxseed Oil | 亚麻籽油 | Oil | Product identity; demo acid 0.7 mg/g, PV 0.08 g/100g, ALA 53.2% | Replace demo values with real lot data |
| 9 | Flaxseed Gum | 亚麻籽胶 | Gum | Product identity; demo viscosity 7200 mPa·s, ash 9.5% | Replace demo values with real lot data |

## Grade context

The owner states that the products are used as **pet food ingredients** and are also available for **food-grade** use. The site therefore presents two grade contexts:

- `Pet food ingredient`
- `Food grade`

This is a use context, not a certification. No `FDA Approved`, `Certified`, `Organic`, `Non-GMO`, `Halal`, `Kosher` or similar status is claimed. Food-grade suitability must be confirmed product by product, lot by lot and destination by destination against the applicable specification and documents.

## Naming rules

1. Do not collapse the three powder meshes into one generic product page.
2. Do not call a cake a meal; do not call a milled product a cake.
3. Do not describe brown and golden flaxseed as nutritionally identical; colour is an identity, not a full specification.
4. Do not add `Solvent-Extracted`, `Cold-Pressed`, `Organic` or `Non-GMO` without a written process or certificate.
5. Do not publish 20 kg / 25 kg as a DINWEYS packaging fact; those numbers are examples only.
6. Do not present the owner list as a stock, capacity, MOQ or lead-time guarantee.

## Public routes

```text
/en/products/brown-flaxseed/                  /zh/products/brown-flaxseed/
/en/products/golden-flaxseed/                 /zh/products/golden-flaxseed/
/en/products/flaxseed-powder-40-mesh/         /zh/products/flaxseed-powder-40-mesh/
/en/products/flaxseed-powder-80-mesh/         /zh/products/flaxseed-powder-80-mesh/
/en/products/flaxseed-powder-120-mesh/        /zh/products/flaxseed-powder-120-mesh/
/en/products/flaxseed-hulls/                  /zh/products/flaxseed-hulls/
/en/products/flaxseed-cake/                   /zh/products/flaxseed-cake/
/en/products/flaxseed-oil/                    /zh/products/flaxseed-oil/
/en/products/flaxseed-gum/                    /zh/products/flaxseed-gum/
```

Standards page: `/en/standards/` / `/zh/standards/`
Specification index: `/en/specifications/` / `/zh/specifications/`
Process routes: `/en/process/` / `/zh/process/`
HACCP demo plan: `/en/haccp/` / `/zh/haccp/`

Food-grade application page:

```text
/en/applications/food/
/zh/applications/food/
```

## Evidence still required before production indexing

- Product specification for each of the nine identities.
- Lot-specific COA and the test methods behind it.
- Food-grade compliance documents applicable to the intended use and destination.
- Packaging, storage, shelf-life basis, MOQ and lead time.
- Real product/factory photos and the legal entity, address and contact channel.
