// Product-specific review checks for specification sheets.
// These are not released values and do not replace a lot COA. Their purpose is
// to keep similar-looking sheets from reading as one copied template.

export type SpecDifferentiation = {
  en: string[];
  zh: string[];
};

export const SPEC_DIFFERENTIATION: Record<string, SpecDifferentiation> = {
  'brown-flaxseed': {
    en: [
      'For brown seed, review the color identity separately from the oil-content grade. Record the cleaning standard, the retained color sample and the intended food or feed path; a clean-looking seed does not establish either path.',
      'Check that the lot COA carries the methods and basis used for moisture, impurity and oil content. If the buyer will mill the seed, the powder specification belongs to a separate product identity.',
    ],
    zh: [
      '棕色籽要把颜色身份和含油量等级分开审。记录清理标准、颜色留样和预期食品或饲料路径；外观干净不能证明任何一条路径。',
      '核对批次 COA 中水分、杂质和含油量的方法与基准。如果买方还要研磨，粉体规格属于另一个产品身份。',
      '棕色籽的清理记录应覆盖去石、磁选和色选；不能只用一张外观照片判断批次是否可用于食品或饲料路径。',
    ],
  },
  'golden-flaxseed': {
    en: [
      'For golden seed, request the color-sorting record and the reject stream description. Color consistency is a separation claim, not a nutritional grade or a guarantee against lot-to-lot variation.',
      'Record the retained sample under a fixed light. If the application is a light-colored food or pet food, test the actual seed or powder in that matrix rather than relying on a catalogue image.',
    ],
    zh: [
      '黄金籽要索取色选记录和剔除流说明。颜色一致性是分离声明，不是营养等级，也不保证批次间完全一致。',
      '在固定光源下保留样品。如果用于浅色食品或宠物食品，应把实际籽实或粉体放进该基质试验，不能只依赖目录图片。',
      '黄金籽的色选剔除流、清理记录和含油量等级要一起审；浅色不等于低污染风险，也不等于更高营养等级。',
    ],
  },
  'flaxseed-powder-40-mesh': {
    en: [
      'For 40 mesh, review the screen stack and oversize fraction before comparing price. The coarse fraction may separate in a dry blend if the mixer is not matched to it; request a production-style sample for the trial.',
      'Confirm the full-fat whole-seed route: no prior oil extraction or defatting. The mesh label does not replace the oil status, which must be stated on the same specification sheet.',
      'A 40 mesh purchase specification should also state the oversize fraction and how it is handled. If the buyer’s mixer cannot handle the coarse end, a finer trial may be more useful than a lower price.',
    ],
    zh: [
      '40 目要先审筛组和筛上物比例，再比较价格。如果混合机不匹配，粗颗粒可能在干混中分离；应索取生产状态样品做试验。',
      '确认全脂整粒路线：没有预先提油或脱脂。目数不能替代油脂状态，后者必须写在同一份规格中。',
      '40 目规格还应写明筛上物比例和处理方式。如果买方混合机无法处理粗端，先做更细的试验可能比压价更有用。',
      '粗颗粒的取样要覆盖袋底和输送死角，不能只取料面；否则筛分报告与交付物料可能对不上。',
      '40 目的粗端可能在袋底、溜槽和混合机死角富集，取样计划要覆盖这些位置；只取料面会高估通过率。',
      '如果买方要做干混，先确认混合机对粗颗粒的剪切和分离倾向，再决定是否需要更细的目数。',
      '40 目不是所有下游工艺的最终粉体；如果买方还要继续研磨，最终目数和研磨步骤应另立规格。',
      '40 目报价要写明筛上物回磨或另售的处理；否则交付粒度与成率无法比较。',
    ],
  },
  'flaxseed-powder-80-mesh': {
    en: [
      'For 80 mesh, compare the fine and coarse ends of the distribution, not only the nominal screen. Two lots can both be called “80 mesh” and still behave differently in flow, dusting and hydration.',
      'Ask whether the powder is sieved after milling and how the oversize fraction is handled. Record the sample and the proposed use; a laboratory sieve result alone does not predict line performance.',
      'Do not use the 80 mesh number as a universal midpoint. A production trial should compare the proposed powder with the 40 and 120 mesh alternatives on flow, dusting and hydration.',
    ],
    zh: [
      '80 目要比较粒度分布的细端和粗端，不只看名义筛网。两个批次都可能叫“80 目”，但在流动、扬尘和吸水上的表现不同。',
      '确认研磨后是否筛分、筛上物如何处理。记录样品和拟议用途；实验室筛分结果不能单独预测产线表现。',
      '不要把 80 目当成通用中间值。生产试验应把拟用粉体与 40 目、120 目替代样放在流动性、扬尘和吸水行为上比较。',
      '80 目标样应覆盖细端和粗端；只报一个通过率，无法判断混合、输送和分散时的实际表现。',
      '80 目规格要把筛组顺序、筛动时间和样品量写清；不同筛法得到的通过率不能直接互比。',
      '如果配方同时含细粉和液体，先做实际混合与润湿试验；筛分通过率不能预测结团或挂壁。',
      '80 目报价要说明筛上物回磨、降级还是另售；处理方式不同，交付分布和价格基础也不同。',
    ],
  },
  'flaxseed-powder-120-mesh': {
    en: [
      'For 120 mesh, review the fine fraction, static behavior and dust controls with the packaging proposal. Finer powder can improve dispersion while increasing clean-down and oxidation exposure.',
      'Ask for a production-lot sample, not a hand-sieved laboratory sample. Confirm the holding time and the oxygen/moisture barrier before comparing the price with 80 mesh.',
      'The fine fraction should be reviewed with the clean-down procedure and the packing area. A finer sieve result does not justify a finer powder if the line cannot control dust and re-entrainment.',
    ],
    zh: [
      '120 目要把细粉比例、静电和扬尘控制与包装方案一起审。更细的粉可能改善分散，但会增加清洗和氧化暴露。',
      '应索取生产批次样品，不是手工筛出的实验室样品。与 80 目比价前，确认暂存时间和氧气/水分阻隔。',
      '细粉比例要与清线程序和包装区域一起审。如果产线不能控制扬尘和二次飞扬，更细的筛分结果不足以支持更细的粉体。',
      '120 目的取样点应覆盖包装顶空、输送转角和除尘器出口；只取包装中心样品会低估细粉与扬尘风险。',
      '120 目细粉的包装顶空、封口和除尘点要一起确认；只改筛网而不改包装，可能把问题从分散转移到氧化。',
      '细粉的留样应覆盖包装开启前后和输送末端；只留实验室筛分样，无法复核交付后的结块与飞扬。',
      '120 目的清洁验证应包含筛网、除尘器和包装区；细粉残留会跨批次混入，不能只靠目数放行。',
      '120 目报价要区分实验室手筛样与生产批样；手筛通过率不能直接写成交付承诺。',
    ],
  },
  'flaxseed-hulls': {
    en: [
      'For hulls, define what remains attached to the hull and how the separation is verified. The fiber result must state the method, basis and whether it was measured on the delivered fraction.',
      'Keep the hull sample linked to the seed lot. A color or fiber number without the separation route and retained sample is not a complete hull specification.',
    ],
    zh: [
      '亚麻籽皮要定义皮上还附着什么、分离效果如何验证。纤维结果必须写明方法、基准，以及是否按交付组分测定。',
      '把皮壳样品与籽实批次绑定。没有分离路线和留样的颜色或纤维数字，不是完整的皮壳规格。',
    ],
  },
  'flaxseed-cake': {
    en: [
      'For press cake, review the physical form, cake size and residual-oil basis before discussing a powder price. Cake is not a milled meal and should not be quoted as one.',
      'If the buyer or supplier will mill the cake, record the transfer point and the powder specification. The cake lot and the milled lot must remain traceable to each other.',
    ],
    zh: [
      '压榨饼要先审物理形态、饼体大小和残油基准，再谈粉体价格。饼不是研磨粕，也不应按粕报价。',
      '如果买方或供应商继续研磨，要记录交接点和粉体规格；饼批次与研磨批次必须能相互追溯。',
    ],
  },
  'flaxseed-oil': {
    en: [
      'For flaxseed oil, declare crude, filtered or refined status before comparing grades. Read acid value and peroxide value with the method, sampling point and packaging/holding history.',
      'A fatty-acid profile is not an oxidation history. Record the lot, the container and the light/oxygen exposure path; do not infer shelf life from the oil name.',
    ],
    zh: [
      '亚麻籽油要先声明原油、过滤或精炼状态，再比较等级。酸价和过氧化值要连同方法、取样点及包装/暂存历史一起读。',
      '脂肪酸组成不是氧化历史。记录批次、容器和光照/氧气暴露路径；不能从油品名称推断保质期。',
    ],
  },
  'flaxseed-gum': {
    en: [
      'For flaxseed gum, record the input (seed or hull), extraction/purification route and the viscosity test conditions. A viscosity number without concentration and temperature cannot be compared.',
      'If a food-additive use is proposed, check GB 1886.175 identity and the GB 2760 food category separately. A gum specification is not a food-additive approval by itself.',
    ],
    zh: [
      '亚麻籽胶要记录原料（籽实或皮壳）、提取纯化路线和黏度测试条件。没有浓度和温度的黏度数字不能比较。',
      '如果拟用于食品添加剂，要分别核对 GB 1886.175 身份和 GB 2760 食品类别。胶的规格本身不等于食品添加剂批准。',
    ],
  },
  'flaxseed-kernel': {
    en: [
      'For kernel, define the dehulling route and residual-hull limit. “Kernel” is a separated fraction, not a promise that the lot is completely free of seed coat.',
      'Check the oil content and damage on the actual kernel fraction. If the kernel will be pressed, the kernel-oil identity and its refining status must be specified separately.',
    ],
    zh: [
      '籽仁要定义脱壳路线和残留种皮限值。“籽仁”是分离组分，不承诺完全不含种皮。',
      '按实际籽仁组分检查含油量和损伤。如果继续压榨，籽仁油身份和精炼状态要单独规定。',
    ],
  },
  'flaxseed-kernel-oil': {
    en: [
      'For kernel oil, confirm that the starting material is the kernel fraction rather than whole seed. Record the pressing/extraction route, refining status and the comparison basis with whole-seed oil.',
      'Review acid value and peroxide value on the actual lot. A fatty-acid table does not establish refining status, storage history or shelf life.',
    ],
    zh: [
      '籽仁油要确认起始原料是籽仁组分，不是整粒种子。记录压榨/提取路线、精炼状态，以及与整粒油比较的基准。',
      '按实际批次审酸价和过氧化值。脂肪酸表不能建立精炼状态、储存历史或保质期。',
    ],
  },
  'flaxseed-hull-powder': {
    en: [
      'For hull powder, define the milled fraction separately from bulk hulls. Record the sieve method, fiber basis, residual kernel and foreign-material control.',
      'Do not use a whole-seed powder specification for hull powder. The fiber-rich fraction has a different identity and a different set of handling questions.',
    ],
    zh: [
      '壳粉要作为研磨后的皮壳组分单独定义，不能与散装皮壳混用。记录筛分方法、纤维基准、残留籽仁和异物控制。',
      '不要拿整粒粉规格套壳粉。富纤维组分是不同身份，也有不同的处理问题。',
    ],
  },
  'full-fat-flaxseed-powder': {
    en: [
      'This family page does not release a fourth powder. Select 40, 80 or 120 mesh, and let that mesh sheet control the sieve, oil status, packaging and lot release.',
      'Record the selected mesh on the purchase order and sample label. A family-level statement cannot replace the selected mesh specification.',
    ],
    zh: [
      '这个家族页不放行第四种粉。必须选定 40、80 或 120 目，由该目数规格控制筛分、油脂状态、包装和批次放行。',
      '在采购订单和样品标签上记录选定目数。家族层面的说明不能替代选定目数规格。',
    ],
  },
  'flaxseed-cake-powder': {
    en: [
      'For cake powder, confirm the press-cake input and whether any oil was removed before milling. Residual oil is part of the identity and must be stated on the same basis as the comparison product.',
      'If the cake is further defatted, use the defatted powder identity instead. Do not blend the two identities in one specification or one quotation.',
    ],
    zh: [
      '饼粉要确认压榨饼输入，以及研磨前是否又取油。残油属于产品身份，必须在与对比产品相同的基准上写明。',
      '如果饼在研磨前进一步脱脂，应改用脱脂粉身份；不能把两个身份混进一份规格或一份报价。',
    ],
  },
  'defatted-flaxseed-powder': {
    en: [
      'For defatted powder, declare the defatting route, residual-oil value, method and basis before comparing protein. If a solvent or processing aid is used, its residue status belongs in the review.',
      'Confirm that the powder is milled from the defatted cake, not blended from whole-seed powder and a separate defatted stream.',
    ],
    zh: [
      '脱脂粉要先声明脱脂路线、残油值、方法和基准，再比较蛋白。如果使用溶剂或加工助剂，其残留状态要进入审核。',
      '确认粉体由脱脂饼研磨，不是整粒粉与另一股脱脂物料混合。',
    ],
  },
};
