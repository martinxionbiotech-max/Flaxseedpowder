// Analytical basis and standard-applicability metadata for every specification
// row. The table values are internal control limits, so each row needs to say
// what the result is measured on and what the cited standard actually does.
// This keeps units, methods, basis and standard scope visible instead of
// hiding them in a footnote.

export type BasisText = { en: string; zh: string };

const AS_RECEIVED: BasisText = {
  en: 'As received, unless the contract states another basis',
  zh: '原样基准；合同另有约定时按合同',
};

const basisMap: Record<string, BasisText> = {
  'Color / odour': { en: 'Sensory, on the delivered material', zh: '交付物料感官' },
  'Oil content': { en: 'As received; crude fat by the stated method', zh: '原样；按所列方法测粗脂肪' },
  'Alpha-linolenic acid': { en: 'Percent of total fatty acids', zh: '占总脂肪酸的百分比' },
  'Seed size': { en: 'mm; sieve fraction', zh: '毫米；筛分区间' },
  'Color-sorter reject': { en: 'Percent of the input stream', zh: '占进料流的百分比' },
  Moisture: { en: 'As received; water content by the stated method', zh: '原样；按所列方法测水分' },
  'Crude protein': { en: 'As received; crude protein by the stated method', zh: '原样；按所列方法测粗蛋白质' },
  'Crude protein (dry basis)': { en: 'Dry-matter basis', zh: '干基' },
  'Crude fiber': { en: 'As received; crude fiber by the stated method', zh: '原样；按所列方法测粗纤维' },
  'Total ash': { en: 'As received; total ash', zh: '原样；总灰分' },
  Ash: { en: 'As received; total ash', zh: '原样；总灰分' },
  'Impurity / foreign matter': { en: 'Percent by mass; visual and sieve inspection', zh: '质量百分比；感官与筛分检查' },
  'Moldy / imperfect seeds': { en: 'Percent by mass; visual inspection', zh: '质量百分比；感官检查' },
  'Acid value (KOH)': { en: 'mg KOH/g, as received', zh: 'mg KOH/g，原样' },
  'Peroxide value': { en: 'mmol/kg, as received', zh: 'mmol/kg，原样' },
  Lead: { en: 'mg/kg, as received', zh: 'mg/kg，原样' },
  Cadmium: { en: 'mg/kg, as received', zh: 'mg/kg，原样' },
  Arsenic: { en: 'mg/kg, as received', zh: 'mg/kg，原样' },
  Mercury: { en: 'mg/kg, as received', zh: 'mg/kg，原样' },
  'Aflatoxin B1': { en: 'µg/kg, as received', zh: 'µg/kg，原样' },
  'Total aflatoxin': { en: 'µg/kg, as received', zh: 'µg/kg，原样' },
  'Deoxynivalenol (DON)': { en: 'µg/kg, as received', zh: 'µg/kg，原样' },
  Zearalenone: { en: 'µg/kg, as received', zh: 'µg/kg，原样' },
  'Pesticide residues': { en: 'MRL basis; active substance and commodity as specified', zh: 'MRL 基准；按具体有效成分和商品' },
  'Total plate count': { en: 'CFU/g, as received', zh: 'CFU/g，原样' },
  Coliforms: { en: 'CFU/g, as received', zh: 'CFU/g，原样' },
  'Mould and yeast': { en: 'CFU/g, as received', zh: 'CFU/g，原样' },
  Salmonella: { en: 'Presence/absence in 25 g', zh: '25 g 中检出/未检出' },
  'Foreign matter': { en: 'Percent by mass; visual and sieve inspection', zh: '质量百分比；感官与筛分检查' },
  'Mesh / screen specification': { en: 'Aperture in mm; mass percent passing the stated screen', zh: '毫米孔径；通过指定筛网的质量百分比' },
  'Particle-size distribution': { en: 'Mass percent passing/retained on the stated sieve stack', zh: '指定筛组上的通过/保留质量百分比' },
  'Crude fat': { en: 'As received; crude fat by the stated method', zh: '原样；按所列方法测粗脂肪' },
  'Crude fat (dry basis)': { en: 'Dry-matter basis', zh: '干基' },
  'Bulk density': { en: 'g/mL; loose or tapped condition as stated', zh: 'g/mL；注明松装或振实条件' },
  'Angle of repose': { en: 'Degrees; method and moisture condition as stated', zh: '度；注明方法和水分条件' },
  'Dust / handling class': { en: 'Visual handling trial; qualitative class', zh: '目视操作试验；定性等级' },
  'Holding before packing': { en: 'Days; internal holding record', zh: '天数；内部暂存记录' },
  'Oversize handling': { en: 'Process route; mass balance basis', zh: '工艺路线；物料平衡基准' },
  'Particle size': { en: 'mm or mesh; sieve method as stated', zh: '毫米或目数；按所列筛分方法' },
  'Fraction / purity': { en: 'Percent by mass; separation and manual sorting', zh: '质量百分比；分离与人工分拣' },
  'Purity / foreign matter': { en: 'Percent by mass; sieve and manual sorting', zh: '质量百分比；筛分与人工分拣' },
  'Damaged / imperfect kernels': { en: 'Percent by mass; visual inspection', zh: '质量百分比；感官检查' },
  'Appearance / cake size': { en: 'mm; visual and sieve inspection', zh: '毫米；感官与筛分检查' },
  'Hydrogen cyanide': { en: 'mg/kg, as received', zh: 'mg/kg，原样' },
  'Crude or refined status': { en: 'Product declaration; process record', zh: '产品声明；工艺记录' },
  'Moisture and volatile matter': { en: 'Percent by mass, as received', zh: '质量百分比，原样' },
  'Insoluble impurities': { en: 'Percent by mass, as received', zh: '质量百分比，原样' },
  Appearance: { en: 'Visual and sensory, on the delivered material', zh: '交付物料目视与感官' },
  'Benzo[a]pyrene': { en: 'µg/kg, as received', zh: 'µg/kg，原样' },
  'Solvent residue': { en: 'mg/kg oil, as received', zh: 'mg/kg 油，原样' },
  Viscosity: { en: 'mPa·s at 1% solution and 25°C, unless stated otherwise', zh: '1% 溶液、25°C 下的 mPa·s，另有说明除外' },
  'Drying loss': { en: 'Percent mass loss, as received', zh: '质量损失百分比，原样' },
  pH: { en: '1% solution at 25°C', zh: '1% 溶液，25°C' },
  Protein: { en: 'As received; protein by the stated method', zh: '原样；按所列方法测蛋白质' },
  'Insoluble matter': { en: 'Percent by mass, as received', zh: '质量百分比，原样' },
  'Permitted food use': { en: 'Food category and maximum level under GB 2760-2024', zh: 'GB 2760-2024 下的食品类别和最大使用量' },
  Identity: { en: 'Declared product identity and process record', zh: '声明的产品身份和工艺记录' },
  'Mesh reference': { en: 'Selected mesh identity; see the 40/80/120 sheet', zh: '选定目数身份；见 40/80/120 目规格书' },
  'Residual oil': { en: 'As received; crude fat by the stated method', zh: '原样；按所列方法测粗脂肪' },
};

export const basisFor = (parameter: string): BasisText => basisMap[parameter] ?? AS_RECEIVED;

const STANDARD_SCOPE: Array<{ match: RegExp; en: string; zh: string }> = [
  {
    match: /GB\s*2762/i,
    en: 'Contaminant limit reference; applies to the declared food/feed category',
    zh: '污染物限值参考；适用于声明的食品/饲料类别',
  },
  {
    match: /GB\s*2761/i,
    en: 'Mycotoxin limit reference; category-specific',
    zh: '真菌毒素限值参考；按类别适用',
  },
  {
    match: /GB\s*2763/i,
    en: 'Pesticide MRL reference; active substance and commodity specific',
    zh: '农药最大残留限量参考；按有效成分和商品适用',
  },
  {
    match: /GB\s*29921/i,
    en: 'Microbiological framework; product category and sampling plan apply',
    zh: '微生物框架；按产品类别和取样方案适用',
  },
  {
    match: /LS\/T\s*3317/i,
    en: 'Grain-industry cake/meal reference; not a powder product standard',
    zh: '粮食行业饼/粕参考；不是粉体产品标准',
  },
  {
    match: /GB\s*1886\.175/i,
    en: 'Food-additive identity and technical requirements',
    zh: '食品添加剂身份和技术要求',
  },
  {
    match: /GB\/T\s*8235/i,
    en: 'Flaxseed-oil product standard; grade and refining status apply',
    zh: '亚麻籽油产品标准；按等级和精炼状态适用',
  },
  {
    match: /GB\/T\s*15681/i,
    en: 'Raw flaxseed trade/processing standard',
    zh: '生亚麻籽贸易/加工标准',
  },
  {
    match: /GB\s*19300/i,
    en: 'Direct-edible seed food-safety standard; NHC label recommendation applies',
    zh: '直接食用籽实食品安全标准；适用卫健委标签建议',
  },
  {
    match: /GB\s*13078/i,
    en: 'Feed hygiene standard; feed route only',
    zh: '饲料卫生标准；仅适用饲料路径',
  },
  {
    match: /GB\s*14881/i,
    en: 'Food production hygiene framework; not a product specification',
    zh: '食品生产卫生框架；不是产品规格',
  },
  {
    match: /GB\s*2760/i,
    en: 'Food-additive use categories and maximum levels',
    zh: '食品添加剂使用类别和最大使用量',
  },
  {
    match: /GB\/T\s*6003\.1/i,
    en: 'Test-sieve specification; method reference only',
    zh: '试验筛规格；仅作方法参考',
  },
  {
    match: /GB\/T\s*5492|GB\/T\s*5494|GB\/T\s*5515|GB\/T\s*10358|GB\/T\s*14613|GB\/T\s*31057|GB\/T\s*9724|GB\/T\s*15688/i,
    en: 'Test-method reference; the method does not set a product grade by itself',
    zh: '检测方法参考；方法本身不建立产品等级',
  },
  {
    match: /Product specification|internal control|customer specification/i,
    en: 'Internal control or customer-agreed limit; no external product approval',
    zh: '内控或客户约定限值；不构成外部产品批准',
  },
];

export const applicabilityFor = (reference: string): BasisText => {
  const hit = STANDARD_SCOPE.find((item) => item.match.test(reference));
  return hit
    ? { en: hit.en, zh: hit.zh }
    : {
        en: 'Reference only; the contract and the lot COA control the shipment',
        zh: '仅作参考；实际发货以合同和批次 COA 为准',
      };
};
