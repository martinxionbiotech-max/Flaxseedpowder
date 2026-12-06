export type ProcessStep = {
  en: string;
  zh: string;
  noteEn?: string;
  noteZh?: string;
  optional?: boolean;
};

export type ProcessRoute = {
  slug: string;
  title: string;
  titleZh: string;
  diagramEn: string;
  diagramZh: string;
  subtitle: string;
  subtitleZh: string;
  steps: ProcessStep[];
  coProduct: string;
  coProductZh: string;
  control: string;
  controlZh: string;
  note: string;
  noteZh: string;
};

const seedSteps = (): ProcessStep[] => [
  { en: 'Receiving', zh: '接收', noteEn: 'Supplier, lot, COA and vehicle check', noteZh: '供应商、批次、COA 和车辆检查' },
  { en: 'Pre-cleaning', zh: '初清', noteEn: 'Air aspiration and screening', noteZh: '风选和筛选' },
  { en: 'Destoning', zh: '去石', noteEn: 'Density separation', noteZh: '比重去石' },
  { en: 'Magnetic separation', zh: '磁选', noteEn: 'Remove ferrous material', noteZh: '去除铁磁性杂质' },
  { en: 'Grading / color sorting', zh: '分级/色选', noteEn: 'Size and color consistency', noteZh: '大小和颜色一致性' },
  { en: 'Optional heat treatment', zh: '可选热处理', noteEn: 'Only if direct-edible route requires it', noteZh: '仅在直接食用路线需要时', optional: true },
  { en: 'Metal detection', zh: '金属检测', noteEn: 'Final foreign-material check', noteZh: '最终异物检查' },
  { en: 'Packing', zh: '包装', noteEn: 'Liner, net weight, lot code', noteZh: '内衬、净重、批号' },
];

const powderSteps = (mesh: string): ProcessStep[] => [
  { en: 'Receiving', zh: '接收', noteEn: 'Seed identity and lot check', noteZh: '籽实身份和批次检查' },
  { en: 'Cleaning', zh: '清理', noteEn: 'Air, screen and destone', noteZh: '风选、筛选、去石' },
  { en: 'Magnetic separation', zh: '磁选', noteEn: 'Ferrous removal', noteZh: '去除铁磁性杂质' },
  { en: 'Milling', zh: '研磨', noteEn: 'Cooling and feed rate control', noteZh: '冷却和进料控制' },
  { en: `Sieving ${mesh}`, zh: `${mesh}筛分`, noteEn: 'Screen specification', noteZh: '筛网规格' },
  { en: 'Metal detection', zh: '金属检测', noteEn: 'Reject check', noteZh: '剔除确认' },
  { en: 'Packing', zh: '包装', noteEn: 'Moisture/oxygen barrier', noteZh: '防潮/隔氧' },
];

export const PROCESS_EQUIPMENT: Record<string, { en: string; zh: string }> = {
  'brown-flaxseed': { en: 'Air-screen cleaner, destoner, magnetic separator, color sorter, metal detector, 25 kg packing line.', zh: '风筛清理机、去石机、磁选机、色选机、金属检测机、25 kg 包装线。' },
  'golden-flaxseed': { en: 'Air-screen cleaner, destoner, magnetic separator, color sorter, metal detector, 25 kg packing line.', zh: '风筛清理机、去石机、磁选机、色选机、金属检测机、25 kg 包装线。' },
  'flaxseed-powder-40-mesh': { en: 'Air-screen cleaner, destoner, magnetic separator, hammer mill, 40 mesh screener, metal detector, 25 kg packing line.', zh: '风筛清理机、去石机、磁选机、锤式磨、40 目筛分机、金属检测机、25 kg 包装线。' },
  'flaxseed-powder-80-mesh': { en: 'Air-screen cleaner, destoner, magnetic separator, hammer mill, 80 mesh screener, metal detector, 25 kg packing line.', zh: '风筛清理机、去石机、磁选机、锤式磨、80 目筛分机、金属检测机、25 kg 包装线。' },
  'flaxseed-powder-120-mesh': { en: 'Air-screen cleaner, destoner, magnetic separator, hammer mill, 120 mesh screener, metal detector, 25 kg packing line.', zh: '风筛清理机、去石机、磁选机、锤式磨、120 目筛分机、金属检测机、25 kg 包装线。' },
  'flaxseed-hulls': { en: 'Seed cleaner, dehuller, aspirator, vibratory screener, metal detector, 25 kg packing line.', zh: '籽实清理机、脱壳机、风选机、振动筛、金属检测机、25 kg 包装线。' },
  'flaxseed-cake': { en: 'Seed cleaner, screw press, cake cooler, metal detector, 25 kg packing line.', zh: '籽实清理机、螺旋压榨机、饼冷却机、金属检测机、25 kg 包装线。' },
  'flaxseed-oil': { en: 'Seed cleaner, screw press, filter press, refining line (if used), filling line.', zh: '籽实清理机、螺旋压榨机、板框过滤机、精炼线（如使用）、灌装线。' },
  'flaxseed-gum': { en: 'Seed/hull cleaner, aqueous extractor, decanter, vacuum concentrator, dryer, mill, metal detector, 25 kg packing line.', zh: '籽实/皮壳清理机、水提罐、卧螺离心机、真空浓缩器、干燥机、粉碎机、金属检测机、25 kg 包装线。' },
};

export const PROCESS_ROUTES: ProcessRoute[] = [
  {
    slug: 'brown-flaxseed',
    title: 'Brown flaxseed',
    titleZh: '棕色亚麻籽',
    diagramEn: '/diagrams/en/route-brown-flaxseed.svg',
    diagramZh: '/diagrams/zh/route-brown-flaxseed.svg',
    subtitle: 'Cleaning, destoning, grading and packing',
    subtitleZh: '清理、去石、分级和包装',
    steps: seedSteps(),
    coProduct: 'None in this route',
    coProductZh: '本路线无联产品',
    control: 'color, purity, moisture, foreign matter and pest control',
    controlZh: '颜色、纯度、水分、异物和虫害控制',
    note: 'The heat-treatment step is optional and only applies if the product is sold for direct-edible use. Do not treat it as a standard step for every lot.',
    noteZh: '热处理是可选项，仅在直接食用用途时适用；不能把它写成每一批的固定步骤。',
  },
  {
    slug: 'golden-flaxseed',
    title: 'Golden flaxseed',
    titleZh: '黄金亚麻籽',
    diagramEn: '/diagrams/en/route-golden-flaxseed.svg',
    diagramZh: '/diagrams/zh/route-golden-flaxseed.svg',
    subtitle: 'Cleaning, color sorting and packing',
    subtitleZh: '清理、色选和包装',
    steps: seedSteps(),
    coProduct: 'None in this route',
    coProductZh: '本路线无联产品',
    control: 'color consistency, purity, moisture and foreign matter',
    controlZh: '颜色一致性、纯度、水分和异物',
    note: 'color sorting is a process control, not a nutritional specification. Keep a retained sample for the buyer’s visual standard.',
    noteZh: '色选是过程控制，不是营养规格；应留样对应买方的外观标准。',
  },
  ...(['40', '80', '120'] as const).map((mesh) => ({
    slug: `flaxseed-powder-${mesh}-mesh`,
    title: `${mesh} mesh flaxseed powder`,
    titleZh: `${mesh}目亚麻籽粉`,
    diagramEn: `/diagrams/en/route-flaxseed-powder-${mesh}-mesh.svg`,
    diagramZh: `/diagrams/zh/route-flaxseed-powder-${mesh}-mesh.svg`,
    subtitle: `Milling and sieving to ${mesh} mesh`,
    subtitleZh: `研磨并筛分到 ${mesh} 目`,
    steps: powderSteps(mesh),
    coProduct: 'None in this route',
    coProductZh: '本路线无联产品',
    control: `Mesh distribution, moisture, oil exposure and metal control`,
    controlZh: `目数分布、水分、油脂暴露和金属控制`,
    note: 'The production route uses a hammer mill and the named screener; the product specification presents the powder as full-fat.',
    noteZh: '生产工艺使用锤式磨和对应目数筛分机；产品规格按全脂粉展示。'
  })),
  {
    slug: 'flaxseed-hulls',
    title: 'Flaxseed hulls',
    titleZh: '亚麻籽皮',
    diagramEn: '/diagrams/en/route-flaxseed-hulls.svg',
    diagramZh: '/diagrams/zh/route-flaxseed-hulls.svg',
    subtitle: 'Dehulling and hull-fraction separation',
    subtitleZh: '脱壳和皮壳组分分离',
    steps: [
      { en: 'Receiving', zh: '接收', noteEn: 'Seed identity and lot check', noteZh: '籽实身份和批次检查' },
      { en: 'Cleaning', zh: '清理', noteEn: 'Air, screen and destone', noteZh: '风选、筛选、去石' },
      { en: 'Dehulling', zh: '脱壳', noteEn: 'Crack and loosen hull', noteZh: '破碎并松动皮壳' },
      { en: 'Hull separation', zh: '皮壳分离', noteEn: 'Aspiration / density / screening', noteZh: '风选/比重/筛分' },
      { en: 'Sieving', zh: '筛分', noteEn: 'Particle size and purity', noteZh: '粒度和纯度' },
      { en: 'Metal detection', zh: '金属检测', noteEn: 'Reject check', noteZh: '剔除确认' },
      { en: 'Packing', zh: '包装', noteEn: 'Moisture barrier and lot code', noteZh: '防潮和批号' },
    ],
    coProduct: 'Kernel / meal stream may be a separate product',
    coProductZh: '籽仁/粕流可能作为另一产品',
    control: 'Hull purity, fiber basis, particle size and foreign matter',
    controlZh: '皮壳纯度、纤维基准、粒度和异物',
    note: 'The hull fraction is not whole-seed powder. Define what remains attached to the hull and how the separation is verified.',
    noteZh: '皮壳不是整粒粉；要定义皮壳上附着物和分离效果的验证方法。',
  },
  {
    slug: 'flaxseed-cake',
    title: 'Flaxseed cake',
    titleZh: '亚麻籽饼',
    diagramEn: '/diagrams/en/route-flaxseed-cake.svg',
    diagramZh: '/diagrams/zh/route-flaxseed-cake.svg',
    subtitle: 'Mechanical pressing and cake handling',
    subtitleZh: '机械压榨和饼体处理',
    steps: [
      { en: 'Receiving', zh: '接收', noteEn: 'Seed identity and lot check', noteZh: '籽实身份和批次检查' },
      { en: 'Cleaning', zh: '清理', noteEn: 'Air, screen and destone', noteZh: '风选、筛选、去石' },
      { en: 'Tempering', zh: '调质', noteEn: 'If used; confirm temperature/time', noteZh: '如使用；确认温度/时间', optional: true },
      { en: 'Mechanical pressing', zh: '机械压榨', noteEn: 'Cake and oil streams', noteZh: '饼和油两路' },
      { en: 'Cake cooling', zh: '饼冷却', noteEn: 'Moisture and temperature control', noteZh: '水分和温度控制' },
      { en: 'Metal detection', zh: '金属检测', noteEn: 'Reject check', noteZh: '剔除确认' },
      { en: 'Packing', zh: '包装', noteEn: 'Liner, net weight, lot code', noteZh: '内衬、净重、批号' },
    ],
    coProduct: 'Crude flaxseed oil',
    coProductZh: '亚麻籽原油',
    control: 'Residual oil, moisture, cake size and foreign matter',
    controlZh: '残油、水分、饼体和异物',
    note: 'If the cake is milled after pressing, the delivered product should be described as a milled product, not as cake.',
    noteZh: '压榨后再研磨的产品，交付时应描述为研磨品，而不是饼。',
  },
  {
    slug: 'flaxseed-oil',
    title: 'Flaxseed oil',
    titleZh: '亚麻籽油',
    diagramEn: '/diagrams/en/route-flaxseed-oil.svg',
    diagramZh: '/diagrams/zh/route-flaxseed-oil.svg',
    subtitle: 'Pressing or extraction, filtration and filling',
    subtitleZh: '压榨或浸出、过滤和灌装',
    steps: [
      { en: 'Receiving', zh: '接收', noteEn: 'Seed identity and lot check', noteZh: '籽实身份和批次检查' },
      { en: 'Cleaning', zh: '清理', noteEn: 'Air, screen and destone', noteZh: '风选、筛选、去石' },
      { en: 'Pressing / extraction', zh: '压榨/浸出', noteEn: 'Route must be declared', noteZh: '必须声明路线' },
      { en: 'Crude oil filtration', zh: '原油过滤', noteEn: 'Solids and foots removal', noteZh: '去除固体和油脚' },
      { en: 'Refining (if declared)', zh: '精炼（如声明）', noteEn: 'Refining status must be stated', noteZh: '必须说明精炼状态', optional: true },
      { en: 'Filling', zh: '灌装', noteEn: 'Closure and headspace control', noteZh: '封口和顶空控制' },
      { en: 'Packing', zh: '包装', noteEn: 'Light/oxygen barrier, lot code', noteZh: '避光/隔氧、批号' },
    ],
    coProduct: 'Flaxseed cake / meal',
    coProductZh: '亚麻籽饼/粕',
    control: 'Acid value, peroxide value, moisture, insoluble impurities',
    controlZh: '酸价、过氧化值、水分、不溶性杂质',
    note: 'The diagram does not decide whether the oil is pressed, solvent-extracted, crude or refined. Those are product-identity declarations.',
    noteZh: '图不决定油脂是压榨、浸出、原油还是精炼；这些是产品身份声明。',
  },
  {
    slug: 'flaxseed-gum',
    title: 'Flaxseed gum',
    titleZh: '亚麻籽胶',
    diagramEn: '/diagrams/en/route-flaxseed-gum.svg',
    diagramZh: '/diagrams/zh/route-flaxseed-gum.svg',
    subtitle: 'Aqueous extraction, purification and drying',
    subtitleZh: '水提、纯化和干燥',
    steps: [
      { en: 'Receiving', zh: '接收', noteEn: 'Seed or hull identity and lot check', noteZh: '籽实或皮壳身份和批次检查' },
      { en: 'Cleaning', zh: '清理', noteEn: 'Foreign matter removal', noteZh: '去除异物' },
      { en: 'Aqueous extraction', zh: '水提', noteEn: 'Reference extraction conditions: 85°C for 90 min', noteZh: '参考提取条件：85°C、90 分钟' },
      { en: 'Separation', zh: '分离', noteEn: 'Solid/liquid separation', noteZh: '固液分离' },
      { en: 'Concentration', zh: '浓缩', noteEn: 'Water removal', noteZh: '去除水分' },
      { en: 'Purification / drying', zh: '纯化/干燥', noteEn: 'Grade and viscosity control', noteZh: '等级和黏度控制' },
      { en: 'Milling', zh: '粉碎', noteEn: 'Particle size', noteZh: '粒度' },
      { en: 'Metal detection', zh: '金属检测', noteEn: 'Reject check', noteZh: '剔除确认' },
      { en: 'Packing', zh: '包装', noteEn: 'Moisture barrier and lot code', noteZh: '防潮和批号' },
    ],
    coProduct: 'Depends on the extraction route',
    coProductZh: '取决于提取路线',
    control: 'Viscosity, purity, ash, heavy metals and microbiology',
    controlZh: '黏度、纯度、灰分、重金属和微生物',
    note: 'The production route uses aqueous extraction from seed, followed by separation, concentration, purification, drying and milling.',
    noteZh: '生产工艺以籽实为原料，经水提、分离、浓缩、纯化、干燥和粉碎。'
  },
];
