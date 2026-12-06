# DINWEYS product identity master

Status: **working matrix for 2026-12 audit**. Last review: 2026-12-06.
No row authorizes a public specification, stock claim, certificate, price or health claim. “Company-confirmed” means the company named the identity; it does not prove a released lot or an independently audited capacity.

## 1. Identity matrix

| # | Product | Route | Form / oil status | Particle / fraction | Intended use (evaluation) | Available specification | Supply status | Source evidence |
|---:|---|---|---|---|---|---|---|---|
| 1 | Brown Flaxseed | Whole seed; cleaning and sorting | Whole seed; natural oil | Whole seed | Milling, blending, further processing; food or feed path to be declared | Internal control 1.0 values in `SPEC-001`; lot COA needed | Current range; **in-house production** (2026-12-06) | Owner product list; `products.ts` |
| 2 | Golden Flaxseed | Whole seed; cleaning and colour sorting | Whole seed; natural oil | Whole seed | Milling, light-coloured formulations | Internal control 1.0 values in `SPEC-002`; lot COA needed | Current range; **in-house production** (2026-12-06) | Owner product list |
| 3 | 40 Mesh Flaxseed Powder | Whole-seed milling and screen classification; 40 mesh | Full-fat whole-seed powder; natural seed oil retained; no prior extraction or defatting | 40 mesh | Dry blends, food/pet-food evaluation | Internal control 1.0 values in `SPEC-003`; sieve distribution and basis in the sheet | Current core; **in-house production** | Company product list |
| 4 | 80 Mesh Flaxseed Powder | Whole-seed milling and screen classification; 80 mesh | Full-fat whole-seed powder; natural seed oil retained; no prior extraction or defatting | 80 mesh | Dry blends, general powder use | Internal control 1.0 values in `SPEC-004`; sieve distribution and basis in the sheet | Current core; **in-house production** | Company product list |
| 5 | 120 Mesh Flaxseed Powder | Whole-seed milling and screen classification; 120 mesh | Full-fat whole-seed powder; natural seed oil retained; no prior extraction or defatting | 120 mesh | Fine dry blends, dispersion-sensitive use | Internal control 1.0 values in `SPEC-005`; sieve distribution and basis in the sheet | Current core; **in-house production** | Company product list |
| 6 | Flaxseed Hulls | Dehulling / separation | Separated hull fraction; residual kernel to define | Coarse hulls | Fibre-rich fraction evaluation; feed/food path to confirm | Internal control 1.0 values in `SPEC-006`; fibre basis and purity needed | Current identity; **in-house production** | Owner product list |
| 7 | Flaxseed Cake (Press Cake) | Mechanical pressing | Pressed solid; residual oil to define | Cake, not milled meal | Further milling or feed/food ingredient evaluation | Internal control 1.0 values in `SPEC-007`; residual oil and form needed | Current identity; **in-house production** | Owner product list |
| 8 | Flaxseed Oil | Mechanical pressing and filtration; refining status declared in the specification | Oil | Liquid | Food/pet-food ingredient evaluation; oxidation data needed | Internal control 1.0 values in `SPEC-008`; AV/PV/ALA and refining status in the sheet | Current core; **in-house production** | Company product list |
| 9 | Flaxseed Gum | Mucilage extraction; route declared in the specification | Extract; viscosity specified with concentration and temperature | Powder/gum form declared in the sheet | Food-additive/functional evaluation | Internal control 1.0 values in `SPEC-009`; GB 1886.175 route and use category in the sheet | Current core; **in-house production** | Company product list |
| 10 | Flaxseed Kernel | Dehulling and kernel separation | Separated kernel; natural oil | Kernel fraction | Kernel pressing, fraction development, pet-food evaluation | `SPEC-010` internal control 1.0 | Current extension; **in-house production** | `products.ts`; owner library photo |
| 11 | Flaxseed Kernel Oil | Kernel pressing/extraction; refining to declare | Oil from kernel, not whole-seed oil | Liquid | Kernel-oil evaluation | `SPEC-011` internal control 1.0 | Current extension; **in-house production** | `products.ts` |
| 12 | Flaxseed Hull Powder | Milling of separated hulls | Hull-derived powder; fibre basis to define | Powder, mesh to agree | Fibre/handling evaluation | `SPEC-012` internal control 1.0 | Current extension; **in-house production** | `products.ts` |
| 13 | Full-Fat Flaxseed Powder (family) | Whole-seed milling without prior oil removal; 40/80/120 mesh variants | Full-fat whole-seed powder; natural seed oil retained | 40/80/120 mesh family | Food/pet-food ingredient evaluation | Family page; selected mesh sheet controls release | Current family; **in-house production** | `products.ts`; three mesh pages |
| 14 | Flaxseed Cake Powder | Mechanical pressing; press cake; milling and sieving | Powder from press cake; residual oil controlled at ≤6.5% | Powder; 80 mesh | Pet food/food powder evaluation; species/destination to confirm | Public `SPEC-014`; internal control 1.0 | Current core; **in-house production** | Company confirmation; product page |
| 15 | Defatted Flaxseed Powder | Defined defatting; defatted cake; milling and sieving | Powder; internal control residual oil ≤1.5% | Powder; 80 mesh | Pet food/food powder evaluation; species/destination to confirm | Public `SPEC-015`; internal control 1.0 | Current core; **in-house production** | Company confirmation; product page |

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

- 15 identities have public product pages. The two former drafts are now public as `flaxseed-cake-powder` and `defatted-flaxseed-powder`; their specifications are internal control 1.0.
- 15 specification sheets are public as **DINWEYS internal control specifications (version 1.0)**, not released contract specifications or COAs. Values are visible; the lot COA and contract control the actual shipment.
- All 15 identities are current names and are produced in-house. All 15 identities carry a version 1.0 internal control specification. The values are not lot results; the lot COA and contract control the actual shipment.
- The owner confirmed all 15 identities are self-produced (2026-12-06). This confirms the manufacturing relationship, not capacity, stock, yield or lot release.
