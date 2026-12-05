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
