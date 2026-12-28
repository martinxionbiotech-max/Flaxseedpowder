# SEO / AIO technical audit — chinaflaxseed.com (2026-12-28)

- Object: `main` `dbd6aca`, local build 186 pages (185 indexable + 404), sitemap 185 URLs
- Live check: live CSS hash `_astro/_page_.BWgedYH0.css` matches local build
- Tools: `site-audit.py dist`, `npm run verify` (products / hreflang / schema, all 0 errors)

## Result

| Area | Result |
|---|---|
| Indexability | 185 indexable, 0 noindex, 0 canonical issues, 0 orphan, 0 broken internal links |
| Click depth | 1: 38 · 2: 91 · 3: 55 (no page deeper than 3) |
| Titles | 0 >60 chars · 0 duplicates · median 25 · 97 pages <30 chars (mostly zh) |
| Descriptions | EN 140–155 all · 0 duplicates · ZH 42–98 chars, median 55.5 (`site-audit` 92 out-of-range = all ZH, Latin 140–155 rule does not apply) |
| Schema | pages without JSON-LD 0 · Organization 185 · WebSite 185 · BreadcrumbList 182 · FAQPage 94 · Product 30 / offers 30 · PropertyValue 1083 · EducationalOccupationalCredential 740 · Question/Answer 240 |
| hreflang | 92 EN↔ZH pairs, 0 errors |
| AIO | llms.txt 185/185 sitemap URLs · 185 markdown sidecars · 185 `<link rel="alternate" type="text/markdown">` |
| Content depth | EN words median 1,320 (min 516) · ZH chars median 1,894 (min 786) |
| Near-duplicate | EN 214 pairs >0.12, top 0.644 · ZH 255 pairs, top 0.702 — mostly `/specifications/` |

## Findings (priority order)

1. ~~**P0 — Accept negotiation is not live.**~~ **Fixed 2026-12-28** (`718dec7`: `worker.mjs` + `wrangler.jsonc`, name `flaxseedpowder`, `run_worker_first: true`); live now returns `text/markdown; charset=utf-8`, `Vary: Accept`, `Link: rel=canonical`, static assets and 404 unaffected.

   Original finding: `functions/_middleware.js` exists (added `c23652f`, 10 Dec) and the sidecars are live (`/index.md` → 200 text/markdown), but `curl -H 'Accept: text/markdown' /` returns `text/html` and no `Vary: Accept`. Same signature as zjkcar: no `wrangler.jsonc`, so the project is likely Workers Static Assets where `functions/` is not executed. Fix: add `wrangler.jsonc` (`main` + `assets.binding: ASSETS` + `assets.run_worker_first: true` + `not_found_handling: "404-page"`) and a `worker.mjs` doing the same lookup, or confirm the project is Pages with Functions enabled.
2. **P1 — `/specifications/` cluster is near-duplicated.** 15 identities × 5-gram: EN 214 pairs >0.12 (top 0.644 flaxseed-kernel-oil ↔ flaxseed-oil; 0.644 brown-flaxseed ↔ golden-flaxseed; 0.639 hull-powder ↔ full-fat-powder; 0.63 120-mesh ↔ 40-mesh), ZH 255 pairs (top 0.702 brown ↔ golden; 0.70 kernel-oil ↔ oil). The 40/80/120-mesh and brown/golden pages share most of their template text — differentiation needs per-identity numbers (fat, protein, mucilage, mesh, use case) and per-page sections.
3. **P2 — ZH descriptions are short.** Median 55.5 CJK chars (min 42, max 98). Under the Latin 140–155 rule this shows as 92 "out of range", but by CJK standard they are just on the short side; consider 60–80.
4. **P3 — 97 titles <30 characters**, mostly ZH and hub pages. Not a defect by the 60-char gate, but title keywords could be strengthened.
5. **P3 — 3 pages without BreadcrumbList**: `/`, `/en/`, `/zh/` (language roots) — acceptable by design; BreadcrumbList 182 = 185 − 3.

## Open items from earlier audits
- Only the 3 language-root pages lack BreadcrumbList; no other schema gaps detected.
- `verify:products`, `verify:hreflang`, `verify:schema` all 0 errors.
