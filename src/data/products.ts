export type Product = {
  slug: string;
  name: string;
  nameZh: string;
  form: string;
  formZh: string;
  process: string;
  processZh: string;
  grades: string[];
  gradesZh: string[];
  mesh?: string;
  grades: string[];
  summary: string;
  summaryZh: string;
  description: string;
  processNote: string;
  processNoteZh: string;
  buyerNotes: string[];
  buyerNotesZh: string[];
  applications: string[];
  applicationsZh: string[];
  status: 'core' | 'pending';
};

export const PRODUCTS: Product[] = [
  {
    slug: 'brown-flaxseed',
    name: 'Brown Flaxseed',
    nameZh: '棕色亚麻籽',
    form: 'Whole seed',
    formZh: '整粒',
    process: 'Cleaning and sorting',
    processZh: '清理与分选',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'Whole brown flaxseed supplied as a seed ingredient for milling, blending or further processing. The buying questions are cleanliness, purity, moisture and the actual seed lot, not colour alone.',
    summaryZh:
      '以整粒形式供应的棕色亚麻籽，可用于研磨、复配或进一步加工。采购时要确认清理、纯度、水分和实际批次，颜色本身不能代替规格。',
    description:
      'Brown flaxseed for milling, blending and ingredient evaluation. Confirm cleaning, purity, moisture and whether the seed is sold whole or further processed.',
    processNote:
      'The listed process is cleaning and sorting. Whether the lot is further milled, heat-treated or packaged under a modified atmosphere must be confirmed for the actual supply route.',
    processNoteZh:
      '当前列出的工艺是清理和分选。这批原料是否还要研磨、热处理或采用气调包装，要按实际供应路线确认。',
    buyerNotes: [
      'Brown and golden flaxseed are colour identities, not complete specifications. Ask for the seed lot, cleaning standard, moisture and foreign-material control before comparing price.',
      'If the product will be milled, confirm whether the buyer or the supplier performs that step; whole-seed and powder specifications are not interchangeable.',
    ],
    buyerNotesZh: [
      '棕色和黄金色是颜色身份，不是完整规格。比价前应确认批次、清理标准、水分和杂质控制。',
      '如果后续要研磨，要确认这一步由买方还是供应商完成；整粒和粉体的规格不能互换。',
    ],
    applications: ['Milling', 'Ingredient blending', 'Further processing'],
    applicationsZh: ['研磨', '原料复配', '进一步加工'],
    status: 'core',
  },
  {
    slug: 'golden-flaxseed',
    name: 'Golden Flaxseed',
    nameZh: '黄金亚麻籽',
    form: 'Whole seed',
    formZh: '整粒',
    process: 'Cleaning and sorting',
    processZh: '清理与分选',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'Whole golden flaxseed with a lighter seed coat, supplied for milling, blending or further processing. Colour is a visual identity; the specification still depends on the lot and the process.',
    summaryZh:
      '以整粒形式供应的黄金亚麻籽，种皮颜色较浅，可用于研磨、复配或进一步加工。颜色是外观身份，规格仍取决于批次和工艺。',
    description:
      'Golden flaxseed for milling, blending and ingredient evaluation. Confirm cleaning, purity, moisture, colour consistency and whole-seed or milled use.',
    processNote:
      'The listed process is cleaning and sorting. Colour sorting, milling, heat treatment and packaging are separate steps that should be stated in the actual product specification.',
    processNoteZh:
      '当前列出的工艺是清理和分选。色选、研磨、热处理和包装是另外的步骤，应在实际产品规格中分别说明。',
    buyerNotes: [
      'Golden flaxseed is often chosen for visual reasons, but appearance does not replace the analytical specification. Ask how colour consistency is controlled and whether the lot is colour-sorted.',
      'If the product is intended for a light-coloured food or pet food application, confirm the colour and particle appearance on a real sample, not from a stock photograph.',
    ],
    buyerNotesZh: [
      '黄金亚麻籽常因外观被选择，但外观不能替代检测规格。要确认颜色一致性如何控制、批次是否经过色选。',
      '如果用于浅色食品或宠物食品，应在真实样品上确认颜色和颗粒外观，不能只看图库照片。',
    ],
    applications: ['Milling', 'Light-coloured formulations', 'Further processing'],
    applicationsZh: ['研磨', '浅色配方', '进一步加工'],
    status: 'core',
  },
  {
    slug: 'flaxseed-powder-40-mesh',
    name: '40 Mesh Flaxseed Powder',
    nameZh: '40目亚麻籽粉',
    form: 'Powder',
    formZh: '粉体',
    process: 'Milling route to be confirmed; 40 mesh',
    processZh: '研磨路线待确认；40 目',
    mesh: '40 mesh',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'A flaxseed powder specified at 40 mesh. The coarser particle size can suit applications where a bigger granulation is preferred; whether the powder is full-fat or partially defatted, and which grinding and sieving route is used, still require confirmation.',
    summaryZh:
      '按 40 目规格供应的亚麻籽粉。较粗的粒度适合需要较大颗粒感的配方；是否全脂或部分脱脂、采用什么研磨和筛分路线，仍要确认。',
    description:
      '40 mesh flaxseed powder for pet food and food-grade use. Confirm the grinding route, natural oil retention, moisture, particle size and oxidation.',
    processNote:
      'The owner-supplied product identity specifies 40 mesh. Whether the powder is full-fat, the grinding equipment, sieving method, cooling step and actual particle-size distribution should still be documented in the product specification.',
    processNoteZh:
      '业主提供的产品身份是 40 目。是否全脂、研磨设备、筛分方法、冷却步骤和实际粒度分布，仍应在产品规格中说明。',
    buyerNotes: [
      'Mesh is a screen reference, not a full particle-size distribution. Ask for the sieve method and the share of material passing or retained on the stated screen.',
      'A coarser powder can behave differently in mixing and hydration from an 80 or 120 mesh product. Compare the form on the actual process, not by mesh number alone.',
    ],
    buyerNotesZh: [
      '目数是一个筛网口径，不等同于完整粒度分布。应索取筛分方法和通过/保留比例。',
      '较粗粉在混合和吸水上的表现可能与 80 目或 120 目不同，要按实际工艺比较，不能只看目数。',
    ],
    applications: ['Dry pet food', 'Food-grade dry blends', 'Applications needing a coarser powder'],
    applicationsZh: ['干性宠物食品', '食品级干混', '需要较粗粉体的应用'],
    status: 'core',
  },
  {
    slug: 'flaxseed-powder-80-mesh',
    name: '80 Mesh Flaxseed Powder',
    nameZh: '80目亚麻籽粉',
    form: 'Powder',
    formZh: '粉体',
    process: 'Milling route to be confirmed; 80 mesh',
    processZh: '研磨路线待确认；80 目',
    mesh: '80 mesh',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'A flaxseed powder specified at 80 mesh. It sits between the coarser 40 mesh and the finer 120 mesh products; whether it is full-fat or partially defatted, and the actual milling route, still need confirmation.',
    summaryZh:
      '按 80 目规格供应的亚麻籽粉，介于较粗的 40 目和较细的 120 目之间。是否全脂或部分脱脂、实际研磨路线如何，仍要确认；适用性不能只看目数。',
    description:
      '80 mesh flaxseed powder for pet food and food-grade use. Confirm the grinding and sieving method, oil retention, moisture and particle distribution.',
    processNote:
      'The owner-supplied product identity specifies 80 mesh. Whether the powder is full-fat, the actual sieve stack, milling temperature and particle-size distribution should be stated, because two 80 mesh products can still behave differently.',
    processNoteZh:
      '业主提供的产品身份是 80 目。是否全脂、实际筛网组合、研磨温度和粒度分布应写入规格，因为两个都叫 80 目的产品也可能表现不同。',
    buyerNotes: [
      'Do not choose 80 mesh simply because it is “in the middle”. Compare the dispersion, dusting and oil exposure against the actual mixing or baking step.',
      'Ask whether the powder is sieved after milling and how the oversize fraction is handled; that answer affects yield and consistency.',
    ],
    buyerNotesZh: [
      '不要因为 80 目“在中间”就直接选择。应结合实际混合或烘焙步骤比较分散性、扬尘和油脂暴露。',
      '要确认研磨后是否筛分、筛上物如何处理；这会影响到成率和批次一致性。',
    ],
    applications: ['Dry pet food', 'Food-grade dry blends', 'General powder applications'],
    applicationsZh: ['干性宠物食品', '食品级干混', '通用粉体应用'],
    status: 'core',
  },
  {
    slug: 'flaxseed-powder-120-mesh',
    name: '120 Mesh Flaxseed Powder',
    nameZh: '120目亚麻籽粉',
    form: 'Powder',
    formZh: '粉体',
    process: 'Milling route to be confirmed; 120 mesh',
    processZh: '研磨路线待确认；120 目',
    mesh: '120 mesh',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'A finer flaxseed powder specified at 120 mesh. Finer particles can improve dispersion but may increase dusting and oxidation exposure; whether it is full-fat or partially defatted, and the actual milling route, must be confirmed.',
    summaryZh:
      '按 120 目规格供应的亚麻籽粉。更细的颗粒可能改善分散，也可能增加扬尘和氧化暴露；是否全脂或部分脱脂、实际研磨路线如何，必须确认。',
    description:
      '120 mesh flaxseed powder for pet food and food-grade use. Confirm the milling and sieving route, natural oil, moisture and oxidation control.',
    processNote:
      'The owner-supplied product identity specifies 120 mesh. Whether the powder is full-fat and how it is milled still need confirmation; finer milling increases surface area, so cooling, holding time and the oxidation sampling point should also be documented.',
    processNoteZh:
      '业主提供的产品身份是 120 目。是否全脂、如何研磨仍要确认；更细的研磨增加比表面积，冷却、暂存时间和氧化指标取样点也应说明。',
    buyerNotes: [
      'Finer is not automatically better. Check whether the process can handle the dusting, flow and hydration behaviour of a 120 mesh powder before choosing it over 80 mesh.',
      'Because the surface area is higher, the packaging and storage proposal matter as much as the mesh number. Ask how the powder is protected after milling.',
    ],
    buyerNotesZh: [
      '更细不一定更好。选择 120 目前，要确认工艺能否处理它的扬尘、流动和吸水行为。',
      '比表面积更高，包装和储存方案与目数同样重要。要问清研磨后如何保护粉体。',
    ],
    applications: ['Fine dry blends', 'Food-grade powder applications', 'Coatings or suspensions where dispersion matters'],
    applicationsZh: ['精细干混', '食品级粉体应用', '重视分散性的包覆或悬浮体系'],
    status: 'core',
  },
  {
    slug: 'flaxseed-hulls',
    name: 'Flaxseed Hulls',
    nameZh: '亚麻籽皮',
    form: 'Hulls',
    formZh: '皮壳',
    process: 'Hull separation; method to be confirmed',
    processZh: '皮壳分离；方式待确认',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'The hull or seed-coat fraction separated from flaxseed. Fibre, purity, particle size and foreign-material control are the relevant questions; the separation route and exact fraction must be confirmed.',
    summaryZh:
      '从亚麻籽中分离出的皮壳部分。纤维、纯度、粒度和杂质控制是关键问题；分离方式和最终交付的准确部位必须确认。',
    description:
      'Flaxseed hulls for fibre-focused pet food and food-grade use. Confirm the separation route, fibre, purity, particle size and foreign material.',
    processNote:
      'Hulls are a separated fraction, not whole seed. The supplier should state whether the material is a pure hull fraction or a partly separated stream and how the separation is controlled.',
    processNoteZh:
      '亚麻籽皮是分离组分，不是整粒种子。供应商应说明是纯皮壳还是部分分离物料，以及分离过程如何控制。',
    buyerNotes: [
      'Ask what remains attached to the hull. A fraction that still carries kernel is not the same ingredient as a clean seed coat, even if both are called flaxseed hulls.',
      'Fibre is the headline value, but particle size and foreign material decide whether the material can be handled in the buyer’s line.',
    ],
    buyerNotesZh: [
      '要问清皮壳上还附着什么。夹带籽仁的组分与干净种皮不是同一种原料，即使都叫亚麻籽皮。',
      '纤维是最显眼的指标，但粒度和杂质决定它能否进入买方的生产线。',
    ],
    applications: ['Fibre-focused pet food', 'Food-grade fibre blends', 'Further processing'],
    applicationsZh: ['纤维型宠物食品', '食品级纤维复配', '进一步加工'],
    status: 'core',
  },
  {
    slug: 'flaxseed-cake',
    name: 'Flaxseed Cake (Press Cake)',
    nameZh: '亚麻籽饼',
    form: 'Cake',
    formZh: '饼状',
    process: 'Mechanical pressing',
    processZh: '机械压榨',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'The solid cake left after mechanical oil extraction. It is a distinct physical form, not a milled meal; confirm cake size, residual oil, moisture and the next processing step.',
    summaryZh:
      '机械提油后留下的饼状固体，是独立的物理形态，不是研磨后的粕。要确认饼体大小、残油、水分和后续加工步骤。',
    description:
      'Flaxseed cake from mechanical pressing for pet food and food-grade use. Confirm cake size, residual oil, moisture and the downstream handling route.',
    processNote:
      'The cake is defined by the pressing step. If it is subsequently ground, the delivered product should be described as a milled product rather than continuing to call it cake.',
    processNoteZh:
      '亚麻籽饼由压榨步骤定义。如果后续再研磨，交付产品应描述为研磨品，不能继续叫饼。',
    buyerNotes: [
      'Cake is a form, not a grade. Its value depends on whether the buyer can handle a cake or will mill it before use; that changes packaging and sampling.',
      'Do not assume cake and powder are interchangeable just because they come from the same seed. The physical form and the downstream process are different.',
    ],
    buyerNotesZh: [
      '饼是一种形态，不是等级。它的价值取决于买方能否直接处理饼状物，还是会先研磨；这会改变包装和取样。',
      '不要因为饼和粉来自同一批种子就认为可以互换。物理形态和下游工艺不同。',
    ],
    applications: ['Further processing', 'Pet food ingredient blends', 'Food-grade processing subject to specification'],
    applicationsZh: ['进一步加工', '宠物食品原料复配', '按规格评估的食品级加工'],
    status: 'core',
  },
  {
    slug: 'flaxseed-oil',
    name: 'Flaxseed Oil',
    nameZh: '亚麻籽油',
    form: 'Oil',
    formZh: '油脂',
    process: 'Pressing or extraction; refining to be confirmed',
    processZh: '压榨或提取；精炼方式待确认',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'Oil separated from flaxseed. The buying questions are the extraction route, refining status, fatty-acid profile and oxidation indicators. Food or feed use must match the actual grade and destination rules.',
    summaryZh:
      '从亚麻籽中分离出的油脂。采购时要确认提取方式、精炼状态、脂肪酸组成和氧化指标；食品或饲料用途必须与实际等级及目的国规则匹配。',
    description:
      'Flaxseed oil for pet food and food-grade use. Confirm the extraction route, refining status, fatty-acid profile, peroxide value and acid value.',
    processNote:
      'The source does not confirm whether the oil is pressed, solvent-extracted, filtered or refined. Those steps should be stated per product rather than inferred from the name.',
    processNoteZh:
      '现有资料尚未确认油脂是压榨、溶剂提取、过滤还是精炼。应按实际产品说明，不能从名称反推。',
    buyerNotes: [
      'Refining status matters as much as the fatty-acid profile. Crude, filtered and refined oils can share a profile while behaving differently in storage and application.',
      'Ask for peroxide value and acid value together with the extraction route; a fatty-acid table alone does not describe the oxidation state of the lot.',
    ],
    buyerNotesZh: [
      '精炼状态与脂肪酸组成同样重要。原油、过滤油和精炼油可能有相近的脂肪酸表，却在储存和应用中表现不同。',
      '要把过氧化值、酸价和提取方式放在一起问；只有脂肪酸表不能说明这一批油的氧化状态。',
    ],
    applications: ['Pet food oil blends', 'Food-grade oil applications', 'Further processing subject to specification'],
    applicationsZh: ['宠物食品油脂复配', '食品级油脂应用', '按规格进一步加工'],
    status: 'core',
  },
  {
    slug: 'flaxseed-gum',
    name: 'Flaxseed Gum',
    nameZh: '亚麻籽胶',
    form: 'Gum',
    formZh: '胶质',
    process: 'Mucilage extraction; method to be confirmed',
    processZh: '黏液质提取；方式待确认',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'A gum or mucilage fraction separated from flaxseed. Purity, viscosity, microbiology and the extraction route are product-specific; a generic “flaxseed gum” description is not enough for a technical evaluation.',
    summaryZh:
      '从亚麻籽中分离出的胶质或黏液质组分。纯度、黏度、微生物和提取路线都随产品而变，仅写“亚麻籽胶”不足以支持技术评估。',
    description:
      'Flaxseed gum for pet food and food-grade use. Confirm the extraction route, purity, viscosity method, microbiology and intended functional use.',
    processNote:
      'Extraction and purification determine functional behaviour. The supplier should document the route, the specification and the intended use before the product is presented as a standard offering.',
    processNoteZh:
      '提取和纯化决定胶质的功能表现。供应商应先说明路线、规格和预期用途，再把产品作为标准供应项介绍。',
    buyerNotes: [
      'Gum is a functional fraction, not a generic powder. Viscosity, purity and microbiology are the specification, and they depend on how the mucilage was separated and purified.',
      'Do not compare viscosity values without the concentration, temperature and measurement method. Those conditions are part of the result.',
    ],
    buyerNotesZh: [
      '胶质是功能性组分，不是普通粉。黏度、纯度和微生物就是规格本身，取决于黏液质如何分离和纯化。',
      '比较黏度必须同时看浓度、温度和测定方法；脱离条件的数值不能作为依据。',
    ],
    applications: ['Texture and viscosity studies', 'Food-grade functional blends', 'Pet food ingredient development'],
    applicationsZh: ['质构与黏度研究', '食品级功能复配', '宠物食品原料开发'],
    status: 'core',
  },
];
