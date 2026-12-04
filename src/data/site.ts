// Single source of truth for brand, navigation and publication state.
// The production domain is intentionally empty until the owner confirms it.
const siteUrl = (import.meta.env.PUBLIC_SITE_URL || '').replace(/\/$/, '');
const reviewMode = import.meta.env.PUBLIC_REVIEW !== 'false';

export const SITE = {
  brand: 'DINWEYS',
  brandZh: 'DINWEYS',
  url: siteUrl,
  reviewMode,
  indexable: Boolean(siteUrl) && !reviewMode,
  contactEmail: import.meta.env.PUBLIC_CONTACT_EMAIL || '',
  contactPhone: import.meta.env.PUBLIC_CONTACT_PHONE || '',
  description:
    'DINWEYS is a flaxseed ingredient brand focused on the technical and sourcing questions that matter to pet food manufacturers.',
};

export const NAV = {
  en: [
    { label: 'Products', href: '/en/products/' },
    { label: 'Applications', href: '/en/applications/' },
    { label: 'Manufacturing & Quality', href: '/en/manufacturing-quality/' },
    { label: 'Export Supply', href: '/en/export-supply/' },
    { label: 'About', href: '/en/about/' },
    { label: 'Resources', href: '/en/resources/' },
    { label: 'Contact', href: '/en/contact/' },
  ],
  zh: [
    { label: '产品中心', href: '/zh/products/' },
    { label: '应用领域', href: '/zh/applications/' },
    { label: '生产与质量', href: '/zh/manufacturing-quality/' },
    { label: '出口供应', href: '/zh/export-supply/' },
    { label: '关于我们', href: '/zh/about/' },
    { label: '行业知识', href: '/zh/resources/' },
    { label: '联系询盘', href: '/zh/contact/' },
  ],
} as const;

export const REVIEW_NOTICE = {
  en: 'Review build — company, product, packaging and regulatory details are pending verification. No specification, certificate or price on this site is a quotation.',
  zh: '审核版 — 公司、产品、包装与法规资料仍在核实中。本站展示的规格、证书或价格均不构成报价。',
} as const;

export const CONTACT_COPY = {
  en: {
    title: 'Contact DINWEYS',
    pending:
      'The receiving inbox and business phone are being verified. Until they are published, please use the product and documentation checklists on this page to prepare an enquiry.',
  },
  zh: {
    title: '联系 DINWEYS',
    pending:
      '收件邮箱与商务电话仍在核实中。在正式联系方式公布前，请先按本页的产品与资料清单整理询盘内容。',
  },
} as const;
