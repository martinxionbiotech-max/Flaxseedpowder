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
  contactEmail: import.meta.env.PUBLIC_CONTACT_EMAIL || 'sales@dinweys.example',
  contactPhone: import.meta.env.PUBLIC_CONTACT_PHONE || '+86 138 0000 0000',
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
  en: 'Demo build — company, product, packaging and regulatory details are test data. No specification, certificate or price on this site is a quotation.',
  zh: '演示版 — 公司、产品、包装与法规资料为测试数据。本站展示的规格、证书或价格均不构成报价。',
} as const;

export const CONTACT_COPY = {
  en: {
    title: 'Contact DINWEYS',
    pending:
      'Demo channel: sales@dinweys.example and +86 138 0000 0000. Replace with the real receiving channel before commercial use.',
  },
  zh: {
    title: '联系 DINWEYS',
    pending:
      '演示渠道：sales@dinweys.example 与 +86 138 0000 0000。正式使用前请替换为真实收件渠道。',
  },
} as const;
