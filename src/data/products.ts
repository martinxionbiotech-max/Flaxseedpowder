import type { ProductImage } from './types';

export type ProductStatus = 'core' | 'extension' | 'family' | 'pending';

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
  startingFraction?: string;
  startingFractionZh?: string;
  summary: string;
  summaryZh: string;
  description: string;
  processNote: string;
  processNoteZh: string;
  buyerNotes: string[];
  buyerNotesZh: string[];
  applications: string[];
  applicationsZh: string[];
  identityCaution?: string;
  identityCautionZh?: string;
  relatedSlugs?: string[];
  specificationStatus?: 'internal' | 'mesh-controlled';
  image?: ProductImage;
  status: ProductStatus;
  supplyStatus: 'in-house' | 'not-verified';
};

const PRODUCT_IMAGE_CAPTION =
  'Reference photograph supplied by DINWEYS. Appearance varies by lot; this image is not a specification or COA.';
const PRODUCT_IMAGE_CAPTION_ZH =
  'DINWEYS 提供的参考照片。外观随批次变化；本图不是规格书或 COA。';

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
      'Whole brown flaxseed supplied as a seed ingredient for milling, blending or further processing. The buying questions are cleanliness, purity, moisture and the actual seed lot, not color alone.',
    summaryZh:
      '以整粒形式供应的棕色亚麻籽，可用于研磨、复配或进一步加工。采购时要确认清理、纯度、水分和实际批次，颜色本身不能代替规格。',
    description:
      'Brown flaxseed for milling, blending and ingredient evaluation. Confirm cleaning, purity, moisture and whether the seed is sold whole or further processed.',
    processNote:
      'The listed process is cleaning and sorting. Whether the lot is further milled, heat-treated or packaged under a modified atmosphere must be confirmed for the actual supply route.',
    processNoteZh:
      '当前列出的工艺是清理和分选。这批原料是否还要研磨、热处理或采用气调包装，要按实际供应路线确认。',
    buyerNotes: [
      'Brown and golden flaxseed are color identities, not complete specifications. Ask for the seed lot, cleaning standard, moisture and foreign-material control before comparing price.',
      'If the product will be milled, confirm whether the buyer or the supplier performs that step; whole-seed and powder specifications are not interchangeable.',
      'Do not treat color sorting as a contaminant or microbiology control. It addresses appearance only; request the analytical and lot records separately.',
    ],
    buyerNotesZh: [
      '棕色和黄金色是颜色身份，不是完整规格。比价前应确认批次、清理标准、水分和杂质控制。',
      '如果后续要研磨，要确认这一步由买方还是供应商完成；整粒和粉体的规格不能互换。',
      '不要把色选当成污染物或微生物控制；它只处理外观。分析项目和批次记录要单独索取。',
      '棕色籽的清理、去石和磁选记录应与批次绑定；颜色深不等于水分、杂质或霉菌风险可以被忽略。',
      '如果买方用棕色籽做可见颗粒产品，颜色均匀性和留样标准要写入验收，不要只用目数或含油量代替。',
    ],
    applications: ['Milling', 'Ingredient blending', 'Further processing'],
    applicationsZh: ['研磨', '原料复配', '进一步加工'],
    relatedSlugs: ['golden-flaxseed', 'flaxseed-kernel', 'full-fat-flaxseed-powder'],
    image: {
      src: '/images/products/brown-flaxseed.webp',
      alt: 'Brown flaxseed macro reference sample',
      altZh: '棕色亚麻籽微距参考样品',
      width: 1000,
      height: 1000,
      caption: 'Reference photograph of brown flaxseed supplied by DINWEYS. color varies by lot; this image is not a specification or COA.',
      captionZh: 'DINWEYS 提供的棕色亚麻籽参考照片。颜色随批次变化；本图不是规格书或 COA。',
    },
    status: 'core',
    supplyStatus: 'in-house',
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
      'Whole golden flaxseed with a lighter seed coat, supplied for milling, blending or further processing. color is a visual identity; the specification still depends on the lot and the process.',
    summaryZh:
      '以整粒形式供应的黄金亚麻籽，种皮颜色较浅，可用于研磨、复配或进一步加工。颜色是外观身份，规格仍取决于批次和工艺。',
    description:
      'Golden flaxseed for milling, blending and ingredient evaluation. Confirm cleaning, purity, moisture, color consistency and whole-seed or milled use.',
    processNote:
      'The listed process is cleaning and sorting. color sorting, milling, heat treatment and packaging are separate steps that should be stated in the actual product specification.',
    processNoteZh:
      '当前列出的工艺是清理和分选。色选、研磨、热处理和包装是另外的步骤，应在实际产品规格中分别说明。',
    buyerNotes: [
      'Golden flaxseed is often chosen for visual reasons, but appearance does not replace the analytical specification. Ask how color consistency is controlled and whether the lot is color-sorted.',
      'If the product is intended for a light-colored food or pet food application, confirm the color and particle appearance on a real sample, not from a stock photograph.',
      'Record the color-sorting reject stream and retained sample. A lighter appearance does not establish lower pesticide, mycotoxin or microbial risk.',
    ],
    buyerNotesZh: [
      '黄金亚麻籽常因外观被选择，但外观不能替代检测规格。要确认颜色一致性如何控制、批次是否经过色选。',
      '如果用于浅色食品或宠物食品，应在真实样品上确认颜色和颗粒外观，不能只看图库照片。',
      '记录色选剔除流和留样。颜色较浅不等于农药、真菌毒素或微生物风险更低。',
      '黄金籽的浅色外观可能影响可见产品，但不能替代含油量、水分和污染物检测；比价时要用同一分析基准。',
      '如果买方要求浅色成品，应同时确认色选剔除流、批次留样和成品颜色验收，不要只凭目录图片下单。',
    ],
    applications: ['Milling', 'Light-colored formulations', 'Further processing'],
    applicationsZh: ['研磨', '浅色配方', '进一步加工'],
    relatedSlugs: ['brown-flaxseed', 'flaxseed-kernel', 'full-fat-flaxseed-powder'],
    image: {
      src: '/images/products/golden-flaxseed.webp',
      alt: 'Golden flaxseed macro reference sample',
      altZh: '黄金亚麻籽微距参考样品',
      width: 800,
      height: 800,
      caption: 'Reference photograph of golden flaxseed supplied by DINWEYS. color varies by lot; this image is not a specification or COA.',
      captionZh: 'DINWEYS 提供的黄金亚麻籽参考照片。颜色随批次变化；本图不是规格书或 COA。',
    },
    status: 'core',
    supplyStatus: 'in-house',
  },
  {
    slug: 'flaxseed-powder-40-mesh',
    name: '40 Mesh Flaxseed Powder',
    nameZh: '40目亚麻籽粉',
    form: 'Powder',
    formZh: '粉体',
    process: 'Whole-seed milling and screen classification; 40 mesh',
    processZh: '整粒研磨与筛分分级；40 目',
    mesh: '40 mesh',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'A full-fat flaxseed powder milled from whole seed to a 40 mesh screen. The natural seed oil remains in the powder; no prior oil extraction or defatting step is part of this identity. The coarser granulation can suit a dry blend that prefers a larger particle, while the sieve method, particle distribution and lot data still control acceptance.',
    summaryZh:
      '以整粒亚麻籽直接研磨到 40 目筛网的全脂粉。天然籽油保留在粉中，这个身份不包含预先提油或脱脂步骤。较粗的粒度适合希望颗粒感更大的干混体系；筛分方法、粒度分布和批次数据仍决定验收。',
    description:
      'Full-fat 40 mesh flaxseed powder milled from whole seed. Natural oil is retained; confirm sieve distribution, moisture, oxidation and the lot COA.',
    processNote:
      'The identity is full-fat whole-seed powder at 40 mesh: cleaning, whole-seed milling, screen classification and packing. No prior oil extraction or defatting belongs to this route. The sieve stack, particle-size distribution, cooling or holding step and packing condition are stated in the specification; the lot COA controls the actual shipment.',
    processNoteZh:
      '这个身份是 40 目全脂整粒粉：清理、整粒研磨、筛分分级和包装。该路线不包含预先提油或脱脂。筛组、粒度分布、冷却或暂存步骤以及包装条件写入规格书；实际发货以批次 COA 为准。',
    buyerNotes: [
      'Mesh is a screen reference, not a full particle-size distribution. Ask for the sieve method and the share of material passing or retained on the stated screen.',
      'A coarser powder can behave differently in mixing and hydration from an 80 or 120 mesh product. Compare the form on the actual process, not by mesh number alone.',
    ],
    buyerNotesZh: [
      '目数是一个筛网口径，不等同于完整粒度分布。应索取筛分方法和通过/保留比例。',
      '较粗粉在混合和吸水上的表现可能与 80 目或 120 目不同，要按实际工艺比较，不能只看目数。',
      '40 目粗颗粒可能在混合机死角、溜槽和袋底富集；取样和清线计划要覆盖这些位置。',
      '如果下游还要继续研磨，40 目不是最终粉体身份；应把研磨步骤和最终目数写进同一份规格。',
      '40 目粉的报价应说明是否含筛上物回磨；回磨比例会改变成率和批次一致性。',
    ],
    applications: ['Dry pet food', 'Food-grade dry blends', 'Applications needing a coarser powder'],
    applicationsZh: ['干性宠物食品', '食品级干混', '需要较粗粉体的应用'],
    relatedSlugs: ['full-fat-flaxseed-powder', 'flaxseed-powder-80-mesh', 'flaxseed-powder-120-mesh'],
    image: {
      src: '/images/products/flaxseed-powder-40-mesh.webp',
      alt: 'Flaxseed powder, 40 mesh reference sample',
      altZh: '40 目亚麻籽粉参考样品',
      width: 1200,
      height: 1200,
      caption: PRODUCT_IMAGE_CAPTION,
      captionZh: PRODUCT_IMAGE_CAPTION_ZH,
    },
    status: 'core',
    supplyStatus: 'in-house',
  },
  {
    slug: 'flaxseed-powder-80-mesh',
    name: '80 Mesh Flaxseed Powder',
    nameZh: '80目亚麻籽粉',
    form: 'Powder',
    formZh: '粉体',
    process: 'Whole-seed milling and screen classification; 80 mesh',
    processZh: '整粒研磨与筛分分级；80 目',
    mesh: '80 mesh',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'A full-fat flaxseed powder milled from whole seed to an 80 mesh screen. The natural seed oil remains in the powder; no prior oil extraction or defatting step is part of this identity. It sits between the coarser 40 mesh and the finer 120 mesh products, so the sieve stack and particle distribution matter as much as the nominal mesh.',
    summaryZh:
      '以整粒亚麻籽直接研磨到 80 目筛网的全脂粉。天然籽油保留在粉中，这个身份不包含预先提油或脱脂步骤。它介于较粗的 40 目和较细的 120 目之间，因此筛组和粒度分布与名义目数同样重要。',
    description:
      'Full-fat 80 mesh flaxseed powder milled from whole seed. Natural oil is retained; confirm sieve stack, particle distribution, moisture and oxidation.',
    processNote:
      'The identity is full-fat whole-seed powder at 80 mesh: cleaning, whole-seed milling, screen classification and packing. No prior oil extraction or defatting belongs to this route. Two powders can both be called “80 mesh” while their fine and coarse ends differ; the specification states the sieve stack, sample preparation and particle-size distribution, and the lot COA controls the actual shipment.',
    processNoteZh:
      '这个身份是 80 目全脂整粒粉：清理、整粒研磨、筛分分级和包装。该路线不包含预先提油或脱脂。两个批次都可能叫“80 目”，但细端和粗端不同；规格书写明筛组、样品制备和粒度分布，实际发货以批次 COA 为准。',
    buyerNotes: [
      'Do not choose 80 mesh simply because it is “in the middle”. Compare the dispersion, dusting and oil exposure against the actual mixing or baking step.',
      'Ask whether the powder is sieved after milling and how the oversize fraction is handled; that answer affects yield and consistency.',
    ],
    buyerNotesZh: [
      '不要因为 80 目“在中间”就直接选择。应结合实际混合或烘焙步骤比较分散性、扬尘和油脂暴露。',
      '要确认研磨后是否筛分、筛上物如何处理；这会影响到成率和批次一致性。',
      '80 目筛分报告应与生产批样绑定；手筛样只能说明实验室条件，不能代替交付批次。',
      '如果配方含液体或高剪切步骤，先确认细粉的润湿和分散行为，再决定是否改用 120 目。',
      '80 目粉的报价应说明筛上物是回磨、降级还是另售；不同处理会改变交付粒度。',
    ],
    applications: ['Dry pet food', 'Food-grade dry blends', 'General powder applications'],
    applicationsZh: ['干性宠物食品', '食品级干混', '通用粉体应用'],
    relatedSlugs: ['full-fat-flaxseed-powder', 'flaxseed-powder-40-mesh', 'flaxseed-powder-120-mesh'],
    image: {
      src: '/images/products/flaxseed-powder-80-mesh.webp',
      alt: 'Flaxseed powder, 80 mesh reference sample in a black bowl',
      altZh: '黑色碗中的 80 目亚麻籽粉参考样品',
      width: 622,
      height: 705,
      caption: PRODUCT_IMAGE_CAPTION,
      captionZh: PRODUCT_IMAGE_CAPTION_ZH,
    },
    status: 'core',
    supplyStatus: 'in-house',
  },
  {
    slug: 'flaxseed-powder-120-mesh',
    name: '120 Mesh Flaxseed Powder',
    nameZh: '120目亚麻籽粉',
    form: 'Powder',
    formZh: '粉体',
    process: 'Whole-seed milling and screen classification; 120 mesh',
    processZh: '整粒研磨与筛分分级；120 目',
    mesh: '120 mesh',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'A full-fat flaxseed powder milled from whole seed to a 120 mesh screen. The natural seed oil remains in the powder; no prior oil extraction or defatting step is part of this identity. Finer particles can improve dispersion but may increase dusting and oxidation exposure, so the packaging barrier and holding time belong to the same specification.',
    summaryZh:
      '以整粒亚麻籽直接研磨到 120 目筛网的全脂粉。天然籽油保留在粉中，这个身份不包含预先提油或脱脂步骤。更细的颗粒可能改善分散，也可能增加扬尘和氧化暴露，因此包装阻隔和暂存时间属于同一份规格。',
    description:
      'Full-fat 120 mesh flaxseed powder milled from whole seed. Natural oil is retained; confirm sieve distribution, dust control, oxidation and packing.',
    processNote:
      'The identity is full-fat whole-seed powder at 120 mesh: cleaning, whole-seed milling, screen classification and packing. No prior oil extraction or defatting belongs to this route. Finer milling increases surface area, so cooling, holding time, the oxidation sampling point and the packaging barrier are stated with the sieve specification; the lot COA controls the actual shipment.',
    processNoteZh:
      '这个身份是 120 目全脂整粒粉：清理、整粒研磨、筛分分级和包装。该路线不包含预先提油或脱脂。更细的研磨增加比表面积，因此冷却、暂存时间、氧化指标取样点和包装阻隔与筛分规格一起写明；实际发货以批次 COA 为准。',
    buyerNotes: [
      'Finer is not automatically better. Check whether the process can handle the dusting, flow and hydration behavior of a 120 mesh powder before choosing it over 80 mesh.',
      'Because the surface area is higher, the packaging and storage proposal matter as much as the mesh number. Ask how the powder is protected after milling.',
    ],
    buyerNotesZh: [
      '更细不一定更好。选择 120 目前，要确认工艺能否处理它的扬尘、流动和吸水行为。',
      '比表面积更高，包装和储存方案与目数同样重要。要问清研磨后如何保护粉体。',
      '120 目粉的包装阻隔、顶空和暂存时间应与细粉比例一起确认；不能只看筛分通过率。',
      '如果产线没有细粉除尘和清线程序，先比较 80 目可能比直接选 120 目更稳妥。',
      '120 目粉的报价应区分筛分样与生产批样；用实验室手筛样报出的通过率不能直接作为交付承诺。',
    ],
    applications: ['Fine dry blends', 'Food-grade powder applications', 'Coatings or suspensions where dispersion matters'],
    applicationsZh: ['精细干混', '食品级粉体应用', '重视分散性的包覆或悬浮体系'],
    relatedSlugs: ['full-fat-flaxseed-powder', 'flaxseed-powder-40-mesh', 'flaxseed-powder-80-mesh'],
    image: {
      src: '/images/products/flaxseed-powder-120-mesh.webp',
      alt: 'Hand holding a 120 mesh flaxseed powder sample',
      altZh: '手持 120 目亚麻籽粉参考样品',
      width: 1200,
      height: 1200,
      caption: PRODUCT_IMAGE_CAPTION,
      captionZh: PRODUCT_IMAGE_CAPTION_ZH,
    },
    status: 'core',
    supplyStatus: 'in-house',
  },
  {
    slug: 'flaxseed-hulls',
    name: 'Flaxseed Hulls',
    nameZh: '亚麻籽皮',
    form: 'Hulls',
    formZh: '皮壳',
    process: 'Hull separation; route declared in the specification',
    processZh: '皮壳分离；路线在规格书中声明',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'The hull or seed-coat fraction separated from flaxseed. fiber, purity, particle size and foreign-material control are the relevant questions; the separation route and exact fraction must be confirmed.',
    summaryZh:
      '从亚麻籽中分离出的皮壳部分。纤维、纯度、粒度和杂质控制是关键问题；分离方式和最终交付的准确部位必须确认。',
    description:
      'Flaxseed hulls for fiber-focused pet food and food-grade use. Confirm the separation route, fiber, purity, particle size and foreign material.',
    processNote:
      'Hulls are a separated fraction, not whole seed. The supplier should state whether the material is a pure hull fraction or a partly separated stream and how the separation is controlled.',
    processNoteZh:
      '亚麻籽皮是分离组分，不是整粒种子。供应商应说明是纯皮壳还是部分分离物料，以及分离过程如何控制。',
    buyerNotes: [
      'Ask what remains attached to the hull. A fraction that still carries kernel is not the same ingredient as a clean seed coat, even if both are called flaxseed hulls.',
      'fiber is the headline value, but particle size and foreign material decide whether the material can be handled in the buyer’s line.',
    ],
    buyerNotesZh: [
      '要问清皮壳上还附着什么。夹带籽仁的组分与干净种皮不是同一种原料，即使都叫亚麻籽皮。',
      '纤维是最显眼的指标，但粒度和杂质决定它能否进入买方的生产线。',
    ],
    applications: ['fiber-focused pet food', 'Food-grade fiber blends', 'Further processing'],
    applicationsZh: ['纤维型宠物食品', '食品级纤维复配', '进一步加工'],
    relatedSlugs: ['flaxseed-hull-powder', 'flaxseed-gum', 'flaxseed-kernel'],
    image: {
      src: '/images/products/flaxseed-hulls-dish.webp',
      alt: 'Flaxseed hulls reference sample in a clear dish',
      altZh: '透明浅盘中的亚麻籽壳参考样品',
      width: 1200,
      height: 933,
      caption: 'Reference photograph of flaxseed hulls supplied by DINWEYS. The branded card was cropped out; appearance varies by lot, and this image is not a specification or COA.',
      captionZh: 'DINWEYS 提供的亚麻籽壳参考照片。品牌卡片已裁除；外观随批次变化，本图不是规格书或 COA。',
    },
    status: 'core',
    supplyStatus: 'in-house',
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
    relatedSlugs: ['flaxseed-oil', 'flaxseed-powder-40-mesh', 'full-fat-flaxseed-powder'],
    image: {
      src: '/images/products/flaxseed-cake.webp',
      alt: 'Flaxseed press cake after oil extraction',
      altZh: '压榨后的亚麻籽饼',
      width: 1100,
      height: 1100,
      caption: PRODUCT_IMAGE_CAPTION,
      captionZh: PRODUCT_IMAGE_CAPTION_ZH,
    },
    status: 'core',
    supplyStatus: 'in-house',
  },
  {
    slug: 'flaxseed-oil',
    name: 'Flaxseed Oil',
    nameZh: '亚麻籽油',
    form: 'Oil',
    formZh: '油脂',
    process: 'Mechanical pressing and filtration; refined status declared in the specification',
    processZh: '机械压榨与过滤；精炼状态在规格书中声明',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'Oil separated from flaxseed. The buying questions are the extraction route, refining status, fatty-acid profile and oxidation indicators. Food or feed use must match the actual grade and destination rules.',
    summaryZh:
      '从亚麻籽中分离出的油脂。采购时要确认提取方式、精炼状态、脂肪酸组成和氧化指标；食品或饲料用途必须与实际等级及目的国规则匹配。',
    description:
      'Flaxseed oil for pet food and food-grade use. Confirm the extraction route, refining status, fatty-acid profile, peroxide value and acid value.',
    processNote:
      'The product identity is mechanically pressed and filtered flaxseed oil; the specification declares the refined status, acid value, peroxide value and moisture. A crude or solvent-extracted route is a different product identity and must not be inferred from this page. The lot COA controls the actual shipment.',
    processNoteZh:
      '这个身份是机械压榨并过滤的亚麻籽油；规格书声明精炼状态、酸价、过氧化值和水分。原油或溶剂提取路线属于不同产品身份，不能从本页推断。实际发货以批次 COA 为准。',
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
    relatedSlugs: ['flaxseed-kernel-oil', 'flaxseed-cake', 'flaxseed-kernel'],
    image: {
      src: '/images/products/flaxseed-oil.webp',
      alt: 'Flaxseed oil being poured, serving reference photograph',
      altZh: '亚麻籽油倾倒参考照片',
      width: 800,
      height: 748,
      caption: 'Reference photograph supplied by DINWEYS. Not a lot photograph, specification or COA.',
      captionZh: 'DINWEYS 提供的参考照片。不是批次照片、规格书或 COA。',
    },
    status: 'core',
    supplyStatus: 'in-house',
  },
  {
    slug: 'flaxseed-gum',
    name: 'Flaxseed Gum',
    nameZh: '亚麻籽胶',
    form: 'Gum',
    formZh: '胶质',
    process: 'Mucilage extraction; route declared in the specification',
    processZh: '黏液质提取；路线在规格书中声明',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'A gum or mucilage fraction separated from flaxseed. Purity, viscosity, microbiology and the extraction route are product-specific; a generic “flaxseed gum” description is not enough for a technical evaluation.',
    summaryZh:
      '从亚麻籽中分离出的胶质或黏液质组分。纯度、黏度、微生物和提取路线都随产品而变，仅写“亚麻籽胶”不足以支持技术评估。',
    description:
      'Flaxseed gum for pet food and food-grade use. Confirm the extraction route, purity, viscosity method, microbiology and intended functional use.',
    processNote:
      'Extraction and purification determine functional behavior. The supplier should document the route, the specification and the intended use before the product is presented as a standard offering.',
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
    relatedSlugs: ['flaxseed-hulls', 'flaxseed-hull-powder', 'flaxseed-kernel'],
    image: {
      src: '/images/products/flaxseed-gum.webp',
      alt: 'Flaxseed gum reference sample, Grade A',
      altZh: 'A 级亚麻籽胶参考样品',
      width: 1200,
      height: 1200,
      caption: `${PRODUCT_IMAGE_CAPTION} Grade A refers to the sample shown, not to an unverified certificate.`,
      captionZh: `${PRODUCT_IMAGE_CAPTION_ZH} A 级指图中样品，不代表未经核验的证书。`,
    },
    status: 'core',
    supplyStatus: 'in-house',
  },
  {
    slug: 'flaxseed-kernel',
    name: 'Flaxseed Kernel',
    nameZh: '亚麻籽仁',
    form: 'Dehulled kernel fraction',
    formZh: '脱壳籽仁组分',
    process: 'Dehulling and kernel separation; route declared in the specification',
    processZh: '脱壳与籽仁分离；路线在规格书中声明',
    startingFraction: 'Flaxseed kernel separated from the seed coat',
    startingFractionZh: '从种皮中分离出的亚麻籽仁',
    grades: ['Pet food ingredient evaluation', 'Food-grade path subject to specification'],
    gradesZh: ['宠物食品配料评估', '食品级路径按规格确认'],
    summary:
      'The kernel fraction obtained by dehulling and separating flaxseed. It is not whole seed or hull, and its oil content, residual hull material and separation yield must be specified for the actual route.',
    summaryZh:
      '亚麻籽脱壳分离后得到的籽仁组分，不是整粒，也不是皮壳。油含量、残留皮壳和分离得率必须按实际路线写入规格。',
    description:
      'Flaxseed kernel fraction for food and pet-food development. Confirm dehulling, oil content, moisture, purity and the actual separation route.',
    processNote:
      'Kernel identity comes from dehulling and separation. The supplier should state whether the delivered material is a clean kernel fraction, a partly dehulled stream or a screened fraction, how hull carry-over is controlled, and whether the kernel is sold as a fraction or pressed for oil.',
    processNoteZh:
      '籽仁身份由脱壳和分离定义。供应商应说明交付物是洁净籽仁、部分脱壳物料还是筛分组分，残留皮壳如何控制，以及籽仁是直接作为组分销售还是进入压榨取油。',
    buyerNotes: [
      'Ask for the dehulling and separation route before comparing price. A kernel fraction with residual seed coat is not the same material as a clean kernel stream, even when both are called flaxseed kernel.',
      'Oil content, damaged or imperfect kernels and moisture determine both storage behavior and the value of the fraction. Define these on the actual lot and keep the fraction linked to its seed input.',
    ],
    buyerNotesZh: [
      '比价前先确认脱壳和分离路线。夹带种皮的籽仁与洁净籽仁不是同一种物料，即使都叫亚麻籽仁。',
      '油含量、损伤/不完善粒和水分同时影响储存表现与组分价值。应在这批物料上定义这些项目，并保留其与原料籽批次的关联。',
    ],
    applications: [
      'Kernel pressing trials',
      'Fraction-based ingredient development',
      'Pet food formulation evaluation',
    ],
    applicationsZh: ['籽仁压榨试验', '按组分开发原料', '宠物食品配方评估'],
    identityCaution:
      'This is not whole-seed flaxseed, whole-seed powder or the hull fraction. A kernel stream that still carries seed coat is a different identity, and a whole-seed specification does not automatically release kernel material.',
    identityCautionZh:
      '这是籽仁组分，不是整粒亚麻籽、整粒粉或皮壳组分。仍夹带种皮的籽仁物料是另一种身份；整粒规格也不能自动用于放行籽仁。',
    relatedSlugs: ['flaxseed-kernel-oil', 'flaxseed-hull-powder', 'full-fat-flaxseed-powder'],
    image: {
      src: '/images/products/flaxseed-kernel.webp',
      alt: 'Dehulled golden flaxseed kernel reference sample in a glass dish',
      altZh: '玻璃盘中的脱壳黄金亚麻籽仁参考样品',
      width: 1000,
      height: 1000,
      caption: 'Reference photograph of dehulled flaxseed kernel from the DINWEYS product library. color and kernel size vary by lot; this image is not a specification or COA.',
      captionZh: 'DINWEYS 产品库中的脱壳亚麻籽仁参考照片。颜色和籽仁大小随批次变化；本图不是规格书或 COA。',
    },
    specificationStatus: 'internal',
    status: 'extension',
    supplyStatus: 'in-house',
  },
  {
    slug: 'flaxseed-kernel-oil',
    name: 'Flaxseed Kernel Oil',
    nameZh: '亚麻籽仁油',
    form: 'Kernel-derived oil',
    formZh: '籽仁来源油脂',
    process: 'Kernel pressing or extraction; refining status to be declared',
    processZh: '籽仁压榨或提取；精炼状态须注明',
    startingFraction: 'Oil from the separated flaxseed kernel fraction',
    startingFractionZh: '由分离亚麻籽仁组分制取的油脂',
    grades: ['Pet food ingredient evaluation', 'Food-grade path subject to specification'],
    gradesZh: ['宠物食品配料评估', '食品级路径按规格确认'],
    summary:
      'An oil made from a separated flaxseed kernel fraction rather than the whole seed. The starting fraction, pressing or extraction route, refining status, alpha-linolenic acid and oxidation indicators define the identity.',
    summaryZh:
      '以分离亚麻籽仁组分为原料制取的油脂，不是整粒亚麻籽油。起始组分、压榨或提取路线、精炼状态、α-亚麻酸和氧化指标共同定义产品身份。',
    description:
      'Oil produced from a separated flaxseed kernel fraction. Confirm the starting kernel, extraction and refining route, ALA and oxidation state.',
    processNote:
      'Kernel oil is defined by both its starting fraction and its oil route. Whether the kernel is pressed, solvent-extracted, filtered or refined must be stated; the result should not be inferred from the general term “flaxseed oil”.',
    processNoteZh:
      '籽仁油同时由起始组分和油脂路线定义。籽仁是压榨、溶剂提取、过滤还是精炼，必须明确写出，不能从“亚麻籽油”这个统称反推。',
    buyerNotes: [
      'Kernel oil is a different product identity from whole-seed flaxseed oil. Ask for the kernel input, the extraction route and the refining status before comparing fatty-acid or oxidation data.',
      'Read acid value, peroxide value and alpha-linolenic acid together. A fatty-acid table does not describe the oxidation state of a particular oil lot.',
    ],
    buyerNotesZh: [
      '籽仁油与整粒亚麻籽油是不同产品身份。比较脂肪酸或氧化数据前，先确认籽仁原料、提取路线和精炼状态。',
      '酸价、过氧化值和 α-亚麻酸应一起看。脂肪酸表不能说明某一批油脂的氧化状态。',
    ],
    applications: [
      'Kernel-oil development',
      'Pet food oil blends subject to specification',
      'Food-grade oil evaluation',
    ],
    applicationsZh: ['籽仁油产品开发', '按规格评估的宠物食品油脂复配', '食品级油脂评估'],
    identityCaution:
      'This is not whole-seed flaxseed oil, and a kernel starting fraction must not be hidden behind a generic oil name. It is not interchangeable with seed, cake or powder, and its refining status is not implied by the route.',
    identityCautionZh:
      '这不是整粒亚麻籽油，不能用笼统的油品名称掩盖籽仁起始组分。它不能与整粒、饼或粉互换，精炼状态也不能由路线名称自动推定。',
    relatedSlugs: ['flaxseed-kernel', 'flaxseed-oil', 'flaxseed-cake'],
    specificationStatus: 'internal',
    status: 'extension',
    supplyStatus: 'in-house',
  },
  {
    slug: 'flaxseed-hull-powder',
    name: 'Flaxseed Hull Powder',
    nameZh: '亚麻籽壳粉',
    form: 'Milled hull fraction',
    formZh: '皮壳研磨粉体',
    process: 'Hull separation, drying and milling; 80 mesh internal control',
    processZh: '皮壳分离、干燥与研磨；80 目内控',
    startingFraction: 'Separated flaxseed hull fraction, then milled',
    startingFractionZh: '分离出的亚麻籽皮壳组分，再经研磨',
    grades: ['Pet food ingredient evaluation', 'Food-grade path subject to specification'],
    gradesZh: ['宠物食品配料评估', '食品级路径按规格确认'],
    summary:
      'A powder milled from the separated flaxseed hull fraction. It is neither whole-seed powder nor bulk hulls, and its fiber basis, hull purity, mesh, ash and foreign matter must be specified.',
    summaryZh:
      '以分离亚麻籽皮壳组分为原料研磨而成的粉体，既不是整粒粉，也不是散装皮壳。纤维基准、皮壳纯度、目数、灰分和杂质都必须写入规格。',
    description:
      'Milled powder from the separated flaxseed hull fraction. Confirm hull purity, fiber basis, mesh, ash and foreign matter before the actual release.',
    processNote:
      'Hull powder is defined by a separated hull input followed by drying and milling. The supplier should state the separation route, residual kernel material, target mesh and sieve method, because a milled hull stream is not the same product as the hull fraction it came from.',
    processNoteZh:
      '壳粉身份由“分离皮壳 + 干燥研磨”共同定义。供应商应说明分离方式、残留籽仁、目标目数和筛分方法；研磨后的皮壳粉与其原料皮壳不是同一交付产品。',
    buyerNotes: [
      'Ask whether the input is a clean hull stream or a partly separated fraction. Residual kernel changes fiber, oil and ash values, so the purity basis belongs in the specification.',
      'Mesh is a screen reference, not a complete particle-size distribution. Ask for the sieve method, oversize fraction and foreign-matter control on the actual powder.',
    ],
    buyerNotesZh: [
      '要确认原料是洁净皮壳还是部分分离组分。残留籽仁会改变纤维、油脂和灰分，因此纯度基准必须写入规格。',
      '目数是筛网口径，不等同于完整粒度分布。应索取实际粉体的筛分方法、筛上物比例和外来物控制。',
    ],
    applications: [
      'fiber-focused pet food trials',
      'Milled-fraction ingredient development',
      'Food-grade fiber evaluation subject to specification',
    ],
    applicationsZh: ['纤维型宠物食品试验', '研磨组分原料开发', '按规格评估的食品级纤维用途'],
    identityCaution:
      'This is not whole-seed flaxseed powder, a cake-derived powder or an unmilled hull stream. A hull fraction that carries kernel material has a different composition and must not be released against a clean hull-powder specification.',
    identityCautionZh:
      '这不是整粒亚麻籽粉、饼研磨粉，也不是未研磨的皮壳物料。夹带籽仁的皮壳组分组成不同，不能用洁净壳粉规格放行。',
    relatedSlugs: ['flaxseed-hulls', 'flaxseed-gum', 'flaxseed-kernel'],
    specificationStatus: 'internal',
    status: 'extension',
    supplyStatus: 'in-house',
  },
  {
    slug: 'full-fat-flaxseed-powder',
    name: 'Full-Fat Flaxseed Powder',
    nameZh: '亚麻籽全脂粉',
    form: 'Whole-seed powder family',
    formZh: '整粒研磨粉体家族',
    process: 'Whole-seed milling and mesh classification; 40 / 80 / 120 mesh variants',
    processZh: '整粒研磨与目数分级；40 / 80 / 120 目变体',
    mesh: '40 / 80 / 120 mesh variants',
    startingFraction: 'Whole flaxseed with natural oil retained',
    startingFractionZh: '保留天然油脂的整粒亚麻籽',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'A family page for full-fat flaxseed powders made by milling whole seed without prior oil extraction. The family is available in 40, 80 and 120 mesh variants; each variant’s own specification controls the actual release.',
    summaryZh:
      '由整粒亚麻籽直接研磨、未预先提油的全脂粉家族页。家族包含 40、80 和 120 目三个变体；实际放行由对应变体自己的规格书控制。',
    description:
      'Family page for full-fat flaxseed powder: whole-seed milling in 40, 80 and 120 mesh variants, each released against its own mesh specification.',
    processNote:
      'Full-fat means the natural oil of the whole seed remains in the powder; it does not mean cake-derived or partially defatted. This page defines the family only. The selected 40, 80 or 120 mesh product identity and its release specification define the delivered powder.',
    processNoteZh:
      '全脂指整粒种子中的天然油脂仍保留在粉中，不代表饼来源或部分脱脂。本页只定义家族；交付粉体由选定的 40、80 或 120 目产品身份及其放行规格书定义。',
    buyerNotes: [
      'Select the mesh first, then use the corresponding product and specification sheet. This family page is not a fourth powder identity and must not be quoted as a separate mesh.',
      'Confirm the whole-seed milling route and retained oil. A cake-derived or partially defatted powder belongs to a different product identity even if its particle size looks similar.',
    ],
    buyerNotesZh: [
      '先选目数，再进入对应产品页和规格书。本家族页不是第四种粉体身份，也不能当作另一个目数报价。',
      '确认整粒研磨路线和油脂保留。饼来源或部分脱脂粉即使粒度相近，也属于不同产品身份。',
    ],
    applications: [
      'Full-fat powder selection across 40 / 80 / 120 mesh',
      'Pet food formulation evaluation',
      'Food-grade application review',
    ],
    applicationsZh: ['40 / 80 / 120 目全脂粉选择', '宠物食品配方评估', '食品级应用评估'],
    identityCaution:
      'This family page is not a fourth powder SKU. It is also not a cake-derived, partially defatted or hull powder; those have different starting fractions and process histories. Only the selected mesh sheet can release a delivered variant.',
    identityCautionZh:
      '本家族页不是第四款粉体 SKU，也不是饼来源粉、部分脱脂粉或壳粉；这些身份的起始组分和工艺历史不同。只有选定的目数规格书可以放行对应变体。',
    relatedSlugs: [
      'flaxseed-powder-40-mesh',
      'flaxseed-powder-80-mesh',
      'flaxseed-powder-120-mesh',
    ],
    specificationStatus: 'mesh-controlled',
    status: 'family',
    supplyStatus: 'in-house',
  },

  {
    slug: 'flaxseed-cake-powder',
    name: 'Flaxseed Cake Powder',
    nameZh: '亚麻籽饼粉',
    form: 'Milled press-cake powder',
    formZh: '压榨饼研磨粉',
    process: 'Oil pressing; press cake; milling and sieving',
    processZh: '压榨取油；亚麻籽饼；研磨与筛分',
    startingFraction: 'Press cake remaining after mechanical flaxseed oil extraction',
    startingFractionZh: '亚麻籽机械压榨取油后剩余的饼',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'A flaxseed powder made by milling the press cake left after oil extraction. It is a cake-derived powder with residual oil, not whole-seed full-fat powder and not a defatted powder.',
    summaryZh:
      '亚麻籽压榨取油后，将剩余的亚麻籽饼研磨制成的粉。它是带残油的饼来源粉，不是整粒全脂粉，也不是脱脂粉。',
    description:
      'Flaxseed cake powder milled from the press cake after oil extraction. Confirm residual oil, particle size, moisture and the actual pressing route.',
    processNote:
      'The identity starts with mechanically pressed flaxseed cake. The cake is milled and screened into powder. Residual oil, particle size, moisture and the press route must be stated; a cake-derived powder is not the same as whole-seed full-fat powder. If the cake is further defatted before milling, the product belongs to the defatted powder identity instead.',
    processNoteZh:
      '这个身份从机械压榨后的亚麻籽饼开始，经研磨和筛分制成粉。必须说明残油、粒度、水分和压榨路线；饼来源粉不等于整粒全脂粉。如果饼在研磨前又经过脱脂，则应归入脱脂亚麻籽粉身份。',
    buyerNotes: [
      'Ask whether the input is press cake from a single pressing step and whether any defatting occurred before milling. The answer determines whether this is cake powder or defatted powder.',
      'Residual oil is the main commercial difference from defatted powder. Ask for the value, method and basis, then compare the powder on the same analytical basis rather than on the name alone.',
      'A cake-derived powder can have a different flow, oil exposure and dispersion behavior from whole-seed powder. Run a trial with the actual powder and packaging, not only a sieve certificate.',
    ],
    buyerNotesZh: [
      '先确认原料是否来自单次压榨的亚麻籽饼，以及研磨前是否又脱脂；这决定它是饼粉还是脱脂粉。',
      '残油是与脱脂粉的主要商业差异。应索取数值、方法和基准，再按同一分析口径比较，不能只看名称。',
      '饼来源粉的流动性、油脂暴露和分散行为可能不同于整粒粉。应使用实际粉体和包装做试验，不能只看筛分证明。',
    ],
    applications: ['Pet food powder blends', 'Food powder applications subject to specification', 'Further milling or blending'],
    applicationsZh: ['宠物食品粉体复配', '按规格评估的食品粉体应用', '进一步研磨或复配'],
    identityCaution:
      'This is not whole-seed full-fat flaxseed powder. It is also not defatted flaxseed powder unless a further defatting step is declared. The starting material is press cake, and residual oil is part of the identity.',
    identityCautionZh:
      '这不是整粒全脂亚麻籽粉；除非明确声明进一步脱脂，也不是脱脂亚麻籽粉。起始原料是压榨饼，残油属于产品身份的一部分。',
    relatedSlugs: ['defatted-flaxseed-powder', 'flaxseed-cake', 'full-fat-flaxseed-powder'],
    image: {
      src: '/images/products/flaxseed-cake-powder.webp',
      alt: 'Milled flaxseed cake powder from press cake',
      altZh: '压榨饼研磨后的亚麻籽饼粉',
      width: 1000,
      height: 1000,
      caption: PRODUCT_IMAGE_CAPTION,
      captionZh: PRODUCT_IMAGE_CAPTION_ZH,
    },
    specificationStatus: 'internal',
    status: 'core',
    supplyStatus: 'in-house',
  },
  {
    slug: 'defatted-flaxseed-powder',
    name: 'Defatted Flaxseed Powder',
    nameZh: '脱脂亚麻籽粉',
    form: 'Milled defatted press-cake powder',
    formZh: '脱脂饼研磨粉',
    process: 'Oil pressing and defined defatting; defatted cake; milling and sieving',
    processZh: '压榨取油与明确脱脂；脱脂饼；研磨与筛分',
    startingFraction: 'Defatted press cake from flaxseed oil extraction',
    startingFractionZh: '亚麻籽取油后经脱脂处理的饼',
    grades: ['Pet food ingredient', 'Food grade'],
    gradesZh: ['宠物食品配料', '食品级'],
    summary:
      'A flaxseed powder made by milling a defatted press cake. It is not whole-seed full-fat powder and not ordinary cake powder; the defatting route and residual oil must be declared.',
    summaryZh:
      '将脱脂后的亚麻籽饼研磨制成的粉。它不是整粒全脂粉，也不是普通饼粉；必须说明脱脂路线和残油。',
    description:
      'Defatted flaxseed powder milled from defatted press cake. Confirm the defatting route, residual oil, protein basis, particle size and lot evidence.',
    processNote:
      'The identity begins with a defatted press cake produced by a declared defatting route, then milling and screening. The route may involve additional pressing or another approved process; the actual route, residual oil and any process residue must be stated. Do not infer a low oil content from the product name.',
    processNoteZh:
      '这个身份从明确脱脂路线得到的亚麻籽饼开始，再经研磨和筛分。脱脂可能是进一步压榨或其他已批准工艺；实际路线、残油和过程残留必须说明。不能仅凭名称推断低油脂。',
    buyerNotes: [
      'Ask which defatting route was used and whether any solvent or processing aid remains relevant. The route is part of the product identity and the destination review.',
      'Compare residual oil and protein on the same basis. A defatted powder is not automatically a better food or feed ingredient; the application and complete formula still decide suitability.',
      'Confirm that the powder is milled from the defatted cake, not blended from whole-seed powder and a separate defatted stream.',
    ],
    buyerNotesZh: [
      '要确认采用哪种脱脂路线，以及是否有溶剂或加工助剂残留需要评估；路线属于产品身份和目的国审核的一部分。',
      '残油和蛋白应在同一基准上比较。脱脂粉不自动等于更好的食品或饲料原料，适用性仍由应用和完整配方决定。',
      '确认粉体是由脱脂饼研磨而成，不是整粒粉与另一股脱脂物料混合。',
    ],
    applications: ['Pet food powder blends', 'Food powder applications subject to specification', 'Low-residual-oil formulation trials'],
    applicationsZh: ['宠物食品粉体复配', '按规格评估的食品粉体应用', '低残油配方试验'],
    identityCaution:
      'This is not whole-seed full-fat powder and not ordinary cake powder. It is defined by a declared defatting route and a residual-oil specification, not by the word “defatted”.',
    identityCautionZh:
      '这不是整粒全脂粉，也不是普通饼粉。它由明确的脱脂路线和残油规格定义，不能只靠“脱脂”两个字。',
    relatedSlugs: ['flaxseed-cake-powder', 'flaxseed-cake', 'full-fat-flaxseed-powder'],
    image: {
      src: '/images/products/defatted-flaxseed-powder.webp',
      alt: 'Milled defatted flaxseed powder',
      altZh: '研磨后的脱脂亚麻籽粉',
      width: 1000,
      height: 1000,
      caption: PRODUCT_IMAGE_CAPTION,
      captionZh: PRODUCT_IMAGE_CAPTION_ZH,
    },
    specificationStatus: 'internal',
    status: 'core',
    supplyStatus: 'in-house',
  },
];

// Vector illustrations for identities without a real photograph.
// They are vector product visuals; they are not presented as
// evidence of a real lot, a specification or a COA.
const VECTOR_PRODUCT_IMAGES: Record<string, ProductImage> = {
  'flaxseed-kernel-oil': {
    src: '/images/products/flaxseed-kernel-oil-vector.webp',
    alt: 'Vector product visual of flaxseed kernel oil in an amber bottle',
    altZh: '亚麻籽仁油琥珀色瓶的说明性矢量图',
    width: 1000,
    height: 1000,
    caption: 'Vector product visual. The bottle and color are conceptual; confirm the actual oil, refining status and packaging.',
    captionZh: '说明性矢量图，不是产品照片或 COA。瓶型和颜色为概念表达；实际油脂、精炼状态和包装需确认。',
  },
  'flaxseed-hull-powder': {
    src: '/images/products/flaxseed-hull-powder-vector.webp',
    alt: 'Vector product visual of milled flaxseed hull powder with hull fragments',
    altZh: '带皮壳碎片的亚麻籽壳粉说明性矢量图',
    width: 1000,
    height: 1000,
    caption: 'Vector product visual. Hull color, fiber basis and particle size vary; confirm the delivered specification.',
    captionZh: '说明性矢量图，不是产品照片或 COA。皮壳颜色、纤维基准和粒度会变化；以实际交付规格为准。',
  },
  'full-fat-flaxseed-powder': {
    src: '/images/products/full-fat-flaxseed-powder-vector.webp',
    alt: 'Vector product visual of full-fat flaxseed powder with whole seeds and mesh marks',
    altZh: '带整粒籽和目数标记的亚麻籽全脂粉说明性矢量图',
    width: 1000,
    height: 1000,
    caption: 'Vector product visual. The selected 40, 80 or 120 mesh specification controls the delivered product.',
    captionZh: '说明性矢量图，不是产品照片或 COA。实际交付由选定的 40、80 或 120 目规格控制。',
  },
  'flaxseed-cake-powder': {
    src: '/images/products/flaxseed-cake-powder-vector.webp',
    alt: 'Vector product visual of press cake and milled flaxseed cake powder',
    altZh: '压榨饼和亚麻籽饼粉的说明性矢量图',
    width: 1000,
    height: 1000,
    caption: 'Vector product visual. Press-cake form and residual oil vary; confirm the actual route and specification.',
    captionZh: '说明性矢量图，不是产品照片或 COA。饼体形态和残油会变化；实际路线和规格需确认。',
  },
  'defatted-flaxseed-powder': {
    src: '/images/products/defatted-flaxseed-powder-vector.webp',
    alt: 'Vector product visual of defatted flaxseed powder in a labelled jar with press cake',
    altZh: '带压榨饼的脱脂亚麻籽粉罐装说明性矢量图',
    width: 1000,
    height: 1000,
    caption: 'Vector product visual. The defatting route and residual oil must be declared for the actual product.',
    captionZh: '说明性矢量图，不是产品照片或 COA。实际产品的脱脂路线和残油必须声明。',
  },
};

for (const product of PRODUCTS) {
  if (!product.image && VECTOR_PRODUCT_IMAGES[product.slug]) {
    product.image = VECTOR_PRODUCT_IMAGES[product.slug];
  }
}
