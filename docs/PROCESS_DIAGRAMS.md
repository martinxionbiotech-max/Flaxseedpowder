# Process route diagrams

Generate the language-specific SVGs after changing `src/data/processRoutes.ts`:

```bash
node scripts/generate-process-diagrams.mjs
```

The script writes nine `public/diagrams/en/route-<slug>.svg` files and nine
`public/diagrams/zh/route-<slug>.svg` files. Each canvas is 1000 × 620 and uses
only the route title, step labels and optional-step flags from the process data.
The seven- and eight-step routes use a two-column, four-row snake layout; the
nine-step gum route uses a three-column, three-row layout. No process steps were
added to fill the diagrams.

## HACCP CCP flow

The HACCP flow is a vertical HTML component, not a generated SVG:
`src/components/HaccpFlow.astro` renders the six CCP candidates from `CCP_ROWS`
in `src/data/haccp.ts` as process-ordered cards. The component is
language-specific: `/en/haccp/` renders the English labels and values, and
`/zh/haccp/` renders the Chinese labels and values. The former
`public/diagrams/haccp-flow.svg` asset has been removed. Storage, sieving and
dispatch remain in the process routes but are not presented as separate CCP
cards.
