# 04 — Product identity audit

**Scope:** 13 public product identities (26 pages), 13 specification sheets (26 pages), 2 prompt-required identities without public pages, plus the full-fat family page.

The full matrix is in `content/product-identity-master.md`. This report states the audit conclusion, not a new product catalogue.

## 1. Public identities

| Identity | Public page | Specification | Supply status |
|---|---|---|---|
| Brown Flaxseed | `/en/products/brown-flaxseed/` + ZH | SPEC-001 | Owner-confirmed name; in-house status **NEEDS_VERIFICATION** |
| Golden Flaxseed | `/en/products/golden-flaxseed/` + ZH | SPEC-002 | Owner-confirmed; **NEEDS_VERIFICATION** |
| 40 Mesh Flaxseed Powder | `/en/products/flaxseed-powder-40-mesh/` + ZH | SPEC-003 | Owner-confirmed; **NEEDS_VERIFICATION** |
| 80 Mesh Flaxseed Powder | `/en/products/flaxseed-powder-80-mesh/` + ZH | SPEC-004 | Owner-confirmed; **NEEDS_VERIFICATION** |
| 120 Mesh Flaxseed Powder | `/en/products/flaxseed-powder-120-mesh/` + ZH | SPEC-005 | Owner-confirmed; **NEEDS_VERIFICATION** |
| Flaxseed Hulls | `/en/products/flaxseed-hulls/` + ZH | SPEC-006 | Owner-confirmed; **NEEDS_VERIFICATION** |
| Flaxseed Cake (Press Cake) | `/en/products/flaxseed-cake/` + ZH | SPEC-007 | Owner-confirmed; **NEEDS_VERIFICATION** |
| Flaxseed Oil | `/en/products/flaxseed-oil/` + ZH | SPEC-008 | Owner-confirmed; **NEEDS_VERIFICATION** |
| Flaxseed Gum | `/en/products/flaxseed-gum/` + ZH | SPEC-009 | Owner-confirmed; **NEEDS_VERIFICATION** |
| Flaxseed Kernel | `/en/products/flaxseed-kernel/` + ZH | SPEC-010 (to be agreed) | Extension; **NOT VERIFIED** |
| Flaxseed Kernel Oil | `/en/products/flaxseed-kernel-oil/` + ZH | SPEC-011 (to be agreed) | Extension; **NOT VERIFIED** |
| Flaxseed Hull Powder | `/en/products/flaxseed-hull-powder/` + ZH | SPEC-012 (to be agreed) | Extension; **NOT VERIFIED** |
| Full-Fat Flaxseed Powder (family) | `/en/products/full-fat-flaxseed-powder/` + ZH | Family page; 40/80/120 sheets control release | Owner-confirmed family; **NOT VERIFIED** |

## 2. Required identities that are missing

### Expeller-pressed flaxseed cake meal

The prompt requires a distinct page for `/en/products/flaxseed-cake-meal/` and `/zh/products/flaxseed-cake-meal/`. The current site has **Flaxseed Cake (Press Cake)**, which is the solid that leaves the press. A cake meal is the milled solid after pressing; it is a different delivered form. Publishing it as “flaxseed cake” would conflate two identities.

Status: **draft only, not routed**. Draft at `content/product-drafts/flaxseed-cake-meal.en.md` / `.zh.md`.

### Defatted flaxseed meal

The prompt requires `/en/products/defatted-flaxseed-meal/` and `/zh/products/defatted-flaxseed-meal/`. No defatting route, residual-oil range, solvent/residue status or specification exists. It is not the same as expeller-pressed cake meal.

Status: **draft only, not routed**. Draft at `content/product-drafts/defatted-flaxseed-meal.en.md` / `.zh.md`.

## 3. Identity rules checked against the site

- Whole-seed full-fat powder is not press-cake meal: **pass**. Product notes and the full-fat family page distinguish them.
- Press-cake meal is not defatted meal: **partial**. The current product page distinguishes cake from meal in prose, but no public cake-meal/defatted identities exist.
- Hulls are not hull powder: **pass**. Separate pages and specification numbers exist.
- Kernel oil is not whole-seed oil: **pass**. Separate pages and specifications exist.
- Full-fat family is not a fourth mesh SKU: **pass**. The family page routes to the 40/80/120 sheets and says the selected sheet controls release.
- “Food grade” is not a universal certificate: **pass** in prose; no universal certificate claim was found.
- Product names and map values come from the owner-supplied range: **owner-reported**, not independently verified.

## 4. Product page content gaps

The templates already contain identity, process, buyer notes, boundary, applications, a pre-order table, documents, related products and further reading. Missing or weak:

1. **Supply capability** is not stated per identity, because no verified capacity, MOQ, lead time or stock status exists.
2. **Nutritional/chemical parameters** live mostly on the specification pages; product pages link to the sheet but do not repeat ranges. This is acceptable and avoids conflicting values.
3. **Packaging options** are generic (“confirm actual format”), not a published option list. Correct until the owner supplies packaging data.
4. **Product-specific FAQ** is absent; the product page has a procurement table instead. Not a defect, but a structured FAQ could improve extraction once real answers exist.
5. **Product images**: 10 of 13 identities. Missing: kernel oil, hull powder, full-fat powder. No substitute images were used.

## 5. Required evidence before a product page can become a commercial SKU page

- Actual manufacturing/supply route and site.
- Released specification with value, unit, basis, method and specification type.
- Lot COA, sampling plan and retained sample.
- Food/feed licence scope and destination requirements.
- Packaging, MOQ, lead time and shelf-life basis.
- Product photo matching the identity.

Until then, the pages correctly remain **identity + review specification**, not stock or offer pages.
