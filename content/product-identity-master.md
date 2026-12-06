# DINWEYS product identity master

Status: **working matrix for 2026-12 audit**. Last review: 2026-12-06.
No row authorizes a public specification, stock claim, certificate, price or health claim. “Owner-confirmed” means the owner named the identity; it does not prove in-house manufacture or a released lot.

## 1. Identity matrix

| # | Product | Route | Form / oil status | Particle / fraction | Intended use (evaluation) | Available specification | Supply status | Source evidence |
|---:|---|---|---|---|---|---|---|---|
| 1 | Brown Flaxseed | Whole seed; cleaning and sorting | Whole seed; natural oil | Whole seed | Milling, blending, further processing; food or feed path to be declared | Review values in `SPEC-001`; lot COA needed | Owner-confirmed range; **owner-confirmed in-house** (2026-12-06) | Owner product list; `products.ts` |
| 2 | Golden Flaxseed | Whole seed; cleaning and colour sorting | Whole seed; natural oil | Whole seed | Milling, light-coloured formulations | Review values in `SPEC-002`; lot COA needed | Owner-confirmed range; **owner-confirmed in-house** (2026-12-06) | Owner product list |
| 3 | 40 Mesh Flaxseed Powder | Whole-seed milling and sieving (actual route to confirm) | Powder; oil status to confirm per lot | 40 mesh | Dry blends, food/pet-food evaluation | Review values in `SPEC-003`; sieve method and oil status needed | Owner-confirmed identity; **owner-confirmed in-house** | Owner product list |
| 4 | 80 Mesh Flaxseed Powder | Whole-seed milling and sieving (actual route to confirm) | Powder; oil status to confirm per lot | 80 mesh | Dry blends, general powder use | Review values in `SPEC-004` | Owner-confirmed identity; **owner-confirmed in-house** | Owner product list |
| 5 | 120 Mesh Flaxseed Powder | Whole-seed milling and sieving (actual route to confirm) | Powder; oil status to confirm per lot | 120 mesh | Fine dry blends, dispersion-sensitive use | Review values in `SPEC-005` | Owner-confirmed identity; **owner-confirmed in-house** | Owner product list |
| 6 | Flaxseed Hulls | Dehulling / separation | Separated hull fraction; residual kernel to define | Coarse hulls | Fibre-rich fraction evaluation; feed/food path to confirm | Review values in `SPEC-006`; fibre basis and purity needed | Owner-confirmed identity; **owner-confirmed in-house** | Owner product list |
| 7 | Flaxseed Cake (Press Cake) | Mechanical pressing | Pressed solid; residual oil to define | Cake, not milled meal | Further milling or feed/food ingredient evaluation | Review values in `SPEC-007`; residual oil and form needed | Owner-confirmed identity; **owner-confirmed in-house** | Owner product list |
| 8 | Flaxseed Oil | Pressing/extraction; refining status to declare | Oil | Liquid | Food/pet-food ingredient evaluation; oxidation data needed | Review values in `SPEC-008`; AV/PV/ALA needed | Owner-confirmed identity; **owner-confirmed in-house** | Owner product list |
| 9 | Flaxseed Gum | Extraction/purification; food-additive route to confirm | Extract; viscosity depends on test conditions | Powder/gum form to confirm | Food-additive/functional evaluation | Review values in `SPEC-009`; GB 1886.175 route to confirm | Owner-confirmed identity; **owner-confirmed in-house** | Owner product list |
| 10 | Flaxseed Kernel | Dehulling and kernel separation | Separated kernel; natural oil | Kernel fraction | Kernel pressing, fraction development, pet-food evaluation | `SPEC-010` internal control 1.0 | Owner-confirmed extension; **owner-confirmed in-house** | `products.ts`; owner library photo |
| 11 | Flaxseed Kernel Oil | Kernel pressing/extraction; refining to declare | Oil from kernel, not whole-seed oil | Liquid | Kernel-oil evaluation | `SPEC-011` internal control 1.0 | Owner-confirmed extension; **owner-confirmed in-house** | `products.ts` |
| 12 | Flaxseed Hull Powder | Milling of separated hulls | Hull-derived powder; fibre basis to define | Powder, mesh to agree | Fibre/handling evaluation | `SPEC-012` internal control 1.0 | Owner-confirmed extension; **owner-confirmed in-house** | `products.ts` |
| 13 | Full-Fat Flaxseed Powder (family) | Whole-seed milling without prior oil removal; actual route to confirm | Powder; natural oil remains | 40/80/120 mesh family | Food/pet-food ingredient evaluation | Family page; selected mesh sheet controls release | Owner-confirmed family; **owner-confirmed in-house** | `products.ts`; three mesh pages |
| 14 | Flaxseed Cake Powder | Mechanical pressing; press cake; milling and sieving | Powder from press cake; residual oil to define | Powder; particle size to agree | Pet food/food powder evaluation; species/destination to confirm | Public `SPEC-014`; internal control 1.0 | Owner-confirmed in-house (2026-12-06) | Owner confirmation; product page |
| 15 | Defatted Flaxseed Powder | Defined defatting; defatted cake; milling and sieving | Powder; low residual oil only after analysis | Powder; particle size to agree | Pet food/food powder evaluation; species/destination to confirm | Public `SPEC-015`; internal control 1.0 | Owner-confirmed in-house (2026-12-06) | Owner confirmation; product page |

## 2. Identity rules that must not be broken

1. **Whole-seed full-fat powder** is made by milling whole seed; natural oil remains. It is not the same as press-cake meal or defatted meal.
2. **Expeller-pressed cake meal** is the milled solid left after mechanical oil pressing. It is not a whole-seed full-fat powder, even if both are called “flaxseed meal”.
3. **Defatted meal** has passed through a defined defatting process. Do not assume its residual oil, protein or fibre without a specification and lot analysis.
4. **Hulls** are a separated seed-coat fraction; **hull powder** is milled hulls; neither is whole-seed powder.
5. **Kernel** is the dehulled seed fraction; **kernel oil** is oil from that fraction, not whole-seed oil.
6. **Flaxseed oil** is not interchangeable with whole seed, powder or cake on a price-per-kg basis.
7. **Full-fat powder family** is a family page, not a fourth mesh SKU. The selected 40/80/120 mesh sheet controls release.
8. “Food grade” is a use-and-evidence path, not a universal certificate. “Feed” and “food” paths are separate.

## 3. Missing facts before a product can be quoted

For every identity:

- actual starting material and process route;
- whether the product is made in-house, contract-manufactured, sourced or traded;
- specification values with unit, basis, method and type (typical/range/guarantee);
- lot COA and sampling plan;
- packaging, MOQ, lead time and shelf-life basis (public standard: 25 kg, OEM available, MOQ 500 kg/SKU, 24 months unopened);
- food/feed licence scope and destination requirements;
- for oil/gum: AV, PV, ALA, moisture, impurities or viscosity conditions, as applicable;
- for hulls/hull powder: fibre method/basis, purity and particle size;
- for kernels: dehulling yield, residual hull, oil content and damage.

## 4. Public-page status

- 15 identities have public product pages. The two former drafts are now public as `flaxseed-cake-powder` and `defatted-flaxseed-powder`; their specifications are still review/`to-be-agreed`.
- 15 specification sheets are public as **DINWEYS internal control specifications (version 1.0)**, not released contract specifications or COAs. Values are visible; the lot COA and contract control the actual shipment.
- All 15 identities are owner-confirmed names and owner-confirmed in-house. All 15 identities carry a version 1.0 internal control specification. The values are not lot results; the lot COA and contract control the actual shipment.
- The owner confirmed all 15 identities are self-produced (2026-12-06). This confirms the manufacturing relationship, not capacity, stock, yield or lot release.
