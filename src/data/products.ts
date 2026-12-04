export type Product = {
  slug: string;
  name: string;
  nameZh: string;
  form: string;
  process: string;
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
    slug: 'flaxseed-powder',
    name: 'Full-Fat Flaxseed Powder',
    nameZh: '全脂亚麻籽粉',
    form: 'Powder',
    process: 'Whole-seed grinding',
    summary:
      'A flaxseed ingredient made by milling whole flaxseed without removing the natural oil first. The form keeps the seed matrix and its oil together, which makes fat, moisture, particle size and oxidation control the central buying questions.',
    summaryZh:
      '整粒亚麻籽经清理和研磨得到的粉体，未预先去除天然油脂。产品把籽实基质与油脂保留在一起，因此脂肪、水分、粒度和氧化控制是采购时最需要确认的四件事。',
    description: 'Full-fat flaxseed powder for pet food manufacturing: whole-seed ground, natural oil retained, evaluated on fat, moisture, particle size and oxidation.',
    processNote:
      'The commercial definition is whole-seed grinding. Whether the seed is dehulled, heat-treated, cooled or sieved must be confirmed for the actual production route; those steps change the specification and the application fit.',
    processNoteZh:
      '商业定义是整粒研磨。原料是否去壳、是否热处理、如何冷却和筛分，都要按实际生产线确认；这些步骤会改变规格和适用场景。',
    buyerNotes: [
      'The easiest mistake with a full-fat powder is to compare it with a meal on protein alone. Because the natural oil remains, the fat figure and the oxidation history are part of the product identity, not side details.',
      "If a buyer needs a lower-oil solid, this is the wrong starting point. If the formula is designed around the seed's own oil, the useful specification is the one that describes how that oil is protected through grinding, cooling and packing.",
    ],
    buyerNotesZh: [
      '全脂粉最容易犯的比较错误，是拿蛋白数字去和粕类比。天然油脂还在粉里，脂肪和氧化历史就是产品身份的一部分，不是备注。',
      '如果配方需要的是低残油固体，这一类不是起点；如果配方本来就要保留亚麻籽自身的油脂，那么真正要看的，是研磨、冷却和包装过程中如何保护这部分油脂。',
    ],
    applications: ['Dry pet food', 'Pet treats and baked snacks', 'Formulations where the seed oil is retained'],
    applicationsZh: ['干性宠物食品', '宠物零食与烘焙', '希望保留亚麻籽天然油脂的配方'],
    status: 'core',
  },
  {
    slug: 'expeller-pressed-flaxseed-meal',
    name: 'Expeller-Pressed Flaxseed Meal',
    nameZh: '压榨亚麻籽粕',
    form: 'Meal',
    process: 'Mechanical pressing, then grinding',
    summary:
      'A meal produced after mechanical pressing removes part of the oil from flaxseed. The solid fraction is further broken or milled. Residual oil, protein, fibre and moisture are the first specification points to compare.',
    summaryZh:
      '亚麻籽经机械压榨分离部分油脂后，固体部分再经破碎或研磨形成的粕状原料。比较时先看残油、蛋白、纤维和水分，而不是只看“亚麻籽粕”这个名称。',
    description: 'Expeller-pressed flaxseed meal for pet food: a mechanically pressed, ground solid evaluated on residual oil, protein, fibre, moisture and pressing route.',
    processNote:
      '“Expeller-pressed” describes a mechanical route. It is not a synonym for solvent extraction, and the actual pressing and grinding sequence should be stated before the product is quoted.',
    processNoteZh:
      '“压榨”描述的是机械路线，不等同于溶剂提取。报价前应说明实际压榨和研磨顺序，不能用一个名称代替工艺。',
    buyerNotes: [
      'This is a pressed solid that has been ground, so the buyer should ask for both the pressing history and the grinding step. A cake that was never milled is a different physical product from a meal that was milled after pressing.',
      'Residual oil is the number that separates this form from a defatted meal, but it should be read with moisture and particle size. A low residual-oil figure does not by itself make the meal suitable for a given extrusion line.',
    ],
    buyerNotesZh: [
      '这是压榨后经过研磨的固体，采购时要同时问清压榨历史和研磨步骤。没有研磨的饼与压榨后再研磨的粕，是两个不同的物理产品。',
      '残油是它与脱脂粕区分的关键数字，但必须和水分、粒度一起看。残油低，并不自动说明它适合某条挤压生产线。',
    ],
    applications: ['Dry pet food', 'Baked treats', 'Formulations comparing residual oil and protein'],
    applicationsZh: ['干性宠物食品', '烘焙零食', '需要比较残油与蛋白的配方'],
    status: 'pending',
  },
  {
    slug: 'flaxseed-press-cake',
    name: 'Flaxseed Press Cake',
    nameZh: '亚麻籽压榨饼',
    form: 'Cake',
    process: 'Mechanical pressing',
    summary:
      'The solid cake left after mechanical oil extraction. It is a distinct physical form, not the same as a milled meal; the buyer should confirm cake size, residual oil, moisture and the next processing step.',
    summaryZh:
      '机械提油后留下的饼状固体，是一种独立的物理形态，不等同于研磨后的粕。采购时要确认饼体大小、残油、水分以及后续是否还要破碎或研磨。',
    description: 'Flaxseed press cake: the solid fraction left after mechanical oil extraction. Confirm cake size, residual oil, moisture and whether it is milled.',
    processNote:
      'Press cake is defined by the pressing step. If it is subsequently ground, the resulting product should be described as a meal rather than continuing to call it press cake.',
    processNoteZh:
      '压榨饼由压榨步骤定义；如果后续再破碎或研磨，产品名称应改为粕，不能继续用“压榨饼”描述最终交付形态。',
    buyerNotes: [
      'Press cake is a form, not a grade. Its value depends on whether the buyer can handle a cake, or whether the cake will be milled before use. That decision changes the packaging, the sampling and the specification.',
      'Do not assume a press cake is interchangeable with a meal just because both come from the same pressing line. The physical form and the downstream handling are different.',
    ],
    buyerNotesZh: [
      '压榨饼是一种形态，不是一个等级。它的价值取决于买方能否直接处理饼状物，还是会在使用前再研磨；这会改变包装、取样和规格。',
      '不要因为压榨饼和粕来自同一条压榨线，就认为两者可以互换。物理形态和下游处理方式不同。',
    ],
    applications: ['Further processing', 'Ruminant or other feed uses subject to market rules', 'Formulations that need a pressed solid'],
    applicationsZh: ['后续加工', '按目的国规则评估的其他饲料用途', '需要压榨固体的配方'],
    status: 'pending',
  },
  {
    slug: 'defatted-flaxseed-meal',
    name: 'Defatted Flaxseed Meal',
    nameZh: '脱脂亚麻籽粕',
    form: 'Meal',
    process: 'Defined defatting route',
    summary:
      'A flaxseed meal with oil removed by a defined route. The method is part of the product identity: mechanical pressing, solvent extraction and other routes are not interchangeable, and the route must be confirmed before the name is used.',
    summaryZh:
      '经明确脱脂工序处理后的亚麻籽粕。脱脂方法是产品身份的一部分：机械压榨、溶剂提取和其他路线不能互换，未确认前不得使用“溶剂提取”这一名称。',
    description: 'Defatted flaxseed meal for pet food: an oil-reduced ingredient whose defatting method, residual fat, protein and fibre must be confirmed before use.',
    processNote:
      '“Defatted” states that oil was removed; it does not state how. The supplier should document the method, the residual-fat target and any solvent-related controls before a buyer can evaluate the product.',
    processNoteZh:
      '“脱脂”只说明油被去除，没有说明用什么方法。供应商应先提供脱脂方式、残油目标和相关控制，采购方才能评估这个产品。',
    buyerNotes: [
      'The word “defatted” says what was removed, not how. A solvent-extracted meal and a mechanically pressed meal can both be described as defatted, but they are not the same product, and the difference belongs in the supplier’s written process description.',
      'Ask for the residual-fat target and the method before comparing protein. A protein figure from a solvent route cannot be used to price a mechanical route.',
    ],
    buyerNotesZh: [
      '“脱脂”说明去掉了油，却没有说明怎么去。溶剂提取和机械压榨都可以叫脱脂，但它们是不同产品；这个差别必须写进供应商的工艺说明。',
      '比较蛋白之前，先问残油目标和脱脂方法。溶剂路线的蛋白数字，不能拿来给机械压榨路线定价。',
    ],
    applications: ['Dry pet food', 'Formulations targeting lower residual oil', 'Applications where protein and fibre are the focus'],
    applicationsZh: ['干性宠物食品', '希望降低残油的配方', '以蛋白和纤维为主要考量的应用'],
    status: 'pending',
  },
  {
    slug: 'flaxseed-oil',
    name: 'Flaxseed Oil',
    nameZh: '亚麻籽油',
    form: 'Oil',
    process: 'Pressing or extraction; refining to be confirmed',
    summary:
      'Oil separated from flaxseed. The buying questions are the extraction route, refining status, fatty-acid profile and oxidation indicators. A food or feed use claim must be matched to the actual grade and destination rules.',
    summaryZh:
      '从亚麻籽中分离出的油脂。采购时要确认提取方式、是否精炼、脂肪酸组成和氧化指标；食品或饲料用途必须与实际等级及目的国规则匹配。',
    description: 'Flaxseed oil for industrial evaluation: confirm the extraction route, refining status, fatty-acid profile and oxidation indicators before comparing grades.',
    processNote:
      'The source does not confirm whether the oil is pressed, solvent-extracted, filtered or refined. Those steps should be stated per product rather than inferred from the word “flaxseed oil”.',
    processNoteZh:
      '现有资料没有确认油脂是压榨、溶剂提取、过滤还是精炼。应按实际产品说明这些步骤，不能从“亚麻籽油”这个名称反推。',
    buyerNotes: [
      'Oil is the product where refining status matters most. Crude, filtered and refined oils can share a fatty-acid profile while behaving differently in storage and application.',
      'For a technical evaluation, ask for peroxide value and acid value together with the extraction route. A fatty-acid table alone does not describe the oxidation state of the lot.',
    ],
    buyerNotesZh: [
      '油脂最需要确认的是精炼状态。原油、过滤油和精炼油可能有相近的脂肪酸组成，却在储存和应用中表现不同。',
      '技术评估要把过氧化值、酸价和提取方式放在一起看。只有脂肪酸表，不能说明这一批油的氧化状态。',
    ],
    applications: ['Formulations requiring a liquid oil', 'Further processing subject to specification', 'Other uses subject to destination rules'],
    applicationsZh: ['需要液态油脂的配方', '按规格进一步加工', '按目的国规则评估的其他用途'],
    status: 'pending',
  },
  {
    slug: 'flaxseed-hulls',
    name: 'Flaxseed Hulls',
    nameZh: '亚麻籽皮',
    form: 'Hulls',
    process: 'Hull separation; method to be confirmed',
    summary:
      'The hull or seed-coat fraction produced by separation. Fibre content, purity, particle size and foreign-material control are the relevant questions; the separation route and the exact fraction must be confirmed.',
    summaryZh:
      '亚麻籽经分离得到的皮壳部分。需要确认纤维、纯度、粒度和杂质控制，也要说明分离方式和最终交付的准确部位。',
    description: 'Flaxseed hulls: a separated seed-coat fraction evaluated on fibre, purity, particle size and foreign material. Confirm the separation route and fraction.',
    processNote:
      'Hulls are a fraction, not a whole-seed product. The supplier should state whether the material is a pure hull fraction or a partly separated stream and how the separation is controlled.',
    processNoteZh:
      '亚麻籽皮是一个分离组分，不是整粒产品。供应商应说明是纯皮壳还是部分分离物料，以及分离过程如何控制。',
    buyerNotes: [
      'Hulls are a separated fraction, so the first question is what exactly was separated and how pure the fraction is. A hull stream that still carries kernel is not the same ingredient as a clean seed coat.',
      'Fibre is the headline number, but particle size, foreign material and the separation method decide whether the material can be handled in the buyer’s process.',
    ],
    buyerNotesZh: [
      '亚麻籽皮是分离出来的组分，第一个问题是到底分离了什么、纯度如何。还夹带籽仁的皮壳流，和干净的种皮不是同一种原料。',
      '纤维是 headline 数字，但粒度、杂质和分离方式决定它能否进入买方的生产流程。',
    ],
    applications: ['Fibre-focused formulations', 'Further processing subject to specification', 'Other uses subject to destination rules'],
    applicationsZh: ['以纤维为重点的配方', '按规格进一步加工', '按目的国规则评估的其他用途'],
    status: 'pending',
  },
  {
    slug: 'flaxseed-gum',
    name: 'Flaxseed Gum',
    nameZh: '亚麻籽胶',
    form: 'Gum',
    process: 'Mucilage extraction; method to be confirmed',
    summary:
      'A gum or mucilage fraction separated from flaxseed. Purity, viscosity, microbiology and the extraction route are product-specific; a generic “flaxseed gum” description is not enough for a technical evaluation.',
    summaryZh:
      '从亚麻籽中分离出的胶质或黏液质组分。纯度、黏度、微生物和提取路线都随产品而变；仅写“亚麻籽胶”不足以支持技术评估。',
    description: 'Flaxseed gum: a mucilage fraction evaluated on purity, viscosity, microbiology and extraction route. A generic name is not a functional specification.',
    processNote:
      'Extraction and purification determine the functional behaviour. The supplier should document the route, the specification and the intended use before the product is presented as a standard offering.',
    processNoteZh:
      '提取和纯化决定胶质的功能表现。供应商应先说明路线、规格和预期用途，再把产品作为标准供应项介绍。',
    buyerNotes: [
      'Gum is a functional fraction, not a generic flaxseed powder. Viscosity, purity and microbiology are the specification, and they depend on how the mucilage was separated and purified.',
      'A buyer should not accept a viscosity number without the concentration, temperature and method used to measure it. Those conditions are part of the result.',
    ],
    buyerNotesZh: [
      '胶质是功能性组分，不是普通亚麻籽粉。黏度、纯度和微生物就是规格本身，取决于黏液质如何分离和纯化。',
      '黏度数字必须连同浓度、温度和测定方法一起看；脱离条件的一个黏度值，不能作为比较依据。',
    ],
    applications: ['Texture and viscosity studies', 'Formulations requiring a gum fraction', 'Other uses subject to destination rules'],
    applicationsZh: ['质构与黏度研究', '需要胶质组分的配方', '按目的国规则评估的其他用途'],
    status: 'pending',
  },
];
