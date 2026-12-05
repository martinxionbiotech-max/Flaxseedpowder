export type Reference = { label: string; href: string };

export const REFERENCES: Record<string, Record<string, Reference[]>> = {
  en: {
    home: [
      { label: 'FDA — Animal food and pet food', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds' },
      { label: 'AAFCO — Ingredient definitions', href: 'https://www.aafco.org/' },
      { label: 'FEDIAF — Nutritional guidelines', href: 'https://europeanpetfood.org/self-regulation/nutritional-guidelines/' },
    ],
    products: [
      { label: 'AAFCO — Ingredient definitions', href: 'https://www.aafco.org/' },
      { label: 'FDA — Animal food and pet food', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds' },
    ],
    applications: [
      { label: 'AAFCO — Ingredient definitions', href: 'https://www.aafco.org/' },
      { label: 'FEDIAF — Nutritional guidelines', href: 'https://europeanpetfood.org/self-regulation/nutritional-guidelines/' },
      { label: 'FDA — Pet food labeling and claims', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds/animal-food-labeling-and-pet-food-claims' },
    ],
    'manufacturing-quality': [
      { label: 'FDA — Animal food and pet food', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds' },
      { label: 'AAFCO — Ingredient definitions', href: 'https://www.aafco.org/' },
      { label: 'FEDIAF — Nutritional guidelines', href: 'https://europeanpetfood.org/self-regulation/nutritional-guidelines/' },
    ],
    'export-supply': [
      { label: 'MOFCOM — Ministry of Commerce', href: 'https://www.mofcom.gov.cn/' },
      { label: 'GACC — General Administration of Customs', href: 'http://www.customs.gov.cn/' },
      { label: 'CFIA — Canadian feed ingredients', href: 'https://inspection.canada.ca/en/animal-health/livestock-feeds/documents-incorporated-reference/canadian-feed-ingredients-table' },
    ],
    resources: [
      { label: 'FDA — Animal food and pet food', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds' },
      { label: 'AAFCO — Ingredient definitions', href: 'https://www.aafco.org/' },
      { label: 'FEDIAF — Nutritional guidelines', href: 'https://europeanpetfood.org/self-regulation/nutritional-guidelines/' },
    ],
    'quality-assurance': [
      { label: 'FDA — Animal food and pet food', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds' },
      { label: 'AAFCO — Ingredient definitions', href: 'https://www.aafco.org/' },
    ],
    'packaging-logistics': [
      { label: 'FDA — Animal food and pet food', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds' },
      { label: 'CFIA — Canadian feed ingredients', href: 'https://inspection.canada.ca/en/animal-health/livestock-feeds/documents-incorporated-reference/canadian-feed-ingredients-table' },
    ],
    'technical-data': [
      { label: 'AAFCO — Ingredient definitions', href: 'https://www.aafco.org/' },
      { label: 'FDA — Animal food and pet food', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds' },
    ],
    'food-applications': [
      { label: 'FDA — Food', href: 'https://www.fda.gov/food' },
      { label: 'European Commission — Food safety', href: 'https://food.ec.europa.eu/food-safety_en' },
    ],
    standards: [
      { label: 'GB/T 15681-2022 — Flaxseed', href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=92988A8B8B108232B0F8FD1D908B31E4' },
      { label: 'GB/T 8235-2019 — Flaxseed oil', href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=11AF26617BCDD0A38FD2C8C902F86A56' },
      { label: 'LS/T 3317-2019 — Flaxseed cake and meal', href: 'https://www.lswz.gov.cn/html/ywpd/bzzl/2024-01/26/275402/files/99f07d773fd7401daab891f0de437ead.pdf' },
      { label: 'GB 1886.175-2016 — Flaxseed gum', href: 'https://www.nhc.gov.cn/sps/c100088/201609/3e5986f39db14d43b476973dd28cbe72.shtml' },
      { label: 'NHC 2017 letter — edible flaxseed', href: 'https://www.nhc.gov.cn/sps/c100088/201712/c3ed1ffd4b8f4ae5a72e450487e41f58.shtml' },
      { label: 'MOA — Feed ingredient catalogue', href: 'https://www.moa.gov.cn/ztzl/sqxzjcgs/xzjcbz/202506/t20250630_6475262.htm' },
    ],
    about: [
      { label: 'National Enterprise Credit Information Publicity System (China)', href: 'https://www.gsxt.gov.cn/' },
      { label: 'Qichacha — company verification', href: 'https://www.qcc.com/' },
      { label: 'DINWEYS — existing company site', href: 'https://dinweys.com/about-us/' },
      { label: 'Flaxseedspro — existing flaxseed site', href: 'https://flaxseedspro.com/about/' },
    ],
    factory: [
      { label: 'DINWEYS — existing company site', href: 'https://dinweys.com/about-us/' },
      { label: 'Flaxseedspro — existing flaxseed site', href: 'https://flaxseedspro.com/about/' },
      { label: 'National Enterprise Credit Information Publicity System (China)', href: 'https://www.gsxt.gov.cn/' },
    ],
    certifications: [
      { label: 'National Enterprise Credit Information Publicity System (China)', href: 'https://www.gsxt.gov.cn/' },
      { label: 'Qichacha — company verification', href: 'https://www.qcc.com/' },
      { label: 'RegisterChina.com', href: 'https://www.registerchina.com/' },
      { label: 'China Customs', href: 'http://www.customs.gov.cn/' },
    ],
    'rnd-lab': [
      { label: 'DINWEYS — existing company site', href: 'https://dinweys.com/about-us/' },
      { label: 'Flaxseedspro — existing flaxseed site', href: 'https://flaxseedspro.com/about/' },
      { label: 'GB/T 27341-2009 — HACCP', href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=FAC276BE3CC48070156D8BA81E554D5D' },
    ],
    editorial: [
      { label: 'SAMR — national standards', href: 'https://openstd.samr.gov.cn/' },
      { label: 'NHC — GB 2762-2025 contaminant limits announcement', href: 'https://www.nhc.gov.cn/sps/c100088/202509/5dc5e1e2b26d4d27a7913b9e71bbe931.shtml' },
      { label: 'MOA — feed ingredient catalogue', href: 'https://www.moa.gov.cn/ztzl/sqxzjcgs/xzjcbz/202506/t20250630_6475262.htm' },
    ],
    methodology: [
      { label: 'SAMR — national standards', href: 'https://openstd.samr.gov.cn/' },
      { label: 'NHC — GB 2762-2025 contaminant limits announcement', href: 'https://www.nhc.gov.cn/sps/c100088/202509/5dc5e1e2b26d4d27a7913b9e71bbe931.shtml' },
      { label: 'GB/T 15681-2022 — flaxseed', href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=92988A8B8B108232B0F8FD1D908B31E4' },
      { label: 'GB/T 8235-2019 — flaxseed oil', href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=11AF26617BCDD0A38FD2C8C902F86A56' },
    ],
    corrections: [
      { label: 'SAMR — national standards', href: 'https://openstd.samr.gov.cn/' },
      { label: 'NHC — GB 2762-2025 contaminant limits announcement', href: 'https://www.nhc.gov.cn/sps/c100088/202509/5dc5e1e2b26d4d27a7913b9e71bbe931.shtml' },
      { label: 'DINWEYS — existing company site', href: 'https://dinweys.com/about-us/' },
    ],
  },
  zh: {
    home: [
      { label: 'FDA — 动物食品与宠物食品', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds' },
      { label: 'AAFCO — 原料定义', href: 'https://www.aafco.org/' },
      { label: 'FEDIAF — 营养指南', href: 'https://europeanpetfood.org/self-regulation/nutritional-guidelines/' },
    ],
    products: [
      { label: 'AAFCO — 原料定义', href: 'https://www.aafco.org/' },
      { label: 'FDA — 动物食品与宠物食品', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds' },
    ],
    applications: [
      { label: 'AAFCO — 原料定义', href: 'https://www.aafco.org/' },
      { label: 'FEDIAF — 营养指南', href: 'https://europeanpetfood.org/self-regulation/nutritional-guidelines/' },
      { label: 'FDA — 宠物食品标签与声称', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds/animal-food-labeling-and-pet-food-claims' },
    ],
    'manufacturing-quality': [
      { label: 'FDA — 动物食品与宠物食品', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds' },
      { label: 'AAFCO — 原料定义', href: 'https://www.aafco.org/' },
      { label: 'FEDIAF — 营养指南', href: 'https://europeanpetfood.org/self-regulation/nutritional-guidelines/' },
    ],
    'export-supply': [
      { label: '商务部 — 中国官方贸易信息', href: 'https://www.mofcom.gov.cn/' },
      { label: '海关总署 — 中国海关', href: 'http://www.customs.gov.cn/' },
      { label: 'CFIA — 加拿大饲料原料', href: 'https://inspection.canada.ca/en/animal-health/livestock-feeds/documents-incorporated-reference/canadian-feed-ingredients-table' },
    ],
    resources: [
      { label: 'FDA — 动物食品与宠物食品', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds' },
      { label: 'AAFCO — 原料定义', href: 'https://www.aafco.org/' },
      { label: 'FEDIAF — 营养指南', href: 'https://europeanpetfood.org/self-regulation/nutritional-guidelines/' },
    ],
    'quality-assurance': [
      { label: 'FDA — 动物食品与宠物食品', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds' },
      { label: 'AAFCO — 原料定义', href: 'https://www.aafco.org/' },
    ],
    'packaging-logistics': [
      { label: 'FDA — 动物食品与宠物食品', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds' },
      { label: 'CFIA — 加拿大饲料原料', href: 'https://inspection.canada.ca/en/animal-health/livestock-feeds/documents-incorporated-reference/canadian-feed-ingredients-table' },
    ],
    'technical-data': [
      { label: 'AAFCO — 原料定义', href: 'https://www.aafco.org/' },
      { label: 'FDA — 动物食品与宠物食品', href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds' },
    ],

    'food-applications': [
      { label: 'FDA — 食品', href: 'https://www.fda.gov/food' },
      { label: '欧盟委员会 — 食品安全', href: 'https://food.ec.europa.eu/food-safety_en' },
    ],

    standards: [
      { label: 'GB/T 15681-2022 — 亚麻籽', href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=92988A8B8B108232B0F8FD1D908B31E4' },
      { label: 'GB/T 8235-2019 — 亚麻籽油', href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=11AF26617BCDD0A38FD2C8C902F86A56' },
      { label: 'LS/T 3317-2019 — 亚麻籽饼粕', href: 'https://www.lswz.gov.cn/html/ywpd/bzzl/2024-01/26/275402/files/99f07d773fd7401daab891f0de437ead.pdf' },
      { label: 'GB 1886.175-2016 — 亚麻籽胶', href: 'https://www.nhc.gov.cn/sps/c100088/201609/3e5986f39db14d43b476973dd28cbe72.shtml' },
      { label: '卫健委 2017 年函件 — 食用亚麻籽', href: 'https://www.nhc.gov.cn/sps/c100088/201712/c3ed1ffd4b8f4ae5a72e450487e41f58.shtml' },
      { label: 'MOA — feed ingredient catalogue', href: 'https://www.moa.gov.cn/ztzl/sqxzjcgs/xzjcbz/202506/t20250630_6475262.htm' },
    ],

    about: [
      { label: '国家企业信用信息公示系统', href: 'https://www.gsxt.gov.cn/' },
      { label: '企查查 — 企业信息核验', href: 'https://www.qcc.com/' },
      { label: 'DINWEYS 现有公司站', href: 'https://dinweys.com/about-us/' },
      { label: 'Flaxseedspro 现有亚麻籽站', href: 'https://flaxseedspro.com/about/' },
    ],
    factory: [
      { label: 'DINWEYS 现有公司站', href: 'https://dinweys.com/about-us/' },
      { label: 'Flaxseedspro 现有亚麻籽站', href: 'https://flaxseedspro.com/about/' },
      { label: '国家企业信用信息公示系统', href: 'https://www.gsxt.gov.cn/' },
    ],
    certifications: [
      { label: '国家企业信用信息公示系统', href: 'https://www.gsxt.gov.cn/' },
      { label: '企查查 — 企业信息核验', href: 'https://www.qcc.com/' },
      { label: 'RegisterChina.com', href: 'https://www.registerchina.com/' },
      { label: '中国海关', href: 'http://www.customs.gov.cn/' },
    ],
    'rnd-lab': [
      { label: 'DINWEYS 现有公司站', href: 'https://dinweys.com/about-us/' },
      { label: 'Flaxseedspro 现有亚麻籽站', href: 'https://flaxseedspro.com/about/' },
      { label: 'GB/T 27341-2009 — HACCP', href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=FAC276BE3CC48070156D8BA81E554D5D' },
    ],
    editorial: [
      { label: '市场监管总局 — 国家标准', href: 'https://openstd.samr.gov.cn/' },
      { label: '国家卫健委 — GB 2762-2025 污染物限量公告', href: 'https://www.nhc.gov.cn/sps/c100088/202509/5dc5e1e2b26d4d27a7913b9e71bbe931.shtml' },
      { label: 'MOA — feed ingredient catalogue', href: 'https://www.moa.gov.cn/ztzl/sqxzjcgs/xzjcbz/202506/t20250630_6475262.htm' },
    ],

    methodology: [
      { label: '市场监管总局 — 国家标准', href: 'https://openstd.samr.gov.cn/' },
      { label: '国家卫健委 — GB 2762-2025 污染物限量公告', href: 'https://www.nhc.gov.cn/sps/c100088/202509/5dc5e1e2b26d4d27a7913b9e71bbe931.shtml' },
      { label: 'GB/T 15681-2022 — 亚麻籽', href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=92988A8B8B108232B0F8FD1D908B31E4' },
      { label: 'GB/T 8235-2019 — 亚麻籽油', href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=11AF26617BCDD0A38FD2C8C902F86A56' },
    ],
    corrections: [
      { label: '市场监管总局 — 国家标准', href: 'https://openstd.samr.gov.cn/' },
      { label: '国家卫健委 — GB 2762-2025 污染物限量公告', href: 'https://www.nhc.gov.cn/sps/c100088/202509/5dc5e1e2b26d4d27a7913b9e71bbe931.shtml' },
      { label: 'DINWEYS 现有公司站', href: 'https://dinweys.com/about-us/' },
    ],

  },
};
