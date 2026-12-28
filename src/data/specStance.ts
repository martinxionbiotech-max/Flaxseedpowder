// EN-only stance paragraphs for specification pages (closes the 'In our view' gap).
export type SpecStance = { heading: string; paragraphs: string[] };

export const SPEC_STANCE_EN: Record<string, SpecStance> = {
  "brown-flaxseed": { heading: 'In our view', paragraphs: ["We would buy brown seed when colour is not a selling point and the price has to work. What we would not accept is a lot sold as “food grade” without a stated route and a cleaning record — those two lines decide whether the same seed can go to a mill or only to feed."] },
  "golden-flaxseed": { heading: 'In our view', paragraphs: ["We would pay the golden premium only when the finished product shows the colour. Ask for the sorter record and compare the retained sample under your own light; if the buyer cannot see the difference in the final pack, brown seed is the better commercial call."] },
  "flaxseed-powder-40-mesh": { heading: 'In our view', paragraphs: ["We would trial 40 mesh first where the mixer is coarse-tolerant and dust is a nuisance. What we would not do is sign a container on a bench sample: a 40 mesh lot that segregates in your own mixer looks fine in a scoop."] },
  "flaxseed-powder-80-mesh": { heading: 'In our view', paragraphs: ["We would treat 80 mesh as the default trial grade and ask for the sieve stack, not just the mesh number. If moisture is close to the internal limit, expect clumps before any lab result shows it."] },
  "flaxseed-powder-120-mesh": { heading: 'In our view', paragraphs: ["We would only choose 120 mesh for slurries or as a minor ingredient. It is the grade where packing and transit matter most: a powder that was loose in a sample can arrive compacted, so plan a hopper trial."] },
  "flaxseed-oil": { heading: 'In our view', paragraphs: ["We would compare flaxseed oil on acid value, peroxide value and packing first, price second. A drum that travelled warm into a light warehouse can miss the specification it met at the press."] },
  "flaxseed-kernel-oil": { heading: 'In our view', paragraphs: ["We would ask for kernel oil only when flavour is part of the product. Otherwise the whole-seed oil is the fairer comparison — same ALA story, lower cost, and no need to explain a lighter taste."] },
  "flaxseed-hulls": { heading: 'In our view', paragraphs: ["We would buy hulls for fibre and water-holding, and test hydration at our own inclusion rate. A hull lot that sets in the bag is a storage failure, not a specification argument."] },
  "flaxseed-hull-powder": { heading: 'In our view', paragraphs: ["We would keep hull powder as its own line item. It behaves differently from whole hulls at the same dose, and quoting it on the hulls sheet misstates the particle form."] },
  "flaxseed-kernel": { heading: 'In our view', paragraphs: ["We would price the kernel on yield, not on the tonne. Ask how the hull was separated and whether the lot is whole or broken — that record is the identity, and it decides the flour you can make from it."] },
  "full-fat-flaxseed-powder": { heading: 'In our view', paragraphs: ["We would make moisture and peroxide the first questions on a full-fat powder, before protein. An oil-bearing powder that is not protected in transit will not be the same product on arrival."] },
  "defatted-flaxseed-powder": { heading: 'In our view', paragraphs: ["We would ask which extraction route produced the defatted powder and whether residual oil is on the sheet. Never swap it for full-fat powder by weight: the nutrition panel and the shelf life both change."] },
  "flaxseed-cake": { heading: 'In our view', paragraphs: ["We would buy cake as a feed-side ingredient and confirm residual oil and press route before price. If the supplier cannot say which press made the lot, the number on the sheet is an average, not a specification."] },
  "flaxseed-cake-powder": { heading: 'In our view', paragraphs: ["We would ask for the mesh and whether the lot was milled from a single press run. A blended cake powder smooths the residual-oil variation that a buyer is usually trying to control."] },
  "flaxseed-gum": { heading: 'In our view', paragraphs: ["We would screen gum on viscosity conditions and microbiological limits before anything else, then check the regulatory category in the destination market. It is a hydrocolloid purchase, not a seed purchase."] },
};

export const SPEC_STANCE_ZH: Record<string, SpecStance> = {
  "brown-flaxseed": { heading: '我们的观点', paragraphs: ["颜色不是卖点时我们就买棕色籽，价格要能算得过账。不会接受的是：一批货写着“食品级”，却没有说明路线和清理记录——这两行决定同一批籽能进磨粉线还是只能进饲料。"] },
  "golden-flaxseed": { heading: '我们的观点', paragraphs: ["只有在成品看得出颜色时，我们才付黄金籽的溢价。要色选记录，并在你自己的光源下比对留样；如果成品上看不出差别，棕色籽是更划算的决定。"] },
  "flaxseed-powder-40-mesh": { heading: '我们的观点', paragraphs: ["混合机吃得下粗颗粒、又怕扬尘时，我们会先试 40 目。不会凭台架样品就签一个柜：在自己机器里会分层的 40 目，用勺子看是看不出来的。"] },
  "flaxseed-powder-80-mesh": { heading: '我们的观点', paragraphs: ["我们把 80 目当作默认试产档，并且要筛组结果，不只要一个目数。水分接近内控限值时，先结块，再等检测数字报警。"] },
  "flaxseed-powder-120-mesh": { heading: '我们的观点', paragraphs: ["120 目我们只给浆料体系或少量配料用。这一档最怕包装和运输：样品里松散的粉，到货可能已经被压实，所以先做料斗试验。"] },
  "flaxseed-oil": { heading: '我们的观点', paragraphs: ["比较亚麻籽油，我们先看酸价、过氧化值和包装，其次才看价格。一路温热、进了亮仓库的桶，可能达不到出厂时的规格。"] },
  "flaxseed-kernel-oil": { heading: '我们的观点', paragraphs: ["只有风味本身就是产品的一部分时，我们才要籽仁油。其余情况全籽油是更公平的对照：同样的 ALA 故事，更低的价格，不必解释清淡口感。"] },
  "flaxseed-hulls": { heading: '我们的观点', paragraphs: ["买壳是为了纤维和持水，要在自己的添加量下做水化试验。一袋会结死的壳，是仓储失败，不是规格争议。"] },
  "flaxseed-hull-powder": { heading: '我们的观点', paragraphs: ["壳粉我们单独列一项。同样的添加量，它和整壳的表现不同；按壳的规格书报壳粉，粒径形态就说错了。"] },
  "flaxseed-kernel": { heading: '我们的观点', paragraphs: ["籽仁按出成率算价，不按吨价。要问清壳怎么分开的、这批是完整仁还是碎仁——那份记录就是身份，也决定你能做出什么粉。"] },
  "full-fat-flaxseed-powder": { heading: '我们的观点', paragraphs: ["全脂粉我们先问水分和过氧化值，再问蛋白。油就是产品本身；运输途中不保护，到货就不是同一批货了。"] },
  "defatted-flaxseed-powder": { heading: '我们的观点', paragraphs: ["脱脂粉要确认提取路线，并把残油写进规格书。不要按重量把它当全脂粉用：营养标签和保质期都会变。"] },
  "flaxseed-cake": { heading: '我们的观点', paragraphs: ["饼我们按饲料侧原料买，先确认残油和压榨路线再谈价。说不清哪台压榨机的，规格书上的数字就是平均值，不是规格。"] },
  "flaxseed-cake-powder": { heading: '我们的观点', paragraphs: ["饼粉要问目数，以及是不是单次压榨的饼磨的。拼配磨粉会把买方本来想控制的残油波动抹平。"] },
  "flaxseed-gum": { heading: '我们的观点', paragraphs: ["胶我们先把黏度条件、微生物限值筛一遍，再看目的国的法规归类。这是水胶体的采购，籽料规格书对它帮助不大。"] },
};
