# 09 — Company facts and independence

**Source of truth:** `content/company-facts-master.md`. This report records what is owner-supplied, what is independently verified, and what remains open. It does not repeat cross-site conflicts because this site is independent of other domains.

## 1. Entity facts

| Fact | Status | Evidence |
|---|---|---|
| Brand DINWEYS | Owner-supplied | `src/data/site.ts`; footer |
| Legal entity Zhangjiakou Dingwei Biotechnology Co., Ltd. | Owner-supplied; not independently verified | `site.ts`; footer |
| USCC 91130702MADY9DX57U | Owner-supplied; verifiable in GSXT, not verified in this audit | `site.ts`; footer |
| Customs registration 1307961A3J | Owner-supplied; scope/status not supplied | `site.ts`; footer |
| Address 3# Building, North Silicon Valley, Qiaodong District, Zhangjiakou | Owner-supplied; site not visited | `site.ts`; footer |
| Site area 20,000 m² | Owner-reported | `site.ts`; About/Factory |
| Production line 4,000 m² | Owner-reported | `site.ts`; About/Factory |
| Employees 308 | Owner-reported | `site.ts`; About/Factory |
| All 15 product identities self-produced | **Owner-confirmed, 2026-12-06** | Owner instruction; `products.ts` `supplyStatus` |
| Production capacity / stock / yield | **NOT SUPPLIED** | Do not publish |
| ISO management system certification | **NEEDS_VERIFICATION** | Claim only; no number, body, scope, dates |
| National food production licence | **NEEDS_VERIFICATION** | Claim only; no number, categories, dates |
| Feed production licence | **NEEDS_VERIFICATION** | Claim only; no number, categories, dates |

## 2. Independence

- `SITE.sameAs` is empty; BaseLayout does not emit `sameAs`.
- About/company schema no longer carries `url: dinweys.com` or external `sameAs`.
- Product `manufacturer.url` points to `chinaflaxseed.com`.
- Reference blocks no longer link to other company sites.
- No other website is used as a verification source or authority for this site.
- The public contact address is `sales@chinaflaxseed.com`, on the independent domain. Its MX/forwarding state has not been verified; the owner must provision the mailbox before relying on email. Do not invent a different alias.

## 3. Certificate evidence required

For each credential:

- exact standard/edition and certificate number;
- issuing body;
- certified legal entity and site;
- product/activity scope;
- issue and expiry dates;
- current surveillance status.

Without those, keep the public phrasing as **owner-reported** and do not add `hasCredential` identifiers that do not exist.

## 4. Facts that must not be conflated

- A specification value is not a COA result.
- A standard number is not a product approval.
- A certificate for one site or product is not a range-wide approval.
- A company website statement is not independent verification.
- “Self-produced” confirms the manufacturing relationship; it does not confirm capacity, stock or a released lot.
- A schema-only price range is not a quotation or a per-SKU price.

## 5. Owner decisions still needed

1. Confirm the legal entity and English trading name used on quotations and invoices.
2. Supply certificate evidence or approve “documents available on request” as the final public claim.
3. Supply capacity only if it should be public; otherwise keep it out.
4. Supply release values for the four extension specifications and the two new powder specifications.
5. Provision and test `sales@chinaflaxseed.com` (or provide an alternate address on the independent domain).
