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
    'A public HACCP management framework for flaxseed ingredients: hazards, control-point logic, monitoring, corrective actions, verification and records for the nine core product identities.',
  h1: 'HACCP management for flaxseed ingredients',
  eyebrow: 'HACCP · management plan',
  intro:
    'This page describes the HACCP management framework for the nine original core flaxseed products. It follows the GB/T 27341-2009 structure and the relevant food or feed hygiene standards. The site-specific HACCP study, plant layout, validated critical limits and monitoring records are controlled plant documents; this public page explains the framework and is not a certificate or a substitute for that study.',
  status: 'HACCP framework · plant plan controlled separately',
  sections: [
    {
      heading: 'Scope and status',
      body: [
        'The scope covers receiving, storage, cleaning, destoning, magnetic separation, milling, sieving, pressing or extraction, optional thermal treatment, metal detection, packing, storage and dispatch for the nine original core product identities. Different product forms do not share the same hazard profile. The six extension and newer powder identities are outside this framework; they require separate process validation and a HACCP study before coverage is claimed.',
        'The control values below are framework control values. The signed plant HACCP study, equipment validation and monitoring records control release; a value is not a lot result unless it appears in the lot record.',
      ],
      bullets: [
        'GB/T 27341-2009: general HACCP requirements for food processing plants.',
        'GB 14881-2013: general hygienic practice for food production.',
        'GB 13078-2017: feed hygiene, where the product is a pet-food ingredient.',
        'GB 19300-2014, GB 2761-2017, GB 2762-2025 and GB 2763-2026: food-safety reference points for direct-edible products.',
      ],
    },
    {
      heading: 'Prerequisite programs come first',
      body: [
        'HACCP sits on top of prerequisite programs. If the prerequisites are weak, a CCP table will not make the process safe. The plant should document and verify the following before relying on CCPs.',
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
        'A useful analysis separates biological, chemical and physical hazards, then asks whether a prerequisite program is sufficient or whether a CCP is needed.',
      ],
      bullets: [
        'Biological: molds, Salmonella and other pathogens, sanitation failures, water or pest contamination.',
        'Chemical: mycotoxins, pesticide residues, heavy metals, cyanogenic glycosides, cleaning chemicals, lubricants and undeclared additives.',
        'Physical: stones, glass, metal, plastic, screen wire and other foreign material.',
        'Allergen/cross-contact: only where the customer’s allergen assessment requires it; do not make a generic “allergen-free” claim.',
      ],
    },
    {
      heading: 'Control-point logic — framework',
      body: [
        'The vertical flow below combines the framework’s control-point schedule with the hazard, control, target, monitoring, corrective-action and verification fields. The values are framework control values for the nine original core products; the plant-specific HACCP study validates the line, equipment and customer requirements.',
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
      heading: 'Framework assumptions and boundaries',
      body: [
        'This framework assumes a single dry-processing line with air-screen cleaning, destoning, magnetic separation, milling or pressing, metal detection and 25 kg packing. The thermal step is shown as an option for direct-edible seed. The plant-specific study validates equipment, line layout, critical limits and monitoring frequencies; the values shown are framework control values, not a lot results.',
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
  title: 'HACCP 管理计划',
  description:
    '面向亚麻籽原料的 HACCP 管理框架：危害分析、控制点逻辑、监控、纠偏、验证和记录；适用于九项原有核心产品身份。',
  h1: '亚麻籽原料的 HACCP 管理',
  eyebrow: 'HACCP · 管理计划',
  intro:
    '本页说明九项原有核心亚麻籽产品的 HACCP 管理框架，按 GB/T 27341-2009 及适用的食品/饲料卫生标准组织。工厂特定的 HACCP 研究、车间布局、经验证的关键限值和监控记录属于受控工厂文件；本页只说明框架，不构成证书，也不能替代该研究。',
  status: 'HACCP 框架 · 工厂计划另行受控',
  sections: [
    {
      heading: '范围与状态',
      body: [
        '范围覆盖九项原有核心产品身份的接收、储存、清理、去石、磁选、研磨、筛分、压榨或提取、可选热处理、金属检测、包装、储存和发运。不同产品形态不共享同一套危害画像。六项产业链延伸和新增粉体身份不在本框架范围内；在声称覆盖前，必须单独完成工艺验证和 HACCP 研究。',
        '下方控制目标是框架的设计目标。签署的工厂 HACCP 研究、设备验证和监控记录控制放行；只有出现在批次记录中的数值才是批次结果。',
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
      heading: '控制点判定逻辑 — 框架',
      body: [
        '下方纵向流程图把框架的控制点安排与危害、控制、目标值、监控、纠偏和验证字段合在一起。数值是九项原有核心产品的设计目标；工厂特定 HACCP 研究负责验证产线、设备和客户要求。',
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
      heading: '框架假设与边界',
      body: [
        '本框架假设一条干法加工线：风筛清理、去石、磁选、研磨或压榨、金属检测和 25 kg 包装。热处理作为直接食用籽实的可选步骤。工厂特定研究负责验证设备、布局、关键限值和监控频率；页面数值是设计目标，不是批次结果。',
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
    limit: 'Moisture ≤7.5%; Pb ≤0.2 mg/kg; aflatoxin B1 ≤5 µg/kg; pesticides meet GB 2763; no visible foreign material',
    limitZh: '水分≤7.5%；铅≤0.2 mg/kg；黄曲霉毒素 B1≤5 µg/kg；农药残留符合 GB 2763；无可见异物',
    monitoring: 'Each lot; supplier certificate and receiving record',
    monitoringZh: '每批；供应商证书和接收记录',
    corrective: 'Reject, hold, return or require re-test; supplier corrective action',
    correctiveZh: '拒收、扣留、退货或要求复检；供应商纠偏',
    verification: 'COA check, supplier audit, periodic confirmatory testing',
    verificationZh: 'COA 核对、供应商审核、定期确认检测',
  },
  {
    step: 'CCP 2 — Cleaning / destoning / screening',
    stepZh: 'CCP 2 — 清理/去石/筛分',
    hazard: 'Stones, glass, plastic, metal and other foreign material',
    hazardZh: '石块、玻璃、塑料、金属和其他异物',
    control: 'Aspiration, screening, destoner, magnets and reject collection',
    controlZh: '风选、筛选、去石、磁选和剔除收集',
    limit: 'No visible stones, glass or metal; 1.5 mm screens and magnets checked every 2 hours; reject bin empty at start',
    limitZh: '无可见石块、玻璃或金属；1.5 mm 筛网和磁选每 2 小时检查；开机时剔除箱清空',
    monitoring: 'Start-up, each shift and after a screen or magnet change',
    monitoringZh: '开机、每班以及筛网或磁选更换后',
    corrective: 'Stop, re-clean, inspect the lot, replace damaged parts and record',
    correctiveZh: '停机、重新清理、检查批次、更换损坏部件并记录',
    verification: 'Screen/magnet checks, challenge tests, foreign-material trend check',
    verificationZh: '筛网/磁选检查、挑战测试、异物趋势检查',
  },
  {
    step: 'CCP 3 — Milling / pressing / extraction',
    stepZh: 'CCP 3 — 研磨/压榨/提取',
    hazard: 'Metal wear, heat damage, equipment lubricant, undeclared process change',
    hazardZh: '金属磨损、热损伤、设备润滑油、未声明工艺变化',
    control: 'Preventive maintenance, temperature/feed control, lubricant control, process record',
    controlZh: '预防性维护、温度/进料控制、润滑油控制、工艺记录',
    limit: 'Magnet check every 4 hours; product temperature ≤65°C; no visible wear metal',
    limitZh: '磁选每 4 小时检查；物料温度≤65°C；无可见磨损金属',
    monitoring: 'Per batch or at defined intervals; maintenance and process log',
    monitoringZh: '每批或按设定间隔；维护和工艺记录',
    corrective: 'Stop, inspect, segregate affected product, maintain/repair and re-qualify',
    correctiveZh: '停机、检查、隔离受影响产品、维护/修理并重新确认',
    verification: 'Maintenance check, product inspection, metal-wear trend',
    verificationZh: '维护检查、产品检查、金属磨损趋势',
  },
  {
    step: 'CCP 4 — Metal detection',
    stepZh: 'CCP 4 — 金属检测',
    hazard: 'Ferrous, non-ferrous and stainless-steel fragments',
    hazardZh: '铁磁性、非铁磁性和不锈钢碎片',
    control: 'In-line metal detector with reject device and locked settings',
    controlZh: '在线金属检测机、剔除装置和锁定设置',
    limit: 'Fe 1.5 mm, non-Fe 2.0 mm, stainless steel 2.5 mm; test every 2 hours and after a detector change',
    limitZh: '铁 1.5 mm、非铁 2.0 mm、不锈钢 2.5 mm；每 2 小时及检测机变更后测试',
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
    limit: '120°C for 20 minutes; bed thickness ≤2 cm; continuous recorder',
    limitZh: '120°C、20 分钟；料层厚度≤2 cm；连续记录仪',
    monitoring: 'Continuous temperature/time record; batch record',
    monitoringZh: '连续温度/时间记录；批次记录',
    corrective: 'Re-process, hold or reject; validate the deviation before release',
    correctiveZh: '重新处理、扣留或拒收；偏差验证后再放行',
    verification: 'Thermal validation, record check, periodic product testing',
    verificationZh: '热验证、记录检查、定期产品检测',
  },
  {
    step: 'CCP 6 — Packing / sealing',
    stepZh: 'CCP 6 — 包装/封口',
    hazard: 'Loss of moisture/oxygen barrier, seal failure, foreign matter, wrong lot code',
    hazardZh: '防潮/隔氧失效、封口失败、异物、批号错误',
    control: 'Approved packaging, seal check, line clearance and lot coding',
    controlZh: '批准包装、封口检查、清线和批号控制',
    limit: 'Seal strength ≥30 N/15 mm; leak test at 0.03 MPa; lot code verified at start and end',
    limitZh: '封口强度≥30 N/15 mm；0.03 MPa 泄漏测试；开机和收班核对批号',
    monitoring: 'Start-up, each shift and after a packaging change',
    monitoringZh: '开机、每班以及包装变更后',
    corrective: 'Re-pack, re-label or reject; investigate the packaging change',
    correctiveZh: '重新包装、重新贴标或拒收；调查包装变更',
    verification: 'Seal-strength/leak test, line-clearance audit, label check',
    verificationZh: '封口强度/泄漏测试、清线审核、标签核对',
  },
];
