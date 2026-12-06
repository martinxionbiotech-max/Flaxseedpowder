# DINWEYS company facts master

Status: **working source-of-truth, not a certificate file**. Last review: 2026-12-05.
This file separates what the owner supplied, what was observed in the repository/live sites, and what still needs independent verification. It does not authorize a public claim.

## 1. Entity and contact

| Fact | Value | Source | Status |
|---|---|---|---|
| Brand | DINWEYS | `src/data/site.ts`; owner documents | Owner-supplied |
| Legal entity | Zhangjiakou Dingwei Biotechnology Co., Ltd. | `src/data/site.ts`; footer; owner documents | Owner-supplied, not independently verified |
| Chinese legal name | 张家口鼎维生物科技有限公司 | footer / Chinese pages | Owner-supplied |
| Unified Social Credit Code | 91130702MADY9DX57U | `src/data/site.ts`; footer | Owner-supplied; can be checked in GSXT but not verified in this audit |
| Customs registration | 1307961A3J | `src/data/site.ts`; footer | Owner-supplied; scope/status not supplied |
| Registered / operating address | 3# Building, North Silicon Valley, Qiaodong District, Zhangjiakou City, Hebei, China | `src/data/site.ts`; footer | Owner-supplied, not site-visited |
| Chinese address | 河北省张家口市桥东区北方硅谷 3 号楼 | `src/data/site.ts` | Owner-supplied |
| Contact email | martin@dinweys.com | `src/data/site.ts`; Contact page | Owner-supplied; mailbox control not tested |
| Contact phone | +86 13323237275 | `src/data/site.ts`; Contact page | Owner-supplied; not independently tested |
| Existing public sites | dinweys.com; flaxseedspro.com; data.flaxseedspro.com | `SITE.sameAs` | Owner-linked; live HTTP checked only |

## 2. Facility and organisation

| Fact | Value | Source | Status |
|---|---:|---|---|
| Site area | 20,000 m² | `src/data/site.ts`; About/Factory copy | Owner-reported; no survey, lease or site visit |
| Production line area | 4,000 m² | `src/data/site.ts`; About/Factory copy | Owner-reported; no site visit |
| Employees | 308 | `src/data/site.ts`; About/Factory copy | Owner-reported; no payroll/HR evidence |
| R&D / laboratory | Department and laboratory exist; 15+ technical specialists including 3 PhD-level, per owner-provided company text | Factory / R&D pages; source documents | Owner-reported; names, qualifications and lab scope not supplied |
| Production capacity | **NOT SUPPLIED** | — | NEEDS_VERIFICATION; do not publish a number |
| Actual in-house manufacturing by SKU | **NOT SUPPLIED** | — | NEEDS_VERIFICATION; do not turn the product list into an in-house capability claim |
| Contract manufacturing / sourcing / trading split | **NOT SUPPLIED** | — | NEEDS_VERIFICATION |

## 3. Certifications and licences

| Claim on site | What is stated | What is missing | Status |
|---|---|---|---|
| ISO management system certification | “ISO management system certification” | Standard/edition, certificate number, certification body, site, scope, issue/expiry | NEEDS_VERIFICATION |
| National food production licence | “National food production licence” / SC | Licence number, licensee, address, food categories, issuer, expiry | NEEDS_VERIFICATION |
| Feed production licence | “Feed production licence” | Licence number, licensee, address, product categories, issuer, expiry | NEEDS_VERIFICATION |
| China Customs registration | Number 1307961A3J | Registered entity, customs office, scope, current status | PARTIAL — number only |
| Organic / non-GMO / halal / kosher / FDA approval | Not claimed; site says no such universal status | — | Correctly not claimed |
| Laboratory accreditation (ISO/IEC 17025) | Not claimed | — | Correctly not claimed |

Rules:

- A certificate for one site, product or activity does not cover the whole range.
- A food licence does not automatically cover feed, and a feed licence does not automatically cover food.
- Do not publish a certificate number until the owner supplies the certificate and approves publication.
- Do not describe a customer’s certificate, a supplier’s certificate or an ISO claim as a product approval.

## 4. Cross-site conflicts / wording to resolve

| Observation | Evidence | Treatment |
|---|---|---|
| `dinweys.com/about-us/` describes the company as a China/New Zealand/Taiwan joint venture whose “core expertise” is deep-processed potato products, while `chinaflaxseed.com` presents a flaxseed-focused manufacturer. | Live `dinweys.com/about-us/` and `src/data/site.ts`/About copy | Not necessarily a contradiction (portfolio vs brand focus), but the relationship and priority must be confirmed by the owner before “core business” wording is treated as verified. |
| `dinweys.com` / `flaxseedspro.com` use a 4,000 m² figure; `chinaflaxseed.com` uses 20,000 m² site area and 4,000 m² production line. | Existing sites vs `site.ts` | The fields can coexist if one is site area and one is production area. Keep both labels; do not replace 20,000 with 4,000 or vice versa. Confirm both with the owner. |
| “Dinweys Biotech Co., Ltd.” appears on the existing site; the legal entity used here is “Zhangjiakou Dingwei Biotechnology Co., Ltd.” | Live pages / `site.ts` | Treat the full Chinese legal name as the contracting entity; confirm the English trading name and invoice entity. |
| `martin@dinweys.com` contains a personal first name; the site otherwise uses a company identity. | `site.ts` | Owner-supplied. Do not invent a `hello@` alias; if a company alias is required, create and test it before replacing. |
| Product list includes 13 identities, while “nine core products” appears in some copy. | `products.ts`; `ProductGrid`; HACCP | “Nine core + four chain extensions” is accurate. Do not shorten it to “nine products” when the page also shows 13 identities. |

## 5. What the public site may state now

- The legal name, USCC, customs registration and address as **owner-supplied company information**, with a verification route.
- “Owner reports” / “company states” for ISO, food and feed licences, until documents are supplied.
- Product identity definitions, process logic and specification review values that are visibly labelled as review data.
- That no certificate number, COA, customer case, capacity, MOQ, lead time or price is published as verified unless it appears in the owner document pack.

## 6. Owner inputs still needed

1. ISO certificate: standard/edition, number, body, site, scope, dates.
2. Food production licence: number, categories, address, issuer, dates.
3. Feed production licence: number, categories, address, issuer, dates.
4. Customs registration scope/status (number is already public).
5. Written confirmation of the legal entity used for contracts and invoices.
6. Confirmation of which of the 13 identities are manufactured in-house, contract-manufactured, sourced or traded.
7. Real capacity only if the owner wants it published; otherwise keep it out.
8. Three missing product photos: kernel oil, hull powder, full-fat powder.

## 7. Verification method

- Registry: National Enterprise Credit Information Publicity System (GSXT) — `https://www.gsxt.gov.cn/`.
- Standards: SAMR/openstd and NHC links in `src/data/standards.ts`; do not infer a certificate from a standard.
- Existing public sites: `https://dinweys.com/`, `https://flaxseedspro.com/`; these are owner-linked, not independent certification.
- No bank account, personal ID or unredacted personal data belongs in this file or on the public site.
