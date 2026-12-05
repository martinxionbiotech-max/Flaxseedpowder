export type Lang = 'en' | 'zh';

export type Table = {
  head: string[];
  rows: string[][];
};

export type Section = {
  heading: string;
  body: string[];
  bullets?: string[];
  table?: Table;
  links?: { label: string; href: string }[];
};

export type FAQ = { q: string; a: string };

export type ArticleSource = { label: string; href: string };

export type PageContent = {
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  sections: Section[];
  faqs?: FAQ[];
  cta?: { heading: string; body: string; label: string; href: string };
  pageType?: 'standard' | 'legal';
  lastUpdated?: string;
};

export type ProductContent = {
  slug: string;
  name: string;
  nameZh: string;
  form: string;
  process: string;
  summary: string;
  summaryZh: string;
  applications: string[];
  applicationsZh: string[];
  image?: ProductImage;
  gallery?: ProductImage[];
  status: 'core' | 'pending';
  sections: Section[];
  faqs?: FAQ[];
};

export type ProductImage = {
  src: string;
  alt: string;
  altZh: string;
  width: number;
  height: number;
  caption: string;
  captionZh: string;
};

export type ArticleContent = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  sections: Section[];
  faqs?: FAQ[];
  related: string[];
  pillar?: string;
  order?: number;
  sources?: ArticleSource[];
  relatedProducts?: string[];
};
