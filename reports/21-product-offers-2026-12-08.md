# 21 — Product offers: USD 2–20/kg

**Date:** 2026-12-08  
**Commit:** `1105d6b`  
**Scope:** 30 Product schema nodes (15 identities × EN/ZH) and the visible product-page price note.

## 1. Search Console issue

Search Console reported:

> 应指定“offers”、“review”或“aggregateRating”  
> (Specify "offers", "review" or "aggregateRating")

The Product nodes carried `name`, `description`, `sku`, `image`, `brand`, `manufacturer`, `category`, `additionalProperty` and `audience`, but no `offers`, `review` or `aggregateRating`. The site has no verified reviews or ratings, so inventing them is not acceptable. The fix is a real, visible, owner-directed price range.

## 2. Price decision

The owner directed an indicative range of **USD 2–20 per kg**. This is:

- a public indicative range, not a per-SKU quotation;
- not a stock, lead-time, Incoterm or tax commitment;
- subject to product identity, specification, packaging, quantity and destination;
- explicitly labelled on the page as **not a binding offer**.

The same range is used in the visible product page and in the schema. No `availability`, `review`, `aggregateRating`, `priceValidUntil` or delivery claim was invented.

## 3. Schema implementation

`src/data/specifications.ts` exports:

```ts
export const PRICE_RANGE = {
  low: 2,
  high: 20,
  currency: 'USD',
  unit: 'kg',
} as const;
```

Each EN/ZH product page now emits:

```json
{
  "@type": "AggregateOffer",
  "url": "https://chinaflaxseed.com/en/products/flaxseed-cake/",
  "priceCurrency": "USD",
  "lowPrice": 2,
  "highPrice": 20,
  "offerCount": 1,
  "priceSpecification": {
    "@type": "UnitPriceSpecification",
    "price": 2,
    "priceCurrency": "USD",
    "minPrice": 2,
    "maxPrice": 20,
    "unitText": "kg",
    "referenceQuantity": {
      "@type": "QuantitativeValue",
      "value": 1,
      "unitCode": "KGM"
    }
  }
}
```

`priceSpecification.price` is the lower unit price required by Google's `UnitPriceSpecification` requirements; the upper bound is carried by `AggregateOffer.highPrice` and `priceSpecification.maxPrice`.

## 4. Visible price

`src/components/ProductView.astro` now shows below the product metadata:

- EN: `Indicative range: USD 2–20/kg`
- ZH: `参考价格区间：2–20 USD/kg`

The note states that the final quotation depends on identity, specification, packaging, quantity and destination, and that the range is not a binding offer. The visible range matches the schema range.

## 5. Verification

- `npm run build`: 185 content pages + 404; sitemap 185 URLs.
- `npm run verify`: `Product=30 offers=30`, `BreadcrumbList=182`, `Organization=185`, `WebSite=185`, `FAQPage=94`, `errors=0`.
- Local HTML: 30/30 Product pages carry the complete offer object.
- Live HTML after deploy: 15/15 EN and 15/15 ZH product pages carry the offer object and the visible range.
- schema.org validator on `/en/products/flaxseed-cake/`: **0 errors, 0 warnings, 4 items** (WebPage, BreadcrumbList, Product, FAQPage).
- 390 px browser check: price note visible, no horizontal overflow.

## 6. Remaining price work

The public range is a broad indicative band. A binding quotation still needs:

- the applicable price within the band for each SKU or quantity break;
- Incoterm / ex-works basis;
- validity period;
- tax treatment;
- whether the band applies to all 15 identities.

Do not add `availability` or delivery promises until the owner supplies a stock and lead-time policy.
