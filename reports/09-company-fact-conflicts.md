# 09 — Company fact conflicts and verification status

**Source of truth:** `content/company-facts-master.md`. This report records conflicts; it does not choose a winner where the owner has not confirmed one.

## 1. Verified vs owner-reported

| Fact | Status | Evidence |
|---|---|---|
| Brand DINWEYS | Owner-supplied | `src/data/site.ts`; owner documents |
| Legal entity Zhangjiakou Dingwei Biotechnology Co., Ltd. | Owner-supplied; not independently verified | `site.ts`; footer |
| USCC 91130702MADY9DX57U | Owner-supplied; verifiable in GSXT but not verified in this audit | `site.ts`; footer |
| Customs registration 1307961A3J | Owner-supplied; scope/status not supplied | `site.ts`; footer |
| Address 3# Building, North Silicon Valley, Qiaodong District, Zhangjiakou | Owner-supplied; site not visited | `site.ts`; footer |
| Site area 20,000 m² | Owner-reported | `site.ts`; About/Factory |
| Production line 4,000 m² | Owner-reported | `site.ts`; About/Factory |
| Employees 308 | Owner-reported | `site.ts`; About/Factory |
| ISO management system certification | **NEEDS_VERIFICATION** | Claim only; no number, body, scope, dates |
| National food production licence | **NEEDS_VERIFICATION** | Claim only; no number, categories, dates |
| Feed production licence | **NEEDS_VERIFICATION** | Claim only; no number, categories, dates |
| Production capacity | **NOT SUPPLIED** | Do not publish |
| Per-SKU in-house manufacturing | **NOT SUPPLIED** | Do not infer from the product list |
| Contract manufacturing / sourcing / trading split | **NOT SUPPLIED** | Do not infer |
| Price range | Not supportable per SKU/unit | Product offers removed |

## 2. Cross-site conflicts

### 2.1 Company focus

- `dinweys.com/about-us/` describes a China/New Zealand/Taiwan joint venture whose “core expertise” is deep-processed potato products, while also listing flaxseed, quinoa and oat.
- `chinaflaxseed.com` presents DINWEYS as a flaxseed ingredient manufacturer focused on pet food and food-grade use.
- **Assessment:** not necessarily a contradiction; a company can have a potato core business and a flaxseed brand/site. But the relationship must be confirmed before “core business” is treated as a verified fact.

### 2.2 Area figures

- `dinweys.com/about-us/` and `flaxseedspro.com/about/` use a **4,000 m²** figure.
- `chinaflaxseed.com` uses **20,000 m²** site area and **4,000 m²** production line area.
- **Assessment:** the labels can coexist if one is total site area and one is production area. Keep both labels. Do not replace 20,000 with 4,000 or vice versa. Owner should confirm both.

### 2.3 Legal / trading name

- `dinweys.com` uses “Dinweys Biotech Co., Ltd.” in prose.
- `chinaflaxseed.com` uses “Zhangjiakou Dingwei Biotechnology Co., Ltd.” as the legal entity.
- **Assessment:** the full Chinese legal name is the safer contracting identity; confirm the English trading name and invoice entity.

### 2.4 Contact identity

- Public email `martin@dinweys.com` contains a personal first name.
- The site otherwise uses a company identity and does not publish personal names.
- **Assessment:** do not invent a `hello@` alias. If a company alias is required, create and test it before replacing the address.

### 2.5 Product count wording

- The site has 13 product identities: 9 core + 4 extensions.
- Some copy says “nine core product forms”; that is accurate when followed by “plus four extensions”, but can be misread as “nine products total”.
- **Assessment:** keep the explicit “nine core + four chain extensions” wording; do not shorten to “nine products” on a page that displays 13 cards.

## 3. Certificate evidence required

For each credential:

- exact standard/edition and certificate number;
- issuing body;
- certified legal entity and site;
- product/activity scope;
- issue and expiry dates;
- current surveillance status.

Without those, keep the public phrasing as **owner-reported** and do not add `hasCredential` identifiers that do not exist.

## 4. Conflicts that are not facts

- A test/specification value is not a COA result.
- A standard number is not a product approval.
- A certificate for one site or product is not a range-wide approval.
- A company website statement is not independent verification.
- A product name supplied by the owner is not proof of in-house manufacture.

## 5. Owner decisions needed

1. Confirm the legal entity and English trading name used on quotations and invoices.
2. Confirm 20,000 m² and 4,000 m² labels, or correct them.
3. Confirm the relationship between the potato business and the flaxseed brand.
4. Confirm which of the 13 identities are manufactured, contract-manufactured, sourced or traded.
5. Supply certificate evidence or approve “documents available on request” as the final public claim.
6. Confirm whether a company email alias is required and tested.
