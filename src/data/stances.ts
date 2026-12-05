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
  methodology: {
    heading: '我们的看法',
    paragraphs: [
      '我们宁愿公开一个有边界的规格，也不愿给一个没有方法的精确数字。买方应索取受控规格书和对应批次 COA，再核对基准和方法是否一致。供应商两者都拿不出时，这本身就是采购信息，不必在数字的小数点后争论。',
    ],
  },
};
