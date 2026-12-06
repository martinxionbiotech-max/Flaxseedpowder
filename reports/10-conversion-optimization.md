# 10 — Conversion optimization

## 1. Current path

The site deliberately uses **no form** (owner decision recorded in `docs/EXECUTION_PLAN.md`). The commercial path is:

```
search / direct
→ product or technical page
→ identity + specification + buyer questions
→ product-specific email / phone
→ direct conversation
```

This is appropriate for a B2B ingredient supplier with a quotation-based product and an owner who does not want a form endpoint. The audit does not add a form, Turnstile, D1 database or mail API.

## 2. Changes made

### Product-specific RFQ

Product pages now generate a prefilled `mailto:` with:

- product name;
- product slug;
- specification URL;
- fields for quantity, packaging, destination, application and documents needed.

This makes the enquiry routable without asking the buyer to retype the product identity. It remains a direct email link; no data is collected by the site.

### Product page CTA order

The primary CTA is now **Request a quote or specification**, followed by the contact page and the range/chain links. This is more specific than “Ask about this product”.

### Contact page

The contact page already explains what to include: product form, application, quantity/packaging, destination, documents. It now has a direct email/phone path and no form.

## 3. What is intentionally absent

| Item | Why |
|---|---|
| RFQ form | Owner explicitly decided not to use forms; no endpoint. |
| WhatsApp link | No verified WhatsApp account; phone may be used as a phone link only. |
| WeChat ID / QR | No verified public WeChat identity supplied. |
| “Request a sample” workflow | Sample policy and terms are not confirmed; the email asks for a sample, but no automatic promise. |
| Price calculator | No supportable per-SKU price or unit. |
| Live chat | No staffing/identity confirmation. |
| Customer logos/testimonials | No permission/verified cases; none are used. |

## 4. Remaining conversion gaps

1. **Contact page hero CTA** now opens the direct email instead of linking to itself; the bottom CTA uses the same target. This was fixed in the staged branch.
2. **Product page sample request** is embedded in the RFQ body, not a separate promise. That is correct until sample terms exist.
3. **Specification request** uses the same email; a separate “specification only” subject could help triage, but would add little without a real document pack.
4. **Packaging/MOQ/lead time** are not shown because no verified data exists. A buyer who needs those will email; the page should not invent them.

## 5. Measurement proposal (not implemented)

If analytics are later approved:

- event: `product_rfq_click` with product slug;
- event: `email_click` on contact page;
- event: `specification_view` on specification pages;
- no form submission events because there is no form;
- do not send name, email, phone or message content to analytics.

No analytics script was added in this audit.

## 6. Recommendation

Keep the no-form path. Add the contact-page mailto fix and, when the owner supplies them, a verified packaging/MOQ table and a sample policy. Do not add generic “contact us” forms just to increase conversion counts; for this buyer, a routable email is more credible than a form that goes nowhere.
