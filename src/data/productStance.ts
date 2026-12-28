// EN-only stance paragraphs for product pages.
export type ProductStance = { heading: string; paragraphs: string[] };

export const PRODUCT_STANCE_EN: Record<string, ProductStance> = {
  "brown-flaxseed": { heading: 'In our view', paragraphs: ["We would not quote brown seed against golden on the same line. It is the working grade: buy it where colour is invisible in the finished product, and put the money into the cleaning record and the moisture figure instead."] },
  "golden-flaxseed": { heading: 'In our view', paragraphs: ["We would ask to see the sorter record before we discuss the premium. Golden is a separation claim; if the sample under your own light does not show it, you are paying for a word."] },
  "flaxseed-powder-40-mesh": { heading: 'In our view', paragraphs: ["We would send 40 mesh to a mixer that can take coarse granulation and hates dust. We would not approve it for a fine suspension, whatever the price says."] },
  "flaxseed-powder-80-mesh": { heading: 'In our view', paragraphs: ["We would start every new powder trial at 80 mesh. It is the grade where sieve stack and moisture decide the outcome, not the number on the label."] },
  "flaxseed-powder-120-mesh": { heading: 'In our view', paragraphs: ["We would treat 120 mesh as a specialty, not an upgrade. Plan the hopper, the bagging room and the sea freight before you plan the price."] },
  "flaxseed-oil": { heading: 'In our view', paragraphs: ["We would buy whole-seed oil for omega-3 value and judge it on acid value, peroxide value and how it was packed. If flavour is the point, this is the wrong oil."] },
  "flaxseed-kernel-oil": { heading: 'In our view', paragraphs: ["We would only quote kernel oil when the buyer has tasted the difference and wants it. For every other brief, whole-seed oil is the honest comparison."] },
  "flaxseed-hulls": { heading: 'In our view', paragraphs: ["We would specify hulls by hydration behaviour at our own dose, not by a fibre headline. Ask for flake or mill, and check moisture before the price."] },
  "flaxseed-hull-powder": { heading: 'In our view', paragraphs: ["We would keep hull powder on its own specification. Same origin as hulls, different particle form, different dose response — quoting them as one item creates disputes later."] },
  "flaxseed-kernel": { heading: 'In our view', paragraphs: ["We would compare kernel with whole seed on yield, not on the invoice. Dehulling costs seed; a kernel price that looks high per tonne may be the cheaper way to a clean flour."] },
  "full-fat-flaxseed-powder": { heading: 'In our view', paragraphs: ["We would ask for moisture and peroxide before protein on any full-fat powder. The oil is the product; protect it in transit or the specification will not survive arrival."] },
  "defatted-flaxseed-powder": { heading: 'In our view', paragraphs: ["We would confirm the extraction route and the residual-oil figure in writing. A defatted powder swapped into a full-fat recipe changes the label, not just the cost."] },
  "flaxseed-cake": { heading: 'In our view', paragraphs: ["We would buy cake for feed and ask which press made the lot. If the answer is “a blend”, the residual-oil number is an average you cannot rely on."] },
  "flaxseed-cake-powder": { heading: 'In our view', paragraphs: ["We would ask whether the cake powder came from a single press run. Milling blends the variation a buyer is usually paying to control."] },
  "flaxseed-gum": { heading: 'In our view', paragraphs: ["We would screen gum on viscosity conditions, microbiology and the destination's regulatory category. It is a hydrocolloid purchase, and the seed sheet tells you little about it."] },
};

export const PRODUCT_STANCE_ZH: Record<string, ProductStance> = {
  "brown-flaxseed": { heading: '我们的观点', paragraphs: ["我们不会把棕色籽和黄金籽放进同一行报价。它是干活的那一档：成品看不出颜色就买它，把钱花在清理记录和水分上。"] },
  "golden-flaxseed": { heading: '我们的观点', paragraphs: ["谈溢价之前，我们要求看色选记录。黄金是分离声明；在你的光源下样品看不出差别，你付的就是一个词。"] },
  "flaxseed-powder-40-mesh": { heading: '我们的观点', paragraphs: ["40 目发给能吃粗颗粒、又怕扬尘的混合机。细悬浮体系我们不批，价格再低也不批。"] },
  "flaxseed-powder-80-mesh": { heading: '我们的观点', paragraphs: ["新粉试产我们从 80 目起步。这一档决定结果的是筛组和水分，不是标签上的数字。"] },
  "flaxseed-powder-120-mesh": { heading: '我们的观点', paragraphs: ["120 目我们当 specialty（特种规格），不当升级版。先想好料斗、包装间和海运，再谈价格。"] },
  "flaxseed-oil": { heading: '我们的观点', paragraphs: ["全籽油我们买的是 ω-3 的价值，用酸价、过氧化值和包装来判。如果风味才是重点，这款油就不对。"] },
  "flaxseed-kernel-oil": { heading: '我们的观点', paragraphs: ["只有买方尝出差别并且要这个风味时，我们才报籽仁油。其他需求，全籽油是诚实的对照。"] },
  "flaxseed-hulls": { heading: '我们的观点', paragraphs: ["壳我们按自己添加量下的水化表现来定，不看纤维一个标题。要问清是片还是磨的，先核水分再谈价。"] },
  "flaxseed-hull-powder": { heading: '我们的观点', paragraphs: ["壳粉我们单独用自己的规格。和壳同源，但粒径形态不同、剂量响应不同——当成一项报，后面就会吵。"] },
  "flaxseed-kernel": { heading: '我们的观点', paragraphs: ["籽仁和整籽比出成率，不比发票价。脱壳要消耗籽；每吨看起来贵的籽仁，可能是做干净粉更便宜的路。"] },
  "full-fat-flaxseed-powder": { heading: '我们的观点', paragraphs: ["全脂粉我们先把水分和过氧化值问在前面，蛋白放后面。油就是产品；运输不保护，规格到货就守不住。"] },
  "defatted-flaxseed-powder": { heading: '我们的观点', paragraphs: ["脱脂粉要书面确认提取路线和残油。把脱脂粉换进全脂配方，改的是标签，不只是成本。"] },
  "flaxseed-cake": { heading: '我们的观点', paragraphs: ["饼我们按饲料买，并且要问清是哪台压榨机出的。答案如果是“拼的”，残油数字就是平均值，靠不住。"] },
  "flaxseed-cake-powder": { heading: '我们的观点', paragraphs: ["饼粉要问是不是单次压榨出的饼磨的。拼磨会把买方本想要控制的波动抹平。"] },
  "flaxseed-gum": { heading: '我们的观点', paragraphs: ["胶我们先筛黏度条件、微生物和目的国法规归类。这是水胶体的采购，籽料规格书说明不了多少。"] },
};
