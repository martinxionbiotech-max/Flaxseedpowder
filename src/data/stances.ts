export type Stance = {
  heading: string;
  paragraphs: string[];
};

export const EN_STANCES: Record<string, Stance> = {
  'flaxseed-powder-vs-meal': {
    heading: 'In our view',
    paragraphs: [
      'We would not approve a supplier on the word “meal” alone. Ask for the process route, the declared oil status and the mesh or sieve method; if those three items cannot be put into the specification, the quotes are not comparable. The exception is a customer specification that already names the exact process and treats both products as one controlled grade. Even then, verify the lot before repeating the order.',
    ],
  },
  'read-flaxseed-coa': {
    heading: 'In our view',
    paragraphs: [
      'We would read the method and the basis before the result, then match the lot ID to the shipment. A COA without a lot code or a method is a product sheet, not release evidence. Hold a retained sample and agree a referee method before the next order. The exception is a non-critical parameter used only for trend monitoring; it still needs a method, but it should not hold a shipment by itself.',
    ],
  },
  'full-fat-flaxseed-specifications': {
    heading: 'In our view',
    paragraphs: [
      'We would make fat, moisture, particle size and oxidation indicators the first page of a full-fat specification. A protein headline can hide a coarse or overheated powder. Ask for the sieve method and a storage trial, not only a typical analysis. The exception is a customer using the powder as a minor carrier; there, flow and absorption may matter more than ALA.',
    ],
  },
  'flaxseed-powder-guide': {
    heading: 'In our view',
    paragraphs: [
      'We would write the product identity before the mesh number. Whole-seed full-fat, partially defatted and cake-derived powders are different purchases, even when a supplier quotes the same screen size. Then require the sieve method, analytical basis, packing condition and a production-style sample. The exception is a closed customer specification that already locks those fields; even then, verify the lot and retained sample.',
    ],
  },
  'flaxseed-powder-mesh-selection': {
    heading: 'In our view',
    paragraphs: [
      'We would not default to 80 mesh because it sounds like a safe middle. Test 40, 80 and 120 with the same sieve method and the same dry-blend procedure, then record dust, feed stability, dispersion and clean-down. The winning sample is the one the line can run consistently, not the one with the finest number. The exception is a process already validated around one mesh.',
    ],
  },
  'flaxseed-powder-flow-dust-dispersion': {
    heading: 'In our view',
    paragraphs: [
      'We would ask for a lot sample and one method sheet before arguing about mesh. The useful evidence is a sieve distribution plus bulk density and a trial at the real transfer and mixing points. A single passing result cannot predict dust or segregation. If suppliers use different methods, normalise the test before comparing. The exception is a line with no meaningful dust or flow constraint.',
    ],
  },
  'flaxseed-powder-oxidation-storage': {
    heading: 'In our view',
    paragraphs: [
      'We would make packaging, sampling point and holding conditions part of the powder specification, not an afterthought. For every oil-bearing powder, ask when the oxidation sample was taken and how the pack limits oxygen, light and moisture. Accept limits only from the agreed specification or purchase contract. The exception is a short, fully contained trial; still retain a sealed reference sample.',
    ],
  },
  'flaxseed-quality-safety-guide': {
    heading: 'In our view',
    paragraphs: [
      'We would not treat a food-grade claim as a finished document check. Ask for the named product identity, the controlled specification, the lot COA and the destination route before comparing price. A standard tells the buyer which rulebook applies; it does not prove a lot. The exception is a buyer with a written, validated specification and sampling plan already in place. Even then, retained samples and a referee procedure should be agreed.',
    ],
  },
  'flaxseed-contaminants-testing': {
    heading: 'In our view',
    paragraphs: [
      'We would start a contaminant review with the intended route and destination, not a generic multi-panel certificate. The panel should follow the risk, the official rulebook and the method scope. A result outside the tested sample is an assumption, not evidence. Ask for the sampling point, method and basis with every line. The exception is an exploratory screen for supplier comparison; it still needs a named method and cannot replace a release decision.',
    ],
  },
  'flaxseed-sampling-retained-samples': {
    heading: 'In our view',
    paragraphs: [
      'We would write the sampling and retained-sample plan into the commercial agreement, not improvise it after a failed result. Lot definition, sample size, reduction, seals, storage and referee procedure should be accepted by both sides before shipment. A photograph of a bag is not a chain of custody. The exception is a sealed, single-use package where both parties agree that the package sample and retained portion are the same controlled unit.',
    ],
  },
  'flaxseed-food-feed-grade-paths': {
    heading: 'In our view',
    paragraphs: [
      'We would ask which use the seller is actually offering, then request the documents that support that route. A feed declaration does not become a food specification because the same seed can be eaten. A gum additive identity does not make flaxseed powder an additive. Price comparisons should stop until the route, standard, licence and customer documents align. The exception is a dual-use supplier with separate, verified lines and lot records for each route.',
    ],
  },
  'press-cake-vs-meal': {
    heading: 'In our view',
    paragraphs: [
      'We would quote pressed cake and milled meal as separate product identities. Cake has a different bulk density, oil exposure and grinding cost, so a price per tonne alone cannot compare the two. Ask for residual oil, particle size and the intended grinding step. The exception is a buyer who controls the mill on site; in that case, cake may be the better inbound form.',
    ],
  },
  'china-flaxseed-supplier-checklist': {
    heading: 'In our view',
    paragraphs: [
      'We would rank a Chinese flaxseed supplier on document consistency before price. The quotation, specification, COA and packing list should carry the same product identity, and two or three lots should be compared. A low quote with changing product names is not a saving. The exception is a validated long-term supplier with a documented change-control system; even then, audit the new lot.',
    ],
  },
  'china-flaxseed-sourcing-guide': {
    heading: 'In our view',
    paragraphs: [
      'We would not approve a Chinese flaxseed supplier from a certificate folder or a factory video alone. We would trace one identical product identity from quotation to specification, sample COA and packing list, then test that lot in the buyer’s process. A trader can qualify if document accountability is explicit; a manufacturer can fail if its records do not match. The exception is a validated repeat item, where documented change control may replace a full re-audit, not the lot check.',
    ],
  },
  'flaxseed-supplier-document-pack': {
    heading: 'In our view',
    paragraphs: [
      'We would make the document pack a versioned file, not a zip of unconnected PDFs. Every document should name the same legal seller, product identity, specification version and, where relevant, lot. A certificate is useful only after its issuer and scope are checked. The exception is an early enquiry, where a TDS and draft specification may start a conversation but cannot approve a supplier.',
    ],
  },
  'flaxseed-factory-audit-questions': {
    heading: 'In our view',
    paragraphs: [
      'We would audit the path of one lot, not the tidiness of a tour. Ask to see receiving, cleaning, milling, sieving, metal detection, packing and sample records for the same period, then reconcile dates and IDs. A video can show equipment exists; only records and observed practice show how the line is controlled. The exception is a documentary pre-screen before an onsite visit, not a substitute for it.',
    ],
  },
  'flaxseed-moq-packaging-lead-time': {
    heading: 'In our view',
    paragraphs: [
      'We would compare the delivered pack and total handling burden, not the smallest headline MOQ. A pallet or container term can force unwanted stock, while a larger pack can shift work to the buyer. Lead time should be defined by trigger, milestone and exclusions, and any change should refreeze the specification. The exception is a short trial where higher handling is acceptable if it reduces inventory risk.',
    ],
  },
  methodology: {
    heading: 'In our view',
    paragraphs: [
      'We would rather publish a specification with a visible boundary than a precise-looking number without a method. Buyers should ask for the controlled specification and the corresponding lot COA, then check whether the basis and method match. If a supplier cannot produce both, treat that as buying information rather than arguing about the decimal.',
    ],
  },
};

export const ZH_STANCES: Record<string, Stance> = {
  'flaxseed-powder-vs-meal': {
    heading: '我们的看法',
    paragraphs: [
      '我们不会只凭“饼、粕、粉”的名称批准供应商。先要求工艺路线、是否脱脂、目数与筛分方法；这三项写不进规格书，报价就不可比。例外是客户规格已经锁定同一工艺和等级；即便如此，也要在翻单前核对批次。',
    ],
  },
  'read-flaxseed-coa': {
    heading: '我们的看法',
    paragraphs: [
      '我们读 COA 的顺序是方法、基准、批号，最后才是结果。没有批号或方法的 COA 只是产品介绍，不是放行证据。下一单前应留样并约定仲裁方法。例外是只用于趋势观察的非关键参数；它仍要写方法，但不必单独成为扣货理由。',
    ],
  },
  'full-fat-flaxseed-specifications': {
    heading: '我们的看法',
    paragraphs: [
      '全脂粉规格的第一页应放脂肪、水分、粒度和氧化指标。只给一个蛋白数字，可能掩盖粗颗粒或过热粉。要筛分方法和储存试验，不只看典型值。例外是客户只把粉当少量载体；这种情况下，流动性和吸附性可能比 ALA 更重要。',
    ],
  },
  'flaxseed-powder-guide': {
    heading: '我们的看法',
    paragraphs: [
      '我们会先写产品身份，再写目数。整粒全脂、部分脱脂和饼来源粉是三种采购对象，即使供应商报出同一筛号也不能混比。随后要求筛分方法、分析基准、包装条件和生产状态样品。例外是客户受控规格已经锁定这些字段；即便如此，翻单前仍要核对批次与留样。',
    ],
  },
  'flaxseed-powder-mesh-selection': {
    heading: '我们的看法',
    paragraphs: [
      '我们不会因为 80 目听起来居中就默认选它。应使用同一筛分方法和同一干混程序比较 40、80、120 目，记录扬尘、给料稳定性、分散和清洗。能稳定跑通产线的样品才是合适选择，而不是数字最细的样品。例外是工艺已经围绕某一眼数完成验证。',
    ],
  },
  'flaxseed-powder-flow-dust-dispersion': {
    heading: '我们的看法',
    paragraphs: [
      '先索取目标批次样品和同一套方法，再讨论目数。有用的证据是筛组分布、堆积密度，以及在实际转料和混合点的试验记录。单张筛通过率不能预测扬尘或分级。供应商方法不同，就先统一测试口径再比较。例外是现场确实没有明显的扬尘或流动限制。',
    ],
  },
  'flaxseed-powder-oxidation-storage': {
    heading: '我们的看法',
    paragraphs: [
      '我们会把包装、取样点和暂存条件写进粉体规格，而不是留到事后补问。含油粉要说明氧化样品何时取得，以及包装如何限制氧气、光照和水分。限值只接受双方规格或合同中的约定。例外是短周期、完全受控的试验；即便如此也要留参考样。',
    ],
  },
  'flaxseed-quality-safety-guide': {
    heading: '我们的看法',
    paragraphs: [
      '我们不会把“食品级”说法当成一次完成的单证检查。比价前先要具名产品身份、受控规格、批次 COA 和目的国路径。标准说明该用哪本规则，不能证明某个批次。例外是买方已有书面且验证过的规格和取样计划；即便如此，也要约定留样和仲裁程序。',
    ],
  },
  'flaxseed-contaminants-testing': {
    heading: '我们的看法',
    paragraphs: [
      '污染物审查应从预期路线和目的国开始，而不是一张通用多项目证明。项目要跟着风险、官方规则和方法范围走。超出受检样品的结论只是假设，不是证据。每一项都应带取样点、方法和基准。例外是用于供应商比较的探索性筛查；它仍需具名方法，也不能替代放行决定。',
    ],
  },
  'flaxseed-sampling-retained-samples': {
    heading: '我们的看法',
    paragraphs: [
      '取样和留样计划应写进商业协议，而不是等结果不合格再临时补。批次定义、样品量、缩分、封条、储存和仲裁程序，都应在发运前由双方接受。一张包装袋照片不是监管链。例外是密封的一次性包装，且双方同意包装样与留样就是同一个受控单元。',
    ],
  },
  'flaxseed-food-feed-grade-paths': {
    heading: '我们的看法',
    paragraphs: [
      '先问卖方实际报的是哪种用途，再索取支持该路径的单证。饲料声明不会因为种子可食就变成食品规格；胶添加剂身份也不会让亚麻籽粉变成添加剂。路径、标准、许可和客户单证对齐前，不应比较价格。例外是双用途供应商，能够为两条路径分别提供已验证产线和批次记录。',
    ],
  },
  'press-cake-vs-meal': {
    heading: '我们的看法',
    paragraphs: [
      '压榨饼和研磨粕应作为两个产品身份报价。饼的堆积密度、油脂暴露和研磨成本不同，单看吨价不能比较。要问残余油、粒度和后续研磨步骤。例外是买方在自己的工厂控制研磨；这时饼可能是更合适的入厂形态。',
    ],
  },
  'china-flaxseed-supplier-checklist': {
    heading: '我们的看法',
    paragraphs: [
      '选中国亚麻籽供应商，我们先看文件一致性，再看价格。报价、规格、COA 和装箱单必须是同一产品身份，并比较两到三个批次。低价但产品名不断变化，不是节省。例外是已验证的长期供应商且有变更控制；新批次仍要审。',
    ],
  },
  'china-flaxseed-sourcing-guide': {
    heading: '我们的看法',
    paragraphs: [
      '我们不会凭一叠证书或一段工厂视频批准中国亚麻籽供应商。应先让同一个产品身份贯穿报价、规格、样品 COA 和装箱单，再在买方工艺中试这一批。贸易商只要文件责任清楚，也可以合格；工厂若记录对不上，同样不能通过。例外是已验证的重复采购项，书面变更控制可替代全面复审，但不能替代批次核对。',
    ],
  },
  'flaxseed-supplier-document-pack': {
    heading: '我们的看法',
    paragraphs: [
      '文件包应是带版本的文件，而不是互不关联的压缩 PDF。每份文件都要指向同一卖方主体、产品身份、规格版本，适用时还要对应同一批次。证明文件只有核对签发方和范围后才有用。例外是早期询盘，此时 TDS 和规格草案可以开启讨论，但不能据此批准供应商。',
    ],
  },
  'flaxseed-factory-audit-questions': {
    heading: '我们的看法',
    paragraphs: [
      '工厂审核应追一个批次的路径，而不是看参观路线是否整齐。索取同一时段的接收、清理、研磨、筛分、金探、包装和留样记录，再核对日期和编号。视频只能证明设备存在；只有记录和现场实践能说明产线如何受控。例外是现场访问前的文件预筛，不能替代现场审核。',
    ],
  },
  'flaxseed-moq-packaging-lead-time': {
    heading: '我们的看法',
    paragraphs: [
      '比较时应看交付包装和全部搬运负担，而不是最低的 MOQ 标题。托盘或整柜条件可能带来不需要的库存，更大的包装则可能把工作转给买方。交期要由触发点、节点和除外情形定义，任何变更都应重新锁定规格。例外是短周期试单；即使搬运负担较高，只要降低库存风险仍可接受。',
    ],
  },
  methodology: {
    heading: '我们的看法',
    paragraphs: [
      '我们宁愿公开一个有边界的规格，也不愿给一个没有方法的精确数字。买方应索取受控规格书和对应批次 COA，再核对基准和方法是否一致。供应商两者都拿不出时，这本身就是采购信息，不必在数字的小数点后争论。',
    ],
  },
};
