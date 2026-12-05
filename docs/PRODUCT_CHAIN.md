# Product chain overview

`/en/product-chain/` and `/zh/product-chain/` use a language-specific SVG overview above the detailed HTML chain map:

- `public/diagrams/en/product-chain-overview.svg`
- `public/diagrams/zh/product-chain-overview.svg`

The SVG is a visual overview of material flow across the three owner-supplied routes. The HTML chain cards in `src/components/ProductChain.astro` remain the detailed state map for product identity, release status and starting-fraction boundaries. Solid SVG outlines and arrows indicate current product identities; dashed outlines and arrows indicate chain extensions or identities whose specification is still to be agreed. The full-fat powder family is an entry point for the 40, 80 and 120 mesh variants, not a fourth powder.

Keep the two SVGs in sync with each other and with the detailed HTML cards when the chain copy or product status changes. Do not use the overview to introduce a product identity or release claim that is not already stated in the chain map.
