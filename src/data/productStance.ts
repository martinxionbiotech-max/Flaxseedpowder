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
