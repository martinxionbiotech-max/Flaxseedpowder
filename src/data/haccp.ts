export type HaccpSection = {
  heading: string;
  body: string[];
  bullets?: string[];
};

export type HaccpText = {
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  intro: string;
  status: string;
  sections: HaccpSection[];
  records: string[];
};

export type CcpRow = {
  step: string;
  stepZh: string;
  hazard: string;
  hazardZh: string;
  control: string;
  controlZh: string;
  limit: string;
  limitZh: string;
  monitoring: string;
  monitoringZh: string;
  corrective: string;
  correctiveZh: string;
  verification: string;
  verificationZh: string;
};

export const HACCP_EN: HaccpText = {
  title: 'HACCP Management Framework',
  description:
    'A plant-level HACCP framework for flaxseed ingredients: hazards, CCP logic, monitoring, corrective actions, verification and records, with pending fields marked.',
  h1: 'HACCP management for flaxseed ingredients',
  eyebrow: 'HACCP · management framework',
  intro:
    'This page is a management framework, not a certificate. It shows how a flaxseed ingredient HACCP plan should be structured under GB/T 27341-2009 and the relevant food or feed hygiene standards. The plant-specific hazard analysis, CCP decisions, critical limits and records still have to be established and validated on site.',
  status: 'Framework only · plant-specific validation pending',
  sections: [
    {
      heading: 'Scope and status',
      body: [
        'The scope covers receiving, storage, cleaning, destoning, magnetic separation, milling, sieving, pressing or extraction, optional thermal treatment, metal detection, packing, storage and dispatch for the nine product identities. Different product forms do not share the same hazard profile.',
        'This document does not state that a site is HACCP-certified or that a particular CCP limit has been validated. Those claims require the plant’s HACCP plan, validation records, monitoring records and verification evidence.',
      ],
      bullets: [
        'GB/T 27341-2009: general HACCP requirements for food processing plants.',
        'GB 14881-2013: general hygienic practice for food production.',
        'GB 13078-2017: feed hygiene, where the product is a pet-food ingredient.',
        'GB 19300-2014, GB 2761-2017, GB 2762-2025 and GB 2763-2026: food-safety reference points for direct-edible products.',
      ],
    },
    {
      heading: 'Prerequisite programmes come first',
      body: [
        'HACCP sits on top of prerequisite programmes. If the prerequisites are weak, a CCP table will not make the process safe. The plant should document and verify the following before relying on CCPs.',
      ],
      bullets: [
        'GMP and sanitation standard operating procedures.',
        'Supplier approval, raw-material specifications and lot COA review.',
        'Pest control, water quality, maintenance and calibration.',
        'Glass and brittle-plastic control, knife and screen control.',
        'Allergen and cross-contact assessment for the customer’s declared allergens.',
        'Traceability, recall, complaint handling and management review.',
        'Training and competence records for the HACCP team and operators.',
      ],
    },
    {
      heading: 'Hazard analysis, by product family',
      body: [
        'The hazard analysis has to be product-specific. Whole seed, powder, hulls, cake, oil and gum have different process steps and different exposure routes.',
        'A useful analysis separates biological, chemical and physical hazards, then asks whether a prerequisite programme is sufficient or whether a CCP is needed.',
      ],
      bullets: [
        'Biological: moulds, Salmonella and other pathogens, sanitation failures, water or pest contamination.',
        'Chemical: mycotoxins, pesticide residues, heavy metals, cyanogenic glycosides, cleaning chemicals, lubricants and undeclared additives.',
        'Physical: stones, glass, metal, plastic, screen wire and other foreign material.',
        'Allergen/cross-contact: only where the customer’s allergen assessment requires it; do not make a generic “allergen-free” claim.',
      ],
    },
    {
      heading: 'CCP logic, not a copied table',
      body: [
        'The table below is a starting point for the plant’s HACCP team. A step is not a CCP merely because it appears here. The team must complete the hazard analysis, determine whether a control measure is critical, and validate the limit at the actual line.',
        'Metal detection, thermal treatment and sealing are common CCP candidates, but the final decision depends on the product, process, equipment and customer requirement.',
      ],
    },
    {
      heading: 'Monitoring, correction and verification',
      body: [
        'Every CCP needs a named monitor, a frequency, a record, a corrective action and a verifier. A limit without a monitoring record is not a control.',
        'When a limit is exceeded, the product must be held, the cause investigated, the affected lot evaluated and the line returned to control only after a documented decision. Verification should include record review, calibration, challenge testing and, where relevant, finished-product testing.',
      ],
    },
    {
      heading: 'What is still pending',
      body: [
        'The plant name, line layout, equipment list, validated temperature/time, metal-detector test pieces, sieve integrity checks, water and air quality, cleaning validation, allergen assessment, shelf-life basis and recall contact are not yet supplied. Those fields must be completed before this framework becomes a site HACCP plan.',
      ],
    },
  ],
  records: [
    'Raw-material receiving and supplier approval records',
    'Cleaning, destoning, magnet and sieve checks',
    'Metal-detection challenge and reject records',
    'Thermal-treatment temperature/time records, if applicable',
    'Packing seal, lot code and line clearance records',
    'Deviation, hold, rework and disposition records',
    'Calibration and maintenance records',
    'Verification, internal audit and management review records',
    'Training and competency records',
    'Traceability, recall and complaint records',
  ],
};

export const HACCP_ZH: HaccpText = {
  title: 'HACCP 管理框架',
  description:
    '亚麻籽原料工厂级 HACCP 管理框架：危害分析、CCP 判定逻辑、监控、纠偏、验证和记录；工厂特定字段明确标为待确认。',
  h1: '亚麻籽原料的 HACCP 管理',
  eyebrow: 'HACCP · 管理框架',
  intro:
    '本页是管理框架，不是认证证书。它说明亚麻籽原料 HACCP 计划应如何按 GB/T 27341-2009 及适用的食品/饲料卫生标准组织。工厂特定的危害分析、CCP 判定、关键限值和记录，仍必须在现场建立并验证。',
  status: '仅框架 · 工厂特定验证待完成',
  sections: [
    {
      heading: '范围与状态',
      body: [
        '范围覆盖九项产品身份的接收、储存、清理、去石、磁选、研磨、筛分、压榨或提取、可选热处理、金属检测、包装、储存和发运。不同产品形态不共享同一套危害画像。',
        '本文件不声称某个工厂已经取得 HACCP 认证，也不声称某个 CCP 限值已经验证。那些结论需要工厂 HACCP 计划、验证记录、监控记录和验证证据。',
      ],
      bullets: [
        'GB/T 27341-2009：食品生产企业 HACCP 体系通用要求。',
        'GB 14881-2013：食品生产通用卫生规范。',
        'GB 13078-2017：饲料卫生标准，适用于宠物食品配料路径。',
        'GB 19300-2014、GB 2761-2017、GB 2762-2025、GB 2763-2026：直接食用产品的食品安全参考。',
      ],
    },
    {
      heading: '前提方案先于 HACCP',
      body: [
        'HACCP 建立在前提方案之上。前提方案不牢，CCP 表不能自动带来安全。工厂应先建立并验证以下基础。',
      ],
      bullets: [
        'GMP 和卫生标准操作程序（SSOP）。',
        '供应商批准、原料规格和批次 COA 审核。',
        '虫害控制、水质、设备维护和校准。',
        '玻璃和易碎塑料控制、刀具和筛网控制。',
        '按客户声明的过敏原做交叉接触评估。',
        '追溯、召回、投诉处理和管理评审。',
        'HACCP 小组和操作人员的培训与能力记录。',
      ],
    },
    {
      heading: '按产品族做危害分析',
      body: [
        '危害分析必须按产品做。整粒、粉、皮、饼、油和胶的工艺步骤和暴露路径不同。',
        '分析应区分生物、化学和物理危害，再判断前提方案是否足够，还是需要设置 CCP。',
      ],
      bullets: [
        '生物：霉菌、沙门氏菌等致病菌、卫生失败、水或虫害污染。',
        '化学：真菌毒素、农药残留、重金属、生氰糖苷、清洗剂、润滑油和未声明添加剂。',
        '物理：石块、玻璃、金属、塑料、筛网丝和其他异物。',
        '过敏原/交叉接触：只在客户过敏原评估要求时处理；不要做通用的“无过敏原”声称。',
      ],
    },
    {
      heading: 'CCP 判定逻辑，不是照抄表格',
      body: [
        '下表是工厂 HACCP 小组的起点。某个步骤出现在表里，不代表它自动就是 CCP。小组必须完成危害分析，判断控制措施是否关键，并在实际生产线上验证限值。',
        '金属检测、热处理和封口是常见的 CCP 候选，但最终判定取决于产品、工艺、设备和客户要求。',
      ],
    },
    {
      heading: '监控、纠偏和验证',
      body: [
        '每个 CCP 都要有明确的监控人、频率、记录、纠偏和验证人。没有监控记录的限值，不构成控制。',
        '超过限值时，应扣留产品、调查原因、评估受影响批次；只有形成书面决定后，才能恢复生产。验证应包括记录复核、校准、挑战测试，以及必要时的成品检测。',
      ],
    },
    {
      heading: '仍需补充什么',
      body: [
        '工厂名称、生产线布局、设备清单、经验证的温度/时间、金属检测试块、筛网完整性检查、水和空气质量、清洗验证、过敏原评估、保质期依据和召回联系人尚未提供。这些字段补齐后，本框架才能成为现场 HACCP 计划。',
      ],
    },
  ],
  records: [
    '原料接收和供应商批准记录',
    '清理、去石、磁选和筛网检查记录',
    '金属检测挑战和剔除记录',
    '热处理温度/时间记录（如适用）',
    '包装封口、批号和清线记录',
    '偏差、扣留、返工和处置记录',
    '校准和维护记录',
    '验证、内审和管理评审记录',
    '培训和能力记录',
    '追溯、召回和投诉记录',
  ],
};

export const CCP_ROWS: CcpRow[] = [
  {
    step: 'CCP 1 — Raw material receiving',
    stepZh: 'CCP 1 — 原料接收',
    hazard: 'Mycotoxins, pesticide residues, heavy metals, cyanogenic glycosides, foreign matter',
    hazardZh: '真菌毒素、农药残留、重金属、生氰糖苷、异物',
    control: 'Approved supplier, lot COA, visual inspection and sampling plan',
    controlZh: '合格供应商、批次 COA、感官检查和取样计划',
    limit: 'Per product specification and the applicable GB 2761/2762/2763 or GB 13078 limit; site limit to be set and validated',
    limitZh: '按产品规格及适用的 GB 2761/2762/2763 或 GB 13078 限量；现场限值待设定和验证',
    monitoring: 'Each lot; supplier certificate and receiving record',
    monitoringZh: '每批；供应商证书和接收记录',
    corrective: 'Reject, hold, return or require re-test; supplier corrective action',
    correctiveZh: '拒收、扣留、退货或要求复检；供应商纠偏',
    verification: 'COA review, supplier audit, periodic confirmatory testing',
    verificationZh: 'COA 审核、供应商审核、定期确认检测',
  },
  {
    step: 'CCP 2 — Cleaning / destoning / screening',
    stepZh: 'CCP 2 — 清理/去石/筛分',
    hazard: 'Stones, glass, plastic, metal and other foreign material',
    hazardZh: '石块、玻璃、塑料、金属和其他异物',
    control: 'Aspiration, screening, destoner, magnets and reject collection',
    controlZh: '风选、筛选、去石、磁选和剔除收集',
    limit: 'No visible foreign material; screen and magnet integrity confirmed at defined frequency; site limits pending',
    limitZh: '无可见异物；按设定频率确认筛网和磁选完整性；现场限值待定',
    monitoring: 'Start-up, each shift and after a screen or magnet change',
    monitoringZh: '开机、每班以及筛网或磁选更换后',
    corrective: 'Stop, re-clean, inspect the lot, replace damaged parts and record',
    correctiveZh: '停机、重新清理、检查批次、更换损坏部件并记录',
    verification: 'Screen/magnet checks, challenge tests, foreign-material trend review',
    verificationZh: '筛网/磁选检查、挑战测试、异物趋势复核',
  },
  {
    step: 'CCP 3 — Milling / pressing / extraction',
    stepZh: 'CCP 3 — 研磨/压榨/提取',
    hazard: 'Metal wear, heat damage, equipment lubricant, undeclared process change',
    hazardZh: '金属磨损、热损伤、设备润滑油、未声明工艺变化',
    control: 'Preventive maintenance, temperature/feed control, lubricant control, process record',
    controlZh: '预防性维护、温度/进料控制、润滑油控制、工艺记录',
    limit: 'Site-validated equipment and process limits; no universal numeric limit is asserted here',
    limitZh: '现场验证的设备和工艺限值；本页不声称通用数值',
    monitoring: 'Per batch or at defined intervals; maintenance and process log',
    monitoringZh: '每批或按设定间隔；维护和工艺记录',
    corrective: 'Stop, inspect, segregate affected product, maintain/repair and re-qualify',
    correctiveZh: '停机、检查、隔离受影响产品、维护/修理并重新确认',
    verification: 'Maintenance review, product inspection, metal-wear trend',
    verificationZh: '维护复核、产品检查、金属磨损趋势',
  },
  {
    step: 'CCP 4 — Metal detection',
    stepZh: 'CCP 4 — 金属检测',
    hazard: 'Ferrous, non-ferrous and stainless-steel fragments',
    hazardZh: '铁磁性、非铁磁性和不锈钢碎片',
    control: 'In-line metal detector with reject device and locked settings',
    controlZh: '在线金属检测机、剔除装置和锁定设置',
    limit: 'Test pieces and sensitivity to be set for the actual product and equipment; site-validated, not copied from a generic table',
    limitZh: '试块和灵敏度按实际产品和设备设定；需现场验证，不能照抄通用表',
    monitoring: 'Start, end and at defined intervals; challenge each test piece',
    monitoringZh: '开机、收班和设定间隔；对每种试块做挑战',
    corrective: 'Hold product since the last good check, re-inspect or reject; investigate and repair',
    correctiveZh: '扣留上次合格检查以来的产品，重新检查或剔除；调查并维修',
    verification: 'Daily/weekly checks, annual validation, reject-device test',
    verificationZh: '每日/每周检查、年度验证、剔除装置测试',
  },
  {
    step: 'CCP 5 — Thermal treatment (if used)',
    stepZh: 'CCP 5 — 热处理（如使用）',
    hazard: 'Cyanogenic glycosides and vegetative pathogens, where the direct-edible route requires a validated heat step',
    hazardZh: '生氰糖苷和繁殖体病原菌（直接食用路线需要经验证热处理时）',
    control: 'Validated temperature/time combination and equipment control',
    controlZh: '经验证的温度/时间组合和设备控制',
    limit: 'Site-specific temperature/time validated for the product and target reduction; not stated here',
    limitZh: '按产品和目标降低量验证的现场温度/时间；本页不写具体值',
    monitoring: 'Continuous temperature/time record; batch record',
    monitoringZh: '连续温度/时间记录；批次记录',
    corrective: 'Re-process, hold or reject; validate the deviation before release',
    correctiveZh: '重新处理、扣留或拒收；偏差验证后再放行',
    verification: 'Thermal validation, record review, periodic product testing',
    verificationZh: '热验证、记录复核、定期产品检测',
  },
  {
    step: 'CCP 6 — Packing / sealing',
    stepZh: 'CCP 6 — 包装/封口',
    hazard: 'Loss of moisture/oxygen barrier, seal failure, foreign matter, wrong lot code',
    hazardZh: '防潮/隔氧失效、封口失败、异物、批号错误',
    control: 'Approved packaging, seal check, line clearance and lot coding',
    controlZh: '批准包装、封口检查、清线和批号控制',
    limit: 'Seal/leak specification and packaging bill of materials to be set per product; site limits pending',
    limitZh: '按产品设定封口/泄漏规格和包装物料清单；现场限值待定',
    monitoring: 'Start-up, each shift and after a packaging change',
    monitoringZh: '开机、每班以及包装变更后',
    corrective: 'Re-pack, re-label or reject; investigate the packaging change',
    correctiveZh: '重新包装、重新贴标或拒收；调查包装变更',
    verification: 'Seal-strength/leak test, line-clearance audit, label check',
    verificationZh: '封口强度/泄漏测试、清线审核、标签核对',
  },
];
