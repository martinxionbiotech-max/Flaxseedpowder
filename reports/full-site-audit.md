# chinaflaxseed.com — full-site audit

**Date:** 2026-12-05  
**Branch:** `audit/master-2026-12` (staged; not deployed)  
**Build:** 175 content pages + 404; 87 EN / 87 ZH / 1 root.

## Read in this order

1. `01-executive-summary.md` — scope, P0/P1/P2 and fixed/open issues.
2. `02-full-site-url-inventory.csv` — 175 rows with URL, language, type, title, description, H1, H2 count, canonical, hreflang, schema, words, incoming/outgoing links, indexability and action.
3. `03-technical-seo-audit.md` — status, metadata, hreflang, internal links, schema, images, responsive and security.
4. `04-product-identity-audit.md` — 13 public identities, 2 missing identities, supply/spec evidence.
5. `05-keyword-url-mapping.csv` — page-level inferred query/intent map; no volume claims.
6. `06-content-gap-analysis.md` — ten prompt clusters vs current coverage.
7. `07-internal-linking-plan.md` — link graph and contextual link rules.
8. `08-schema-validation.md` — parsed JSON-LD counts and remaining schema gaps.
9. `09-company-fact-conflicts.md` — owner-reported facts and cross-site conflicts.
10. `10-conversion-optimization.md` — no-form RFQ path, new product mailto, remaining conversion gaps.
11. `11-geo-aio-audit.md` — llms.txt, sidecars, markdown headers and negotiation gap.
12. `12-implementation-log.md` — exact changes and before/after.
13. `13-final-qa-report.md` — tests, remaining issues and deployment gate.

Source masters: `content/company-facts-master.md`, `content/product-identity-master.md`.
Drafts: `content/product-drafts/flaxseed-cake-meal.*`, `content/product-drafts/defatted-flaxseed-meal.*`.

## Bottom line

The site is structurally strong and buildable. The master prompt’s most important corrections are in the staged branch:

- duplicate breadcrumbs removed;
- unsupported site-wide Product offers removed;
- product-specific direct RFQ links added;
- article dates corrected;
- stale README claims corrected;
- missing product identities drafted without publishing unsupported pages;
- company facts and supply status documented as evidence gaps rather than invented.

It is **not deployed**. Production deployment requires explicit approval; the live site remains the previous build.
