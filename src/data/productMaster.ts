import { PRODUCTS, type ProductStatus } from './products';

// Single source of truth for the commercial status language used by the home
// page, the product centre and the product-chain map. The product records
// remain the source of the individual slugs; this file only defines what each
// status means and how many identities exist in each group.
export type PublishedStatus = Exclude<ProductStatus, 'pending'>;

export const PUBLISHED_STATUS_ORDER: PublishedStatus[] = ['core', 'extension', 'family'];

export const PRODUCT_STATUS_META: Record<
  PublishedStatus,
  {
    labelEn: string;
    labelZh: string;
    shortEn: string;
    shortZh: string;
    descriptionEn: string;
    descriptionZh: string;
  }
> = {
  core: {
    labelEn: 'Current core form',
    labelZh: '现有核心形态',
    shortEn: 'Core',
    shortZh: '核心',
    descriptionEn:
      'A current product page with an in-house DINWEYS internal control specification. The lot COA and contract control the actual shipment.',
    descriptionZh:
      '现有产品页，配有 DINWEYS 自产内控规格；实际发货以批次 COA 和合同为准。',
  },
  extension: {
    labelEn: 'Chain extension',
    labelZh: '产业链延伸',
    shortEn: 'Extension',
    shortZh: '延伸',
    descriptionEn:
      'A product page on a defined downstream chain, with an in-house DINWEYS internal control specification. It is a current page, not a pending or partner-supplied identity.',
    descriptionZh:
      '位于明确下游产业链上的产品页，配有 DINWEYS 自产内控规格；它是当前页面，不是待确认或外部代工身份。',
  },
  family: {
    labelEn: 'Family entry',
    labelZh: '家族入口',
    shortEn: 'Family',
    shortZh: '家族',
    descriptionEn:
      'An entry page for the 40 / 80 / 120 mesh full-fat powder variants. The selected mesh sheet, not the family page, controls release.',
    descriptionZh:
      '40 / 80 / 120 目全脂粉变体的入口页；实际放行由选定目数的规格书控制，而不是家族页本身。',
  },
};

export const PRODUCT_COUNTS = {
  total: PRODUCTS.length,
  core: PRODUCTS.filter((product) => product.status === 'core').length,
  extension: PRODUCTS.filter((product) => product.status === 'extension').length,
  family: PRODUCTS.filter((product) => product.status === 'family').length,
  inHouse: PRODUCTS.filter((product) => product.supplyStatus === 'in-house').length,
} as const;

export const PRODUCT_RANGE_SUMMARY = {
  en: `The current range contains ${PRODUCT_COUNTS.total} product identities: ${PRODUCT_COUNTS.core} current core forms, ${PRODUCT_COUNTS.extension} chain extensions and ${PRODUCT_COUNTS.family} full-fat powder family entry. All ${PRODUCT_COUNTS.inHouse} identities are presented as in-house production; supply, stock and lead time are still confirmed per order.`,
  zh: `当前产品范围为 ${PRODUCT_COUNTS.total} 个产品身份：${PRODUCT_COUNTS.core} 个现有核心形态、${PRODUCT_COUNTS.extension} 个产业链延伸身份和 ${PRODUCT_COUNTS.family} 个全脂粉家族入口。${PRODUCT_COUNTS.inHouse} 个身份均按自产展示；具体供应、库存和交期仍按订单确认。`,
} as const;

export const productStatusLabel = (status: ProductStatus, isZh: boolean): string => {
  if (status === 'pending') return isZh ? '资料待确认' : 'Data pending';
  const meta = PRODUCT_STATUS_META[status];
  return isZh ? meta.labelZh : meta.labelEn;
};

export const productStatusDescription = (status: ProductStatus, isZh: boolean): string => {
  if (status === 'pending') {
    return isZh
      ? '该身份的资料尚未完成，不应作为当前产品报价。'
      : 'This identity is not yet documented and should not be quoted as a current product.';
  }
  const meta = PRODUCT_STATUS_META[status];
  return isZh ? meta.descriptionZh : meta.descriptionEn;
};
