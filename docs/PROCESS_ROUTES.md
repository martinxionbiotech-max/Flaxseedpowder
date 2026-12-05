# DINWEYS — Reference Process Routes

- Version: 0.1-review
- Source of truth: owner product list (nine identities) and the public standards map
- Diagrams: `public/diagrams/route-*.svg`; HACCP flow: `public/diagrams/haccp-flow.svg`
- Site page: `/en/process/` and `/zh/process/`

> These are **demo process routes** for the test build. The equipment list and sequence are illustrative; a real plant must replace them with its own layout and validated HACCP data.

## 1. Route summary

| Product | Steps shown in the diagram | Co-product | Main control focus |
|---|---|---|---|
| Brown flaxseed | receiving, pre-cleaning, destoning, magnetic, grading, optional heat, metal detection, packing | none | colour, purity, moisture, foreign matter |
| Golden flaxseed | receiving, pre-cleaning, destoning, magnetic, colour sorting, optional heat, metal detection, packing | none | colour consistency, purity, moisture |
| 40 mesh powder | receiving, cleaning, magnetic, milling, 40 mesh sieving, metal detection, packing | none | mesh distribution, oil exposure, moisture, metal |
| 80 mesh powder | same with 80 mesh sieving | none | flow, dispersion, dust, oxidation |
| 120 mesh powder | same with 120 mesh sieving | none | fines, static, dust, oxidation, packaging |
| Flaxseed hulls | receiving, cleaning, dehulling, hull separation, sieving, metal detection, packing | kernel/meal stream possible | fraction purity, fibre basis, foreign matter |
| Flaxseed cake | receiving, cleaning, optional tempering, pressing, cake cooling, metal detection, packing | crude oil | residual oil, moisture, cake size, foreign matter |
| Flaxseed oil | receiving, cleaning, pressing/extraction, crude filtration, optional refining, filling, packing | cake/meal | extraction route, refining status, PV, AV |
| Flaxseed gum | receiving, cleaning, aqueous extraction, separation, concentration, purification/drying, milling, metal detection, packing | route-dependent | viscosity, purity, ash, heavy metals, microbiology |

## 2. Diagram files

| Diagram | File |
|---|---|
| Brown flaxseed | `public/diagrams/route-brown-flaxseed.svg` |
| Golden flaxseed | `public/diagrams/route-golden-flaxseed.svg` |
| 40 mesh powder | `public/diagrams/route-flaxseed-powder-40-mesh.svg` |
| 80 mesh powder | `public/diagrams/route-flaxseed-powder-80-mesh.svg` |
| 120 mesh powder | `public/diagrams/route-flaxseed-powder-120-mesh.svg` |
| Flaxseed hulls | `public/diagrams/route-flaxseed-hulls.svg` |
| Flaxseed cake | `public/diagrams/route-flaxseed-cake.svg` |
| Flaxseed oil | `public/diagrams/route-flaxseed-oil.svg` |
| Flaxseed gum | `public/diagrams/route-flaxseed-gum.svg` |
| HACCP flow | `public/diagrams/haccp-flow.svg` |

All diagrams are vector SVG, with English and Chinese labels. Solid boxes are normal steps; dashed boxes are optional or conditional (for example, heat treatment for direct-edible seed, refining if declared, or tempering if used).

## 3. What the diagrams deliberately do not say

- They do not state equipment capacity, line speed or plant address.
- They do not state that every product passes through the optional step.
- They do not decide whether a step is a CCP; that belongs to the HACCP hazard analysis.
- They do not state that the product is food grade or feed grade.
- They do not replace a site visit or a supplier audit.

## 4. What the demo assumes

The demo route assumes:

1. A single dry-processing line with air-screen cleaning, destoning, magnetic separation, milling or pressing, metal detection and 25 kg packing.
2. A hammer mill and a 40/80/120 mesh screener for the powder routes.
3. A screw press for cake and oil, with optional refining.
4. An aqueous extraction line for gum.
5. The equipment shown in `src/data/processRoutes.ts`.

The public page uses “demo process route” and “test data” language.
