# 07 — Internal linking plan

## 1. Current link graph

- Pages: 183; broken internal links 0; orphan pages 0; unreachable 0.
- BreadcrumbLists: 180; duplicate Home nodes 0.
- Product pages link to their specification, product chain, food application, related products, product reading articles and contact/RFQ.
- Resource articles link to their pillar, sibling chapters and related products.
- Specification pages link to product, standards, process, HACCP and factory.
- The root `/` language selector is an entry page and is not linked from either language home; this is by design, not an orphan defect.

## 2. Contextual incoming links

The lowest contextual incoming pages are specifications:

| Page | Incoming links | Assessment |
|---|---:|---|
| The four extension specification pages (kernel, kernel oil, hull powder, full-fat) | 3 | Thin but not orphaned; product page and specification index reach them |
| Core specification pages | 4 | Adequate |
| Product pages | 5+ | Adequate; product category, footer, articles, specification and chain paths |
| Resource articles | 4+ after the previous repair | Adequate |

The rule is **context over volume**. Do not add a footer link to every specification; that would inflate counts without helping a buyer.

## 3. Recommended links

1. **Specification index → product detail.** Confirm every specification card includes a visible “product page” link as well as the specification link. This is a useful second path for buyers who start from the technical file.
2. **Product page → specification → back to product.** Already present; keep the current-page product in the BreadcrumbList after the fix.
3. **Full-fat family → 40/80/120 mesh sheets.** Already present and essential: the family page must not become a fourth powder identity.
4. **Hulls/hull powder and kernel/kernel oil cross-links.** Already present in related products; keep the identity boundary wording.
5. **Article → specification.** Articles that discuss a specific product should link to that specification; do not link every article to every sheet.
6. **No new global footer link band.** The footer already carries company and legal verification. Add links in context, not in the footer.

## 4. Anchor text rules

- Use the delivered identity, not a generic “learn more”: `flaxseed hull powder specification`, `40 mesh flaxseed powder`, `flaxseed kernel oil`.
- Do not use the same anchor for two different identities.
- Do not link a page to itself; the layout deduplicates by href.
- Link to the two new powder product pages from the cake/full-fat context; they are now public.

## 5. Verification

```bash
python3 scripts/audit-inventory.py
python3 ~/.hermes/skills/devops/static-site-content-audit/scripts/site-audit.py dist
```

Acceptance:

- 0 broken links;
- 0 orphan/unreachable pages;
- every product page has a specification and at least one related article;
- every specification has a product path;
- no duplicate Home in BreadcrumbList;
- no sitewide footer link farm.
