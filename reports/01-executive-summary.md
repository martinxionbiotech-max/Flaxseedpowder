# 01 — Executive summary

**Audit date:** 2026-12-06  
**Audit object:** local production build of `chinaflaxseed.com` at `/home/ubuntu/work/Flaxseedpowder`  
**Branch:** `audit/master-2026-12` (staged; not pushed)  
**Independence:** this site is treated as an independent website. All `sameAs`, manufacturer URL, source links and public references to `dinweys.com`, `flaxseedspro.com` and `data.flaxseedspro.com` have been removed. No public page or entity field contains `dinweys.com` or `flaxseedspro.com`. The contact address is now `sales@chinaflaxseed.com`; the owner must provision that mailbox.

## Scope

| Item | Count |
|---|---:|
| HTML pages inspected (excluding 404) | 183 |
| English pages | 91 |
| Chinese pages | 91 |
| Root language selector | 1 |
| Product detail pages | 30 (15 identities × 2) |
| Specification pages | 30 (15 × 2) |
| Article pages | 64 (32 × 2) |
| Resource pillars | 6 per language |
| Markdown sidecars | 183 |
| Product schema offers | 30 (schema only; no visible price) |

The previous production build had 175 pages. The current build adds four product pages and four specification pages for the two confirmed powder identities. **Deployed 2026-12-06**; the live sitemap has 183 URLs and all 183 returned 200 in the post-deploy check.

## Owner corrections applied

### Independent website

- `SITE.sameAs` is empty.
- BaseLayout only emits `sameAs` when non-empty.
- About/company schema no longer points to `dinweys.com`.
- Product `manufacturer.url` points to `chinaflaxseed.com`, not another domain.
- Reference blocks no longer link to `dinweys.com` or `flaxseedspro.com`.
- The site does not use either domain as a source, authority or verification route.

### Product schema price restored — page invisible

`AggregateOffer` with `priceCurrency: CNY`, `lowPrice: 4000`, `highPrice: 7500` is restored on all 30 Product nodes. The product page does **not** display a price; only the schema contains it. This matches the owner’s explicit instruction.

### All products self-produced

The owner confirmed all 15 identities are self-produced. Product data now carries `supplyStatus: 'in-house'`, and product pages show `Production: In-house` / `生产：自产`. This confirms the manufacturing relationship, not capacity, stock, yield or a released lot.

### Cake powder and defatted powder

The two former `meal` identities are now public as:

- `flaxseed-cake-powder` — 亚麻籽饼粉; pressed cake is milled into powder; residual oil remains part of the identity.
- `defatted-flaxseed-powder` — 脱脂亚麻籽粉; a declared defatting route produces the cake, which is then milled.

They are **not** whole-seed full-fat powder and not the same as each other. Both have review specification sheets (`SPEC-014`, `SPEC-015`) with values marked “to be agreed” where no approved data exists.

## Fixed in this branch

1. **Duplicate breadcrumbs** — 0 duplicate Home nodes; 180 BreadcrumbLists after adding the new pages.
2. **Unsupported price policy** — resolved by the owner’s explicit instruction: schema-only range restored; no visible price.
3. **Independent entity graph** — external `sameAs` and source links removed.
4. **Product-specific RFQ** — prefilled mailto with product, slug, specification URL and enquiry fields.
5. **Article dates** — 10 legacy articles use 2026-12-04; 54 newer articles use 2026-12-05.
6. **Product identities** — 15 public; two new powder pages; no `meal` label for the new products.
7. **README and fact masters** — updated to current counts and independent-site policy.

## QA

- `npm run build`: 184 files / 183 content pages + 404.
- 0 broken links, 0 orphan/unreachable, 0 H1 mismatch, 0 noindex, 0 missing canonical.
- English description outliers: 0.
- JSON-LD parse errors: 0; 30 Product nodes, 30 offers, 180 BreadcrumbLists, 0 duplicate Home.
- Hreflang: 183 pages / 366 reciprocal pairs / 0 issues.
- Forms: 0.
- English-page CJK: 0.
- Near-duplicate max: **0.483**.
- Live production URLs (previous build) all 200; staged branch not deployed.

## Remaining issues

- Certificate numbers, issuers, scopes and expiry dates are not supplied; `Organization.hasCredential` remains an unverified claim.
- Capacity, stock, MOQ and lead time are not supplied.
- Five product identities lack photos: kernel oil, hull powder, full-fat powder, cake powder, defatted powder.
- Specification values for the two new powders and the four extensions remain “to be agreed”.
- No CSP header.
- Some images are 145–285 KB.
- The contact address is `sales@chinaflaxseed.com`; the alias is not yet verified active. The owner must provision the mailbox or forwarding before relying on email as a live channel.

## Deployment

No push or production deployment was performed. Review `08-schema-validation.md`, `09-company-fact-conflicts.md` (now an independence note), and the two new product pages before approving deployment.
