// Single source of truth for brand, navigation and publication state.
// Production domain confirmed by the owner. Override with PUBLIC_SITE_URL for staging.
const siteUrl = (import.meta.env.PUBLIC_SITE_URL || 'https://chinaflaxseed.com').replace(/\/$/, '');
// Review mode is opt-in; production is indexable by default after domain confirmation.
const reviewMode = import.meta.env.PUBLIC_REVIEW === 'true';

export const SITE = {
  brand: 'DINWEYS',
  brandZh: 'DINWEYS',
  category: 'CHINA FLAXSEED INGREDIENTS',
  categoryZh: '中国亚麻籽原料',
  tagline: 'Specialized in Flaxseed. Focused on Pet Food Ingredients.',
  taglineZh: '专注亚麻籽，聚焦宠物食品配料。',
  url: siteUrl,
  reviewMode,
  indexable: Boolean(siteUrl) && !reviewMode,
  legalName: 'Zhangjiakou Dingwei Biotechnology Co., Ltd.',
  legalNameZh: '张家口鼎维生物科技有限公司',
  contactEmail: import.meta.env.PUBLIC_CONTACT_EMAIL || 'martin@dinweys.com',
  contactPhone: import.meta.env.PUBLIC_CONTACT_PHONE || '+86 13323237275',
  address: '3# Building, North Silicon Valley, Qiaodong District, Zhangjiakou City, Hebei, China',
  addressZh: '河北省张家口市桥东区北方硅谷 3 号楼',
  siteArea: '20,000 m²',
  productionArea: '4,000 m²',
  employees: 308,
  uscc: '91130702MADY9DX57U',
  customs: '1307961A3J',
  sameAs: ['https://dinweys.com/', 'https://flaxseedspro.com/', 'https://data.flaxseedspro.com/'],
  description:
    'DINWEYS is the flaxseed ingredient brand of Zhangjiakou Dingwei Biotechnology Co., Ltd., a 20,000 m² manufacturer in Zhangjiakou, Hebei, with 308 employees, R&D and a laboratory.',
};

export const NAV = {
  en: [
    { label: 'Products', href: '/en/products/' },
    { label: 'Product Chain', href: '/en/product-chain/' },
    { label: 'Applications', href: '/en/applications/' },
    { label: 'Manufacturing & Quality', href: '/en/manufacturing-quality/' },
    { label: 'Export Supply', href: '/en/export-supply/' },
    { label: 'About', href: '/en/about/' },
    { label: 'Resources', href: '/en/resources/' },
    { label: 'Contact', href: '/en/contact/' },
  ],
  zh: [
    { label: '产品中心', href: '/zh/products/' },
    { label: '全产业链', href: '/zh/product-chain/' },
    { label: '应用领域', href: '/zh/applications/' },
    { label: '生产与质量', href: '/zh/manufacturing-quality/' },
    { label: '出口供应', href: '/zh/export-supply/' },
    { label: '关于我们', href: '/zh/about/' },
    { label: '行业知识', href: '/zh/resources/' },
    { label: '联系询盘', href: '/zh/contact/' },
  ],
} as const;

export const REVIEW_NOTICE = {
  en: 'Review build — factory and certification details are supplied by the owner; certificate scopes and product specifications remain under final review. No specification, certificate or price on this site is a quotation.',
  zh: '审核版 — 工厂与认证资料由业主提供；证书范围和产品规格仍在最终核对中。本站展示的规格、证书或价格均不构成报价。',
} as const;

export const CONTACT_COPY = {
  en: {
    title: 'Contact DINWEYS',
    pending:
      'Use martin@dinweys.com or +86 13323237275 for commercial and document enquiries. The site does not use a form.',
  },
  zh: {
    title: '联系 DINWEYS',
    pending:
      '商务与文件咨询请使用 martin@dinweys.com 或 +86 13323237275。本站不使用表单。',
  },
} as const;
