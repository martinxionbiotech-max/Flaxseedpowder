# chinaflaxseed.com — full-site audit

**Date:** 2026-12-06  
**Branch:** `main` (deployed 2026-12-06)  
**Build:** 185 content pages + 404; 92 EN / 92 ZH / 1 root.

## Read in this order

1. `01-executive-summary.md` — scope, P0/P1/P2 and fixed/open issues.
2. `02-full-site-url-inventory.csv` — 185 rows with URL, language, type, title, description, H1, H2 count, canonical, hreflang, schema, words, incoming/outgoing links, indexability and action.
3. `03-technical-seo-audit.md` — status, metadata, hreflang, internal links, schema, images, responsive and security.
4. `04-product-identity-audit.md` — 15 public identities, including two confirmed powder identities, supply/spec evidence.
5. `05-keyword-url-mapping.csv` — page-level inferred query/intent map; no volume claims.
6. `06-content-gap-analysis.md` — ten prompt clusters vs current coverage.
7. `07-internal-linking-plan.md` — link graph and contextual link rules.
8. `08-schema-validation.md` — parsed JSON-LD counts and remaining schema gaps.
9. `09-company-fact-conflicts.md` — owner-reported facts and cross-site conflicts.
10. `10-conversion-optimization.md` — no-form RFQ path, new product mailto, remaining conversion gaps.
11. `11-geo-aio-audit.md` — llms.txt, sidecars, markdown headers and negotiation gap.
12. `12-implementation-log.md` — exact changes and before/after.
13. `13-final-qa-report.md` — tests, remaining issues and deployment gate.
14. `14-deep-audit-2026-12-06.md` — retrospective deep audit against the master prompt: scores, P0/P1/P2, evidence and owner decisions.
15. `15-remediation-2026-12-06.md` — executed fixes: specification data, claims, vector images, product modules, HACCP scope, standards, language, links, security and AIO.
16. `16-internal-specifications-2026-12-06.md` — owner-authorized internal control specifications, 25 kg/OEM packaging, 500 kg MOQ and 24-month shelf life.
17. `17-content-config-deep-audit-2026-12-06.md` — historical pre-remediation audit: 84.2/100 conditional pass, 4 P0 review-label findings, 3 P1 consistency findings, 10 P2 evidence/config items.
18. `18-production-legal-remediation-2026-12-06.md` — current production remediation: review/test labels removed, commercial terms aligned, seven-page legal library per language, 185-page verification.
19. `19-p0-p1-p2-remediation-2026-12-06.md` — current P0/P1/P2 remediation: 40 mesh identity, product master data, specification basis/applicability, commercial root, indexing plan, 92-pair hreflang, evidence packs, mobile enquiry, article intent, sitemap lastmod, Cloudflare Web Analytics/RUM and schema validation.
20. `20-gsc-readiness-2026-12-06.md` — GSC technical readiness check: 185/185 live URLs, canonical/hreflang/sitemap, redirects and 404 behavior; ownership verification still required before sitemap submission.
21. `21-product-offers-2026-12-08.md` — current Product offer remediation: 30 AggregateOffer nodes with USD 2–20/kg, visible matching price note, schema.org validation and live checks.

Source masters: `content/company-facts-master.md`, `content/product-identity-master.md`.
The former draft identities are now public at `flaxseed-cake-powder` and `defatted-flaxseed-powder`; no draft files remain.

## Bottom line

The site is structurally strong and live. The current build includes:

- duplicate breadcrumbs removed;
- independent-site links removed; 30 Product AggregateOffer nodes now carry a visible USD 2–20/kg indicative range;
- product-specific direct RFQ links added;
- article dates corrected;
- stale README claims corrected;
- two powder product identities published in both languages;
- company facts and evidence gaps documented rather than invented.

It is **deployed**. The current production remediation (`18-production-legal-remediation-2026-12-06.md`) covers 185 pages: the 15 internal control specifications, seven legal/compliance pages per language, and removal of the review/test labels and commercial-term contradictions. Certificate numbers, lot COAs, real photos for five identities and plant-specific HACCP validation remain owner evidence gaps.

The follow-up `19-p0-p1-p2-remediation-2026-12-06.md` closes the current P0/P1/P2 site-side items: 40/80/120 mesh identities are consistently full-fat whole-seed powders; the 11/3/1 product status is centralised in `src/data/productMaster.ts`; every specification row now carries an analytical basis and standard-applicability statement; the root domain is a 944-word commercial landing page; 92 bilingual pairs pass `npm run verify:hreflang`; schema passes `npm run verify:schema`; 32 articles per language carry a page-specific intent scope; sitemap URLs have a real content date; and privacy/cookies explain Cloudflare Web Analytics and RUM.
