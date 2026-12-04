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
  },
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

  },
};
