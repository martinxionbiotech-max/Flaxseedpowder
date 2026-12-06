// One-line scope statement for each resource article. The purpose is to make
// the search intent of neighbouring articles explicit and to stop two notes in
// the same pillar from promising the same answer. The statements are editorial
// summaries, not product specifications or legal advice.

export type ArticleIntent = {
  answersEn: string;
  answersZh: string;
  notEn: string;
  notZh: string;
};

export const ARTICLE_INTENT: Record<string, ArticleIntent> = {
  'china-flaxseed-sourcing-guide': {
    answersEn: 'How a first-time buyer should sequence a China flaxseed sourcing project: product identity, supplier documents, samples, commercial terms and destination checks.',
    answersZh: '第一次从中国采购亚麻籽时，应按什么顺序推进：产品身份、供应商文件、样品、商务条款和目的国核对。',
    notEn: 'It is not a completed factory audit or a supplier approval; use the audit-questions and document-pack notes for those tasks.',
    notZh: '本文不是已完成的工厂审核或供应商批准；这些任务应使用工厂审核问题和文件包两篇。',
  },
  'china-flaxseed-supplier-checklist': {
    answersEn: 'Which questions and documents to request before a Chinese flaxseed supplier can be compared with another offer.',
    answersZh: '在比较两家中国亚麻籽供应商之前，应索取哪些问题和文件。',
    notEn: 'It does not score a supplier or verify a certificate; it gives the request list that starts the verification.',
    notZh: '本文不给供应商打分，也不核验证书；它只给出开始核验所需的索取清单。',
  },
  'expeller-pressed-vs-defatted-flaxseed-meal': {
    answersEn: 'How expeller pressing and additional defatting change residual oil, protein basis, handling and the questions a buyer should ask.',
    answersZh: '压榨与进一步脱脂如何改变残油、蛋白基准、处理方式，以及买方应问的问题。',
    notEn: 'It does not define a full-fat whole-seed powder; that identity is covered by the full-fat specification note.',
    notZh: '本文不定义全脂整粒粉；该身份由全脂粉规格一文说明。',
  },
  'flaxseed-cake-meal-oil-guide': {
    answersEn: 'The pillar view of the press route: how cake, meal and oil are separated and why they are not interchangeable purchases.',
    answersZh: '压榨路线的支柱说明：饼、粕和油如何分开，以及为什么不能当成同一种采购对象。',
    notEn: 'It is not a release sheet for a specific cake, meal or oil lot.',
    notZh: '本文不是某一批饼、粕或油的放行规格书。',
  },
  'flaxseed-contaminants-testing': {
    answersEn: 'Which contaminant groups a flaxseed buyer should consider testing, and how product form, use and destination change the test plan.',
    answersZh: '亚麻籽买方应考虑检测哪些污染物类别，以及产品形态、用途和目的国如何改变检测计划。',
    notEn: 'It does not report DINWEYS lot results or replace a destination-specific regulatory review.',
    notZh: '本文不报告 DINWEYS 批次结果，也不替代目的国法规审核。',
  },
  'flaxseed-factory-audit-questions': {
    answersEn: 'The questions to ask during a flaxseed factory audit, organised by receiving, process, quality, packing and traceability.',
    answersZh: '亚麻籽工厂审核时按接收、工艺、质量、包装和追溯组织的问题清单。',
    notEn: 'It is not a substitute for the buyer’s own audit or for the certificate scope review.',
    notZh: '本文不能替代买方自己的审核或证书范围核对。',
  },
  'flaxseed-fiber-in-pet-food': {
    answersEn: 'How flaxseed fiber behaves in a pet-food formula and what to measure before changing the fiber source or inclusion level.',
    answersZh: '亚麻籽纤维在宠物食品配方中的表现，以及改变纤维来源或添加量前应测量什么。',
    notEn: 'It does not provide a therapeutic claim, a universal inclusion rate or a guarantee of digestive benefit.',
    notZh: '本文不提供治疗声称、通用添加量或消化健康效果保证。',
  },
  'flaxseed-food-feed-grade-paths': {
    answersEn: 'How food, feed and food-additive paths differ for flaxseed, and which documents belong to each path.',
    answersZh: '亚麻籽的食品、饲料和食品添加剂路径有何不同，以及每条路径对应哪些文件。',
    notEn: 'It does not approve a product for a market or replace the importer’s regulatory review.',
    notZh: '本文不批准产品进入任何市场，也不替代进口商的法规审核。',
  },
  'flaxseed-for-pet-food-guide': {
    answersEn: 'The pillar view of form selection for pet food: whole seed, full-fat powder, cake-derived powder, oil and fiber fractions.',
    answersZh: '宠物食品原料形态选择的支柱说明：整粒、全脂粉、饼来源粉、油和纤维组分。',
    notEn: 'It is not a complete diet, a nutritional adequacy review or a universal inclusion rate.',
    notZh: '本文不是完整日粮、营养充足性审查或通用添加量。',
  },
  'flaxseed-fractions-guide': {
    answersEn: 'How to distinguish flaxseed hulls, hull powder, gum, kernel and kernel oil by starting fraction and separation route.',
    answersZh: '如何按起始组分和分离路线区分亚麻籽皮、壳粉、胶、籽仁和籽仁油。',
    notEn: 'It does not replace the product-specific specification for any one fraction.',
    notZh: '本文不替代任何一个组分自己的产品规格书。',
  },
  'flaxseed-gum-viscosity-grade': {
    answersEn: 'How to read a flaxseed gum viscosity value with concentration, temperature, hydration time and method, and what a grade name does not prove.',
    answersZh: '如何结合浓度、温度、水合时间和方法阅读亚麻籽胶黏度，以及等级名称不能证明什么。',
    notEn: 'It does not establish a food-additive approval or a permitted use level under GB 2760.',
    notZh: '本文不建立食品添加剂批准，也不确定 GB 2760 下的允许使用量。',
  },
  'flaxseed-hull-powder-vs-hulls': {
    answersEn: 'The difference between the separated hull fraction and a milled hull powder, including mesh, fiber basis and residual kernel.',
    answersZh: '分离皮壳与研磨壳粉的区别，包括目数、纤维基准和残留籽仁。',
    notEn: 'It is not a whole-seed powder comparison or a complete particle-size specification.',
    notZh: '本文不是整粒粉比较，也不是完整粒度规格。',
  },
  'flaxseed-hulls-fiber-specification': {
    answersEn: 'How to specify fiber in a flaxseed hull stream: method, basis, purity and the difference between a hull fraction and a powder.',
    answersZh: '如何规定亚麻籽皮壳物料的纤维：方法、基准、纯度，以及皮壳组分与粉体的区别。',
    notEn: 'It does not set a universal fiber number or replace the delivered-fraction test.',
    notZh: '本文不设定通用纤维数值，也不替代交付组分的检测。',
  },
  'flaxseed-in-cat-food-formulation': {
    answersEn: 'Formulation and process questions specific to adding flaxseed ingredients to cat food.',
    answersZh: '在猫粮中添加亚麻籽原料时，配方和工艺上特有的问题。',
    notEn: 'It does not apply dog-food assumptions to cats or provide a therapeutic claim.',
    notZh: '本文不把狗粮假设套用到猫，也不提供治疗声称。',
  },
  'flaxseed-in-dog-food-formulation': {
    answersEn: 'Formulation and process questions specific to adding flaxseed ingredients to dog food.',
    answersZh: '在狗粮中添加亚麻籽原料时，配方和工艺上特有的问题。',
    notEn: 'It does not apply cat-food assumptions to dogs or provide a universal inclusion rate.',
    notZh: '本文不把猫粮假设套用到狗，也不提供通用添加量。',
  },
  'flaxseed-kernel-oil-vs-seed-oil': {
    answersEn: 'Why kernel oil and whole-seed oil are different identities, and how starting fraction, pressing and refining status change the comparison.',
    answersZh: '为什么籽仁油与整粒油是不同身份，以及起始组分、压榨和精炼状态如何改变比较。',
    notEn: 'It does not establish that one oil is nutritionally superior or that the refining statuses are equivalent.',
    notZh: '本文不认定某一种油营养更优，也不认为两者的精炼状态等同。',
  },
  'flaxseed-kernel-vs-whole-seed': {
    answersEn: 'How dehulled kernel differs from whole seed in composition, residual hull, oil content and handling.',
    answersZh: '脱壳籽仁在组成、残留皮壳、含油量和处理方式上与整粒籽的区别。',
    notEn: 'It does not define a kernel-oil specification or a whole-seed powder specification.',
    notZh: '本文不定义籽仁油规格，也不定义整粒粉规格。',
  },
  'flaxseed-moq-packaging-lead-time': {
    answersEn: 'How MOQ, packaging and lead time are built for a flaxseed order, and which commercial assumptions belong in the quotation.',
    answersZh: '亚麻籽订单的 MOQ、包装和交期如何构成，以及哪些商务假设应写进报价。',
    notEn: 'It does not guarantee a stock level, a fixed lead time or a price.',
    notZh: '本文不保证库存、固定交期或价格。',
  },
  'flaxseed-oil-av-pv-ala': {
    answersEn: 'How acid value, peroxide value and alpha-linolenic acid describe different aspects of flaxseed oil quality.',
    answersZh: '酸价、过氧化值和 α-亚麻酸分别描述亚麻籽油质量的哪些方面。',
    notEn: 'It does not predict shelf life from a single number or replace a lot COA.',
    notZh: '本文不根据单一数字预测保质期，也不替代批次 COA。',
  },
  'flaxseed-oil-storage-packaging': {
    answersEn: 'How light, oxygen, heat, headspace and closure choice affect flaxseed oil storage and packaging.',
    answersZh: '光照、氧气、热量、顶空和封口选择如何影响亚麻籽油储存与包装。',
    notEn: 'It is not a shelf-life guarantee or a substitute for a stability study on the actual pack.',
    notZh: '本文不是保质期保证，也不替代实际包装的稳定性研究。',
  },
  'flaxseed-oil-vs-ground-flaxseed-in-pet-food': {
    answersEn: 'How to choose between flaxseed oil and ground full-fat flaxseed when the formula needs oil, fiber, bulk or a combination.',
    answersZh: '当配方需要油脂、纤维、体积或组合时，如何在亚麻籽油与研磨全脂籽之间选择。',
    notEn: 'It does not provide a universal inclusion rate or a therapeutic benefit claim.',
    notZh: '本文不提供通用添加量或治疗功效声称。',
  },
  'flaxseed-powder-flow-dust-dispersion': {
    answersEn: 'How particle size, bulk density, dust and static affect flaxseed powder flow, dispersion and clean-down on a production line.',
    answersZh: '粒度、堆积密度、扬尘和静电如何影响亚麻籽粉在产线上的流动、分散和清线。',
    notEn: 'It does not choose a mesh for the buyer; mesh selection is a separate decision note.',
    notZh: '本文不替买方选定目数；目数选择是另一篇决策文章。',
  },
  'flaxseed-powder-guide': {
    answersEn: 'The pillar view of flaxseed powder: identity, full-fat versus cake-derived versus defatted, mesh, analytical basis and storage.',
    answersZh: '亚麻籽粉的支柱说明：身份、全脂/饼来源/脱脂、目数、分析基准和储存。',
    notEn: 'It is not a product-specific release sheet or a lot COA.',
    notZh: '本文不是某一产品的放行规格书或批次 COA。',
  },
  'flaxseed-powder-mesh-selection': {
    answersEn: 'How to choose among 40, 80 and 120 mesh by process, dust control, flow, dispersion and trial design.',
    answersZh: '如何按工艺、扬尘控制、流动性、分散性和试验设计在 40、80、120 目之间选择。',
    notEn: 'It does not claim that a finer mesh is a higher grade or that one mesh fits every formula.',
    notZh: '本文不认为更细的目数就是更高等级，也不认为一个目数适合所有配方。',
  },
  'flaxseed-powder-oxidation-storage': {
    answersEn: 'How full-fat and defatted flaxseed powders oxidize, and how packaging, headspace, holding time and storage conditions change the risk.',
    answersZh: '全脂与脱脂亚麻籽粉如何氧化，以及包装、顶空、暂存时间和储存条件如何改变风险。',
    notEn: 'It does not set a universal shelf life or replace a stability test on the actual product.',
    notZh: '本文不设定通用保质期，也不替代实际产品的稳定性试验。',
  },
  'flaxseed-powder-vs-meal': {
    answersEn: 'Why “flaxseed powder” and “flaxseed meal” are not interchangeable identities, and how process route and oil status change the purchase.',
    answersZh: '为什么“亚麻籽粉”和“亚麻籽粕”不是可互换身份，以及工艺路线和油脂状态如何改变采购。',
    notEn: 'It does not compare prices or approve a supplier; it establishes the identity question first.',
    notZh: '本文不比较价格，也不批准供应商；它先解决产品身份问题。',
  },
  'flaxseed-quality-safety-guide': {
    answersEn: 'The pillar view of quality, safety and COA: specification, lot result, certificate, contaminant control and sampling.',
    answersZh: '质量、安全与 COA 的支柱说明：规格、批次结果、证书、污染物控制和取样。',
    notEn: 'It does not certify a product, a lot or a management system.',
    notZh: '本文不认证产品、批次或管理体系。',
  },
  'flaxseed-sampling-retained-samples': {
    answersEn: 'How to sample a flaxseed lot, link the sample to the batch and use retained samples for release or complaint review.',
    answersZh: '如何对亚麻籽批次取样、把样品与批次关联，并用留样支持放行或投诉复核。',
    notEn: 'It does not replace the laboratory test method or the buyer’s sampling procedure.',
    notZh: '本文不替代实验室检测方法或买方的取样程序。',
  },
  'flaxseed-supplier-document-pack': {
    answersEn: 'Which documents belong in a flaxseed supplier pack, and what each document can and cannot prove.',
    answersZh: '亚麻籽供应商文件包应包含哪些材料，以及每份材料能证明和不能证明什么。',
    notEn: 'It does not approve a supplier or verify that a certificate is authentic.',
    notZh: '本文不批准供应商，也不核验证书真伪。',
  },
  'full-fat-flaxseed-specifications': {
    answersEn: 'Which analytical and physical fields belong in a full-fat flaxseed powder specification, and how to read them with method and basis.',
    answersZh: '全脂亚麻籽粉规格应包含哪些分析和物理字段，以及如何结合方法与基准阅读。',
    notEn: 'It is not a lot COA and does not publish a universal fat or moisture guarantee.',
    notZh: '本文不是批次 COA，也不发布通用脂肪或水分保证值。',
  },
  'press-cake-vs-meal': {
    answersEn: 'How press cake and milled meal differ in physical form, residual oil, sampling and downstream handling.',
    answersZh: '压榨饼与研磨粕在物理形态、残油、取样和下游处理上的区别。',
    notEn: 'It does not define a full-fat whole-seed powder or a defatted powder release value.',
    notZh: '本文不定义全脂整粒粉，也不定义脱脂粉放行值。',
  },
  'read-flaxseed-coa': {
    answersEn: 'How to read a flaxseed COA in release order: identity, lot, method, unit, basis, result, limit type and disposition.',
    answersZh: '如何按放行顺序阅读亚麻籽 COA：身份、批次、方法、单位、基准、结果、限值类型和处置。',
    notEn: 'It does not turn a COA into a product specification, certificate or market approval.',
    notZh: '本文不把 COA 变成产品规格、证书或市场批准。',
  },
};
