// Owner-facing product facts and procurement FAQs.
// These are identity and document questions only; they do not publish
// released analytical values, customer cases, certification numbers or stock.

export type ProductFaq = {
  qEn: string;
  aEn: string;
  qZh: string;
  aZh: string;
};

export const PRODUCT_OIL_STATUS: Record<string, { en: string; zh: string }> = {
  'brown-flaxseed': {
    en: 'Whole seed; natural seed oil remains.',
    zh: '整粒种子；天然籽油保留。',
  },
  'golden-flaxseed': {
    en: 'Whole seed; natural seed oil remains.',
    zh: '整粒种子；天然籽油保留。',
  },
  'flaxseed-powder-40-mesh': {
    en: 'Full-fat whole-seed powder; natural seed oil retained; no prior oil extraction or defatting.',
    zh: '全脂整粒粉；天然籽油保留；没有预先提油或脱脂。',
  },
  'flaxseed-powder-80-mesh': {
    en: 'Full-fat whole-seed powder; natural seed oil retained; no prior oil extraction or defatting.',
    zh: '全脂整粒粉；天然籽油保留；没有预先提油或脱脂。',
  },
  'flaxseed-powder-120-mesh': {
    en: 'Full-fat whole-seed powder; natural seed oil retained; no prior oil extraction or defatting.',
    zh: '全脂整粒粉；天然籽油保留；没有预先提油或脱脂。',
  },
  'flaxseed-hulls': {
    en: 'Separated hull fraction; residual kernel and oil must be defined.',
    zh: '分离的皮壳组分；残留籽仁和油脂必须定义。',
  },
  'flaxseed-cake': {
    en: 'Press cake; residual oil is controlled at ≤6.0% in the internal specification.',
    zh: '压榨饼；内控规格残油 ≤6.0%。',
  },
  'flaxseed-oil': {
    en: 'Refined and filtered oil; crude status available on request. The internal specification controls acid value, peroxide value and moisture.',
    zh: '精炼过滤油；原油状态可按需确认。内控规格控制酸价、过氧化值和水分。',
  },
  'flaxseed-gum': {
    en: 'Extracted gum fraction; internal control viscosity ≥8,000 mPa·s (1% solution, 25°C).',
    zh: '提取的胶体组分；内控黏度 ≥8,000 mPa·s（1% 溶液，25°C）。',
  },
  'flaxseed-kernel': {
    en: 'Dehulled kernel; natural oil remains; residual hull must be defined.',
    zh: '脱壳籽仁；天然油脂保留；残留种皮必须定义。',
  },
  'flaxseed-kernel-oil': {
    en: 'Oil from the kernel fraction; refining status must be declared.',
    zh: '籽仁组分来源的油；精炼状态必须声明。',
  },
  'flaxseed-hull-powder': {
    en: 'Milled hull fraction; internal control fiber ≥35.0% and residual oil ≤8.0%.',
    zh: '皮壳研磨粉；内控纤维 ≥35.0%，残油 ≤8.0%。',
  },
  'full-fat-flaxseed-powder': {
    en: 'Whole-seed milling; natural oil remains; the selected mesh sheet controls the internal values.',
    zh: '整粒研磨；天然油脂保留；由选定的目数规格书控制内控值。',
  },
  'flaxseed-cake-powder': {
    en: 'Milled press cake; residual oil remains and is controlled at ≤6.5% in the internal specification.',
    zh: '压榨饼研磨；残油保留，内控规格 ≤6.5%。',
  },
  'defatted-flaxseed-powder': {
    en: 'Milled defatted cake; internal control residual oil ≤1.5%; the defatting route is declared on the specification.',
    zh: '脱脂饼研磨；内控残油 ≤1.5%，脱脂路线在规格书中声明。',
  },
};

export const PRODUCT_FAQS: Record<string, ProductFaq[]> = {
  'brown-flaxseed': [
    {
      qEn: 'Is brown flaxseed a grade?',
      aEn: 'No. Brown is a color identity, not a grade. The grade and analytical requirements still depend on the purchased lot, cleaning standard and intended food or feed path.',
      qZh: '棕色亚麻籽是等级吗？',
      aZh: '不是。棕色是颜色身份，不是等级。等级和分析要求仍取决于采购批次、清理标准和食品或饲料用途。',
    },
    {
      qEn: 'Can you mill this lot into powder?',
      aEn: 'Milling is a separate process route. Confirm whether the lot is supplied whole or milled, and which mesh specification and sieving method will control the powder. Do not compare a whole-seed lot with a powder lot on price alone.',
      qZh: '可以把这批籽磨成粉吗？',
      aZh: '研磨是另一条工艺路线。应确认交付的是整粒还是粉体，以及由哪份目数规格和筛分方法控制粉体；不能只按价格比较整粒与粉体。',
    },
  ],
  'golden-flaxseed': [
    {
      qEn: 'Is golden flaxseed nutritionally different?',
      aEn: 'color is a visual identity, not a nutritional specification. A lighter seed coat may matter in a visible application; the analytical values are DINWEYS internal control values, while the food or feed path still depends on the actual lot and destination.',
      qZh: '黄金亚麻籽的营养不同吗？',
      aZh: '颜色是外观身份，不是营养规格。浅色种皮可能影响可见产品的外观，但分析数值和食品或饲料路径仍要按实际批次约定。',
    },
    {
      qEn: 'How is color consistency controlled?',
      aEn: 'Ask for the color-sorting record and a retained sample. color sorting is a process control, not a guarantee that every delivered bag will match a catalogue image.',
      qZh: '颜色一致性如何控制？',
      aZh: '应索取色选记录和留样。色选是过程控制，不保证每袋交付都与目录图片完全一致。',
    },
  ],
  'flaxseed-powder-40-mesh': [
    {
      qEn: 'Does 40 mesh mean a lower grade?',
      aEn: 'No. Mesh is a nominal screen classification, not a grade. A 40 mesh powder may suit a coarser dry blend, while a finer powder may suit another process; compare the sieve method, particle distribution and application trial.',
      qZh: '40 目是较低等级吗？',
      aZh: '不是。目数是名义筛分分类，不是等级。40 目可能适合较粗的干混，其他工艺可能需要更细粉体；应比较筛分方法、粒度分布和应用试验。',
    },
    {
      qEn: 'Can you provide the sieve method?',
      aEn: 'The specification should state the aperture standard, sieve stack, sample size, sieving motion and oversize fraction. A mesh number without the method is not a complete particle-size specification.',
      qZh: '可以提供筛分方法吗？',
      aZh: '规格应写明孔径标准、筛组、样品量、筛动方式和筛上物比例。只有目数、没有方法的规格不是完整的粒度规格。',
    },
  ],
  'flaxseed-powder-80-mesh': [
    {
      qEn: 'Is 80 mesh a standard grade?',
      aEn: 'No. 80 mesh is a nominal screen description. Two suppliers can both say “80 mesh” while their distributions differ; ask for the sieve stack, method and retained sample.',
      qZh: '80 目是标准等级吗？',
      aZh: '不是。80 目是名义筛网描述；两家供应商都可能写“80 目”，但粒度分布不同，应索取筛组、方法和留样。',
    },
    {
      qEn: 'Should I choose 80 or 120 mesh?',
      aEn: 'Choose by the process: dust control, flow, dispersion, hydration and oxidation exposure. An 80 mesh powder is not automatically better or worse than a 120 mesh powder; trial the production-style sample in the actual line.',
      qZh: '应该选 80 目还是 120 目？',
      aZh: '按工艺选择：扬尘控制、流动性、分散、水合和氧化暴露。80 目不自动优于或劣于 120 目；应把生产状态样品放进实际产线试验。',
    },
  ],
  'flaxseed-powder-120-mesh': [
    {
      qEn: 'Is finer powder always better?',
      aEn: 'No. Finer particles can improve dispersion but increase dust, static, clean-down and oxidation exposure. The packaging barrier and holding time must be considered with the mesh.',
      qZh: '120 目粉是否一定比 80 目更好？',
      aZh: '不一定。120 目可能改善分散，但也会增加扬尘、静电、清洗和氧化暴露；包装阻隔和暂存时间必须与目数一起考虑，最终以实际产线试验为准。',
    },
    {
      qEn: 'Can you supply a production-lot sample?',
      aEn: 'Ask for a sample representative of the production lot, not a hand-sieved laboratory sample. The sample should be linked to the proposed specification, packaging and lot records.',
      qZh: '可以提供生产批次样品吗？',
      aZh: '应索取代表生产批次的样品，而不是手工筛出的实验室样品；样品应与拟议规格、包装和批次记录关联。',
    },
  ],
  'flaxseed-hulls': [
    {
      qEn: 'Are hulls the same as hull powder?',
      aEn: 'No. Hulls are the separated seed-coat fraction; hull powder is milled hulls. The particle size, fiber basis and residual kernel must be specified separately.',
      qZh: '亚麻籽皮和壳粉一样吗？',
      aZh: '不一样。亚麻籽皮是分离的种皮组分，壳粉是研磨后的皮壳；粒度、纤维基准和残留籽仁要分别约定。',
    },
    {
      qEn: 'Is the fiber value measured on the delivered material?',
      aEn: 'Confirm the fiber method, basis (as-is or dry basis) and whether the result belongs to the delivered hull fraction or a different stream. A fiber number without the basis is not comparable.',
      qZh: '纤维数值是按交付物料测的吗？',
      aZh: '要确认纤维方法、基准（原样或干基）以及数值是否对应交付的皮壳组分；没有基准的纤维数字不可比较。',
    },
  ],
  'flaxseed-cake': [
    {
      qEn: 'Is press cake a milled product?',
      aEn: 'No. Press cake is the solid form that leaves the press. If it is milled and sieved, the delivered product should be described as a milled product and controlled by a powder specification.',
      qZh: '压榨饼是研磨产品吗？',
      aZh: '不是。压榨饼是压榨后离开设备的固体；如果继续研磨和筛分，交付产品应按研磨品描述，并由粉体规格控制。',
    },
    {
      qEn: 'Can you mill and sieve the cake?',
      aEn: 'Milling is a separate process step. Confirm the target mesh, sieve method, residual-oil basis and whether the buyer or the supplier performs the step before requesting a powder quotation.',
      qZh: '可以把饼研磨和筛分吗？',
      aZh: '研磨是独立工艺步骤。询粉体报价前，要确认目标目数、筛分方法、残油基准，以及这一步由买方还是供应商完成。',
    },
  ],
  'flaxseed-oil': [
    {
      qEn: 'Is the oil crude or refined?',
      aEn: 'The crude, filtered or refined status must be declared. These are different products with different handling, analytical and regulatory expectations; do not infer the status from the word “flaxseed oil”.',
      qZh: '这是原油还是精炼油？',
      aZh: '必须声明原油、过滤油或精炼油状态。它们是不同产品，处理、分析和法规预期不同；不能从“亚麻籽油”这个名字推断状态。',
    },
    {
      qEn: 'Which oxidation indicators should I request?',
      aEn: 'Ask for acid value and peroxide value on the actual lot, with method, sampling point and packaging/holding conditions. A fatty-acid profile alone is not an oxidation history.',
      qZh: '应索取哪些氧化指标？',
      aZh: '应索取实际批次的酸价和过氧化值，并写明方法、取样点、包装和暂存条件。只有脂肪酸组成不能说明氧化历史。',
    },
  ],
  'flaxseed-gum': [
    {
      qEn: 'What viscosity basis is used?',
      aEn: 'Viscosity must be read with concentration, temperature, hydration time and method. A single viscosity number without those conditions cannot be compared across suppliers.',
      qZh: '黏度按什么基准测？',
      aZh: '黏度必须连同浓度、温度、水合时间和方法一起读；没有这些条件的单一黏度数字不能跨供应商比较。',
    },
    {
      qEn: 'Is this a food-additive grade?',
      aEn: 'GB 1886.175-2016 defines the food-additive identity, while GB 2760-2024 controls permitted food categories and use levels. The intended use and the actual document scope must be checked; the word “gum” alone does not establish a food-additive approval.',
      qZh: '这是食品添加剂级吗？',
      aZh: 'GB 1886.175-2016 规定食品添加剂身份，GB 2760-2024 管食品类别和使用量；必须核对用途和实际文件范围。“胶”这个字本身不等于食品添加剂批准。',
    },
  ],
  'flaxseed-kernel': [
    {
      qEn: 'Is the kernel completely free of hull?',
      aEn: 'Do not assume zero residual hull. Ask for the dehulling route, residual-hull limit and the method used to check it; the answer belongs in the specification.',
      qZh: '籽仁完全不含种皮吗？',
      aZh: '不能假设残留种皮为零。应索取脱壳路线、残留种皮限值和检测方法，并写入规格。',
    },
    {
      qEn: 'Is kernel oil the same as whole-seed oil?',
      aEn: 'No. Kernel oil comes from the dehulled kernel fraction, while whole-seed oil comes from the complete seed. The starting fraction, yield and analytical profile must be declared separately.',
      qZh: '籽仁油和整粒油一样吗？',
      aZh: '不一样。籽仁油来自脱壳籽仁，整粒油来自完整种子；起始组分、得率和分析组成 要分别声明。',
    },
  ],
  'flaxseed-kernel-oil': [
    {
      qEn: 'Is this whole-seed flaxseed oil?',
      aEn: 'No. This identity is oil from the kernel fraction, not oil pressed from the complete seed. Confirm the starting fraction and refining status before comparing it with whole-seed oil.',
      qZh: '这是整粒亚麻籽油吗？',
      aZh: '不是。这个身份是籽仁组分来源的油，不是整粒压榨油；比较整粒油前，要确认起始组分和精炼状态。',
    },
    {
      qEn: 'What refining status will be supplied?',
      aEn: 'Crude, filtered or refined status is a required declaration. The acid value, peroxide value, color and storage conditions should be read together; no refining status is implied by the product name.',
      qZh: '供应的是哪种精炼状态？',
      aZh: '必须声明原油、过滤或精炼状态。酸价、过氧化值、色泽和储存条件要一起看；产品名称本身不隐含精炼状态。',
    },
  ],
  'flaxseed-hull-powder': [
    {
      qEn: 'Is hull powder a whole-seed powder?',
      aEn: 'No. Hull powder is milled from the separated hull fraction. It is not whole-seed full-fat powder, and its fiber basis, residual kernel and particle size must be specified.',
      qZh: '壳粉是整粒粉吗？',
      aZh: '不是。壳粉由分离的皮壳研磨而成，不是整粒全脂粉；纤维基准、残留籽仁和粒度必须写入规格。',
    },
    {
      qEn: 'What mesh is available?',
      aEn: 'The internal control specification lists an 80 mesh screen with at least 95.0% passing 0.180 mm, using a stated sieve method. Confirm the production lot’s sieve report and oversize fraction; do not infer the delivered distribution from the word “powder”.',
      qZh: '有哪些目数？',
      aZh: '内控规格书写明 80 目筛网、至少 95.0% 通过 0.180 mm，并规定筛分方法。应核对生产批次的筛分报告和筛上物比例；不能从“粉”这个字推断交付粒度分布。',
    },
  ],
  'full-fat-flaxseed-powder': [
    {
      qEn: 'Is this a fourth mesh product?',
      aEn: 'No. This is a family page for the whole-seed full-fat powder range. The delivered identity is the selected 40, 80 or 120 mesh product, and that mesh sheet controls release.',
      qZh: '这是第四种目数产品吗？',
      aZh: '不是。这是整粒全脂粉家族页；实际交付身份是选定的 40、80 或 120 目产品，由该目数规格控制放行。',
    },
    {
      qEn: 'Which specification controls release?',
      aEn: 'The selected mesh specification controls release, not the family page. Files, lot values and packaging must be tied to the selected 40, 80 or 120 mesh product.',
      qZh: '哪份规格控制放行？',
      aZh: '由选定的目数规格控制放行，不是家族页。文件、批次值和包装必须对应选定的 40、80 或 120 目产品。',
    },
  ],
  'flaxseed-cake-powder': [
    {
      qEn: 'Is cake powder whole-seed full-fat powder?',
      aEn: 'No. Cake powder is milled from press cake left after oil extraction. It is a cake-derived powder with residual oil, not whole-seed full-fat powder and not defatted powder.',
      qZh: '饼粉是整粒全脂粉吗？',
      aZh: '不是。饼粉由榨油后的压榨饼研磨而成，是带残油的饼来源粉，不是整粒全脂粉，也不是脱脂粉。',
    },
    {
      qEn: 'Was the cake defatted before milling?',
      aEn: 'This must be declared. If the cake is further defatted before milling, the product belongs to the defatted powder identity instead. Residual oil and the pressing route are part of the product definition.',
      qZh: '饼在研磨前脱脂了吗？',
      aZh: '必须声明。如果研磨前又经过脱脂，产品应归入脱脂粉身份；残油和压榨路线属于产品定义的一部分。',
    },
  ],
  'defatted-flaxseed-powder': [
    {
      qEn: 'Is defatted powder ordinary cake powder?',
      aEn: 'No. Defatted powder comes from a defatted cake and a declared defatting route. It is a separate identity from cake powder; do not compare the two on the word “powder” alone.',
      qZh: '脱脂粉是普通饼粉吗？',
      aZh: '不是。脱脂粉来自脱脂饼和明确的脱脂路线，与饼粉是不同身份；不能只凭“粉”这个字比较。',
    },
    {
      qEn: 'What is the defatting route?',
      aEn: 'The route, residual-oil value, method and basis must be declared. If a solvent or processing aid is used, its residue status belongs in the review; the name “defatted” is not a specification.',
      qZh: '脱脂路线是什么？',
      aZh: '必须声明路线、残油值、方法和基准。如果使用溶剂或加工助剂，其残留状态要进入审核；“脱脂”这个名称不是规格。',
    },
  ],
};
