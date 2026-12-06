# 11 — GEO / AIO audit

## 1. Machine-readable surface

| Asset | Result |
|---|---|
| `llms.txt` | 350 absolute URLs: **175 HTML + 175 Markdown**; sitemap set difference **0** |
| Markdown sidecars | 175 (`/…/index.md` convention) |
| HTML `rel="alternate" type="text/markdown"` | 175 |
| `_headers` Markdown content type | present for `/index.md` and `/*/index.md`; live response is `text/markdown; charset=utf-8` |
| `llms-full.txt` | absent; not required by the prompt |
| XML sitemap | 175 URLs; robots.txt points to the sitemap index |
| JSON-LD | 175/175 pages; 0 parse errors |
| AI crawler rules | `robots.txt` allows all; no AI-specific block |
| Content negotiation | **not implemented**; the `.md` URL is served, but the site does not vary HTML vs Markdown on `Accept: text/markdown` |

## 2. What is strong

- Every sitemap URL appears in `llms.txt`; the set difference is empty, not merely a count match.
- Every HTML page has a same-path Markdown sidecar, and the Markdown URL is included in `llms.txt`.
- Product, specification, article, company and legal pages are all represented.
- Entity data is consistent across the visible footer and Organization schema (legal name, USCC, customs number, address, contact).
- Article pages have author/reviewer organization, dates, FAQPage and sources.
- The site is server-rendered static HTML, not a JS-only shell.

## 3. What is weak or unresolved

### P1 — owner-reported credentials in machine-readable descriptions

`llms.txt` and Organization schema describe ISO, food and feed credentials as if they were established. The visible pages say certificate numbers and scopes are not published. That is acceptable only if the owner confirms the categories; it should not imply a product-level approval. Add “owner-reported / scope on request” wording or certificate identifiers when evidence arrives.

### P2 — no Accept-header negotiation

The prompt asks to inspect `Accept: text/markdown`. The site serves Markdown only at the explicit `index.md` path. That is a valid, cacheable AIO pattern, but it is **not** HTTP content negotiation. State that distinction; do not claim “Markdown negotiation” as complete.

### P2 — AI crawler policy is implicit

`robots.txt` allows all crawlers. There is no separate policy for AI training versus search indexing. That is a business decision, not a technical defect; do not add a block without owner direction.

### P2 — `llms.txt` descriptions include HTML entities

Some titles/descriptions contain `&amp;` and `&#38;` in the generated file (for example the About line). Agents can decode them, but clean text is preferable. This is a generator-level polish, not a content defect.

### P3 — no `llms-full.txt`

Not necessary for 175 pages; the sidecars and `llms.txt` are sufficient. Adding a large full dump would duplicate the site without a clear consumer.

## 4. Recommended changes

1. Qualify credential wording in `llms.txt` and schema with the same “owner-reported / scope on request” language used on the site.
2. Decode HTML entities in generated `llms.txt` descriptions.
3. Keep the explicit `index.md` pattern; if true `Accept` negotiation is required, implement it at the edge and test `curl -H 'Accept: text/markdown'`, not just the `.md` URL.
4. Leave the AI crawler policy open unless the owner makes an explicit access decision.

## 5. Verification

```bash
python3 - <<'PY'
from pathlib import Path
import re
sitemap=set(re.findall(r'<loc>(.*?)</loc>',Path('dist/sitemap-0.xml').read_text()))
llms=set(re.findall(r'https://chinaflaxseed\.com[^\s)]*',Path('dist/llms.txt').read_text()))
print(len(sitemap), len(llms), len(sitemap-llms))
PY
curl -sI https://chinaflaxseed.com/en/index.md | grep -i content-type
```

Current result: `175 350 0`; Markdown content type is live.
