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
      'We would ask which use the seller is actually offering, then request the documents that support that route. A feed declaration does not become a food specification because the same seed can be eaten. A gum additive identity does not make flaxseed powder an additive. Price comparisons should stop until the route, standard, license and customer documents align. The exception is a dual-use supplier with separate, verified lines and lot records for each route.',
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
  'flaxseed-cake-meal-oil-guide': {
    heading: 'In our view',
    paragraphs: [
      'We would make the product route the first line of any flaxseed solid or oil specification. “Cake”, “meal” and “oil” are not enough until the pressing, additional defatting, milling and finishing steps are named. Then fix the analytical basis and the sampling point before comparing values. The exception is a legacy product with a locked, audited route; even then, a route change should trigger a new approval, not a silent substitution.',
    ],
  },
  'expeller-pressed-vs-defatted-flaxseed-meal': {
    heading: 'In our view',
    paragraphs: [
      'We would verify “defatted” with a target, method, basis and lot link, not a headline protein percentage. The protein number can rise simply because oil was removed, while the handling and oxidation profile still depends on the whole process. Put the extraction route and residual-oil target into change control. The exception is an exploratory sample for comparison; it still needs a method, and it cannot become a release specification without the full evidence.',
    ],
  },
  'flaxseed-oil-av-pv-ala': {
    heading: 'In our view',
    paragraphs: [
      'We would never choose a flaxseed oil from AV, PV or ALA alone. Read the grade and process route first, then the method, unit, sampling point and limit for each result. A certificate with a polished average but no lot or sample history is not a release document. The exception is a screening comparison between crude oils using one agreed method; it can rank a shortlist, but it should not authorize a shipment.',
    ],
  },
  'flaxseed-oil-storage-packaging': {
    heading: 'In our view',
    paragraphs: [
      'We would treat packaging as one control in a chain that runs from filling to the buyer’s open container. Oxygen, light, temperature, headspace and holding time need named limits and records, even when a nitrogen blanket or barrier pack is used. Do not accept a shelf life that is detached from those conditions. The exception is a sealed, tested trial pack under a fixed protocol; it still needs a defined end point and retained reference sample.',
    ],
  },
  'flaxseed-for-pet-food-guide': {
    heading: 'In our view',
    paragraphs: [
      'We would let the formula role choose the flaxseed form, then let the process and label check that choice. Ground seed, defatted meal, oil and fiber fractions are not interchangeable inputs, and an ALA value is not a complete nutrition claim. Ask for a production-style sample and a measured trial record. The exception is an early concept screen; it can narrow the forms, but it cannot replace nutrition-team review or destination clearance.',
    ],
  },
  'flaxseed-in-dog-food-formulation': {
    heading: 'In our view',
    paragraphs: [
      'We would separate three questions in a dog-food trial: what the form contributes analytically, how it runs on the line, and what the animals actually did under the test protocol. A palatability or stool observation is a result for that trial, not a product promise. Keep the control, actual addition rate and process settings attached. The exception is a single-batch feasibility run; it can reveal handling problems, not support a market claim.',
      'For a first dog-food trial, we would choose one declared form that matches the formula role and compare it with the current ingredient under the planned rate and process settings. If the supplier cannot name the form, route and lot evidence, we would pause rather than fill the gap with assumptions.',
    ],
  },
  'flaxseed-in-cat-food-formulation': {
    heading: 'In our view',
    paragraphs: [
      'We would not copy a dog-food flaxseed decision into cat food. Species, life stage, aroma, texture and the complete diet change the problem, especially in wet systems where dispersion and heat exposure differ. Test the chosen form in the real product and record palatability and texture under defined methods. The exception is a bench compatibility check; it can reject an obviously poor form, but it cannot establish nutritional adequacy.',
      'For a first cat-food trial, we would test oil and ground powder as separate routes and keep the rest of the base formula fixed. If a cat refuses the test or the texture moves, we would change one variable and rerun rather than mask the result with flavor or a process tweak. We would also keep any therapeutic claim out of the trial brief.',
    ],
  },
  'flaxseed-oil-vs-ground-flaxseed-in-pet-food': {
    heading: 'In our view',
    paragraphs: [
      'We would compare oil and ground flaxseed by the whole contribution, not by a slogan about concentration or naturalness. Oil brings a concentrated fat stream; ground seed brings fiber, bulk and particle handling as well. Match the form to the dosing stage, package and label, then trial it at the planned rate. The exception is a formula with no meaningful fiber or bulk constraint; even there, oxidation and label identity still need review.',
    ],
  },
  'flaxseed-fiber-in-pet-food': {
    heading: 'In our view',
    paragraphs: [
      'We would make the fiber source explicit before comparing a single number. Hulls, whole powder and blends differ in oil, protein, particle size and water behavior, and crude fiber is not total dietary fiber. Test water holding and texture in the real process, with a defined addition rate. The exception is a supplier screen using one agreed fiber method; it can narrow options, but it cannot promise a digestive outcome or set a universal inclusion level.',
    ],
  },
  'flaxseed-fractions-guide': {
    heading: 'In our view',
    paragraphs: [
      'We would make the first page of a fraction specification a process identity, not a product adjective. Name the starting stream, the separation or extraction route, the physical form and the analytical basis before showing any result. A fraction name cannot rescue a missing material balance, and a certificate cannot make two different purchased identities interchangeable. The exception is a closed customer specification that already locks every one of those fields; even then, verify the lot and retain a reference sample.',
    ],
  },
  'flaxseed-hulls-fiber-specification': {
    heading: 'In our view',
    paragraphs: [
      'We would not approve hulls from a fiber headline. Require the hull stream, residual-kernel basis, fiber method, particle-size method and foreign-material controls in the same specification. If the supplier sends only a typical fiber number, the sample is still unidentified. The exception is a non-critical screening sample; it can guide exploration, but it cannot release a production lot.',
    ],
  },
  'flaxseed-gum-viscosity-grade': {
    heading: 'In our view',
    paragraphs: [
      'We would treat a viscosity number as incomplete until concentration, temperature, hydration, shear and instrument conditions arrive with it. Then separate the additive or ingredient route from the functional trial. A high number and a food-additive standard do not prove fit for a particular formula. The exception is a frozen internal test method that both parties can reproduce; even then, a new source or process needs a new sample.',
    ],
  },
  'flaxseed-kernel-vs-whole-seed': {
    heading: 'In our view',
    paragraphs: [
      'We would write residual hull, broken kernel, fines and oil basis into the kernel specification before comparing it with whole seed. A clean sample says little about the separation balance or the next lot. Ask for the method and a production-style sample. The exception is a customer-defined identity that already controls those fields; it still needs a lot record and a change-notification rule.',
    ],
  },
  'flaxseed-kernel-oil-vs-seed-oil': {
    heading: 'In our view',
    paragraphs: [
      'We would not accept a kernel-oil quotation until the starting kernel stream, extraction and finishing route are attached to it. Then compare AV, PV, ALA, moisture and impurities by method and basis. “Kernel” is not a quality grade, and a single oxidation result is not a storage guarantee. The exception is an exploratory supplier screen; it can limit candidates, not approve a shipment.',
    ],
  },
  'flaxseed-hull-powder-vs-hulls': {
    heading: 'In our view',
    paragraphs: [
      'We would require the particle-size method, fine fraction, bulk or flow observation and sampling plan before calling hull powder a drop-in replacement for hulls. A trial sample should come from the delivered pack, not a hand-sieved preparation. The exception is a closed line already validated for one mill and one screen; any change to either should trigger a new trial.',
    ],
  },
  methodology: {
    heading: 'In our view',
    paragraphs: [
      'We would rather publish a specification with a visible boundary than a precise-looking number without a method. Buyers should ask for the controlled specification and the corresponding lot COA, then check whether the basis and method match. If a supplier cannot produce both, treat that as buying information rather than arguing about the decimal.',
    ],
  },

  "standards": {
    heading: 'In our view',
    paragraphs: [
      "We work from the route first, then the standard: a limit that applies to whole seed does not transfer to hulls or to gum. When a customer sends a specification we check which product identity it was written for before we check the number.",
    ],
  },
  "packaging-logistics": {
    heading: 'In our view',
    paragraphs: [
      "We would rather change the bag than argue about a rejected lot. Barrier, headspace and container temperature decide whether a lot arrives as it left, and those three are cheaper to fix than a claim.",
    ],
  },
  "quality-assurance": {
    heading: 'In our view',
    paragraphs: [
      "A specification sheet is what we intend to make; a COA is what one lot measured. We keep the two apart in every conversation, because merging them is how buyers end up releasing on paper alone.",
    ],
  },
  "export-supply": {
    heading: 'In our view',
    paragraphs: [
      "We would settle the destination market and its paperwork before the price. A quotation that ignores the import rule is cheap only until the container reaches the port.",
    ],
  },
  "technical-data": {
    heading: 'In our view',
    paragraphs: [
      "We would send the method and the basis with the number. A result without a method is a marketing line, and we would rather the buyer check our figure than trust it.",
    ],
  },
  "product-chain": {
    heading: 'In our view',
    paragraphs: [
      "We would not let a buyer quote a powder as a seed. Each step of the chain — pressing, dehulling, milling — makes a different product with its own specification, and the price follows the step, not the name.",
    ],
  },
  "factory": {
    heading: 'In our view',
    paragraphs: [
      "We would rather show a buyer the line than describe it. What we would not claim is a certified scope we cannot put in a document; location and process are facts, certificates are not ours to invent.",
    ],
  },
  "manufacturing-quality": {
    heading: 'In our view',
    paragraphs: [
      "Custom milling is an agreement about particle size, moisture and packaging, not a discount on the standard grade. We would write those three into the specification before quoting a custom run.",
    ],
  },
  "certifications": {
    heading: 'In our view',
    paragraphs: [
      "We would only list a certificate with its scope and issuing body. If a document cannot be produced on request, it should not appear on this site, and it does not.",
    ],
  },
  "rnd-lab": {
    heading: 'In our view',
    paragraphs: [
      "A lab result is only as good as the sample it came from. We would rather report the sampling plan than a single number, because the plan is what the buyer can repeat.",
    ],
  },

  "specifications": {
    heading: 'In our view',
    paragraphs: [
      "We would read a specification sheet as a statement of intent, not a result. The 15 sheets share one control frame on purpose: it lets a buyer compare identities line by line, and it makes the columns that differ — oil, ALA, mesh, colour — stand out rather than hide.",
    ],
  },
  "process": {
    heading: 'In our view',
    paragraphs: [
      "We would rather a buyer see which step makes which identity than memorise product names. Pressing, dehulling and milling each change the specification; once the route is clear, the quote stops being a name and starts being a set of measurable conditions.",
    ],
  },
  "haccp": {
    heading: 'In our view',
    paragraphs: [
      "A HACCP plan is only credible when the CCP logic can be argued from the hazard. We would show the nine core products in one frame and let a buyer challenge the decision at each step, rather than hand over a certificate and ask for trust.",
    ],
  },
  "products": {
    heading: 'In our view',
    paragraphs: [
      "We would not let a product grid stand in for a specification. Each tile here points to a distinct identity and its own sheet; the question to bring is which form your process can actually take, not which one is cheapest per tonne.",
    ],
  },
  "resources": {
    heading: 'In our view',
    paragraphs: [
      "We would rather be read against our own method than against a headline number. Each note states what it is based on and where it stops; where the industry has no settled answer, we say so instead of filling the gap.",
    ],
  },
  "food-applications": {
    heading: 'In our view',
    paragraphs: [
      "We would start a food project from the label, not the specification: what the pack can claim decides whether full-fat, defatted or gum is the right input. Then the numbers, not before.",
    ],
  },

  "applications": {
    heading: 'In our view',
    paragraphs: [
      "We would pick the application before the product: a kibble line, a dough and a suspension take different forms of the same seed. Start with what the process can handle, then let the mesh or oil decision follow.",
    ],
  },

  "about": {
    heading: 'In our view',
    paragraphs: [
      "We would rather be judged on what we can document than on a slogan. This page exists so a buyer can see who is behind the site and how the content is produced; if something here cannot be checked, it should not be here.",
    ],
  },
  "editorial": {
    heading: 'In our view',
    paragraphs: [
      "We would rather show a correction than quietly edit. Every number on this site has a stated basis, and when a source changes we say so instead of leaving the old figure to look current.",
    ],
  },

  "privacy": {
    heading: 'In our view',
    paragraphs: [
      "We keep the privacy policy to the data an enquiry actually carries: what you send us, why we need it and how long it stays. If a clause cannot be explained in one sentence, it should not be in the policy.",
    ],
  },
  "terms": {
    heading: 'In our view',
    paragraphs: [
      "We would rather a term be boring than clever. Prices, lead times and specifications are what a quotation says they are; this page only sets the frame in which that quotation is read.",
    ],
  },
  "cookies": {
    heading: 'In our view',
    paragraphs: [
      "We do not run an advertising or profiling stack, and the cookie policy says what is stored. If a tool cannot be described in plain words, it does not belong on the site.",
    ],
  },
  "accessibility": {
    heading: 'In our view',
    paragraphs: [
      "We treat an accessible page as part of the technical work, not a disclaimer. Where something does not work with a keyboard or a screen reader, we would rather fix the template than explain the limitation.",
    ],
  },
  "disclaimer": {
    heading: 'In our view',
    paragraphs: [
      "A technical page is a starting point for a specification conversation, not a warranty for a lot. We would rather state the boundary than let a reader infer a promise.",
    ],
  },
  "compliance": {
    heading: 'In our view',
    paragraphs: [
      "We would rather say which market a rule applies to than imply one answer for all. Where a requirement depends on the importer or the end use, the page says so.",
    ],
  },
  "declarations": {
    heading: 'In our view',
    paragraphs: [
      "A declaration is worth only what can be produced on request. We would rather list fewer claims and keep the documents behind them than widen the list.",
    ],
  },
  "contact": {
    heading: 'In our view',
    paragraphs: [
      "We would rather answer a vague enquiry with two clarifying questions than with a price. A quotation built on a guessed product form wastes both sides time.",
    ],
  },
  "corrections": {
    heading: 'In our view',
    paragraphs: [
      "We would rather publish that a number changed than let an old figure stand. A correction that is visible is cheaper than a reputation that is quietly wrong.",
    ],
  },

  "home": {
    heading: 'In our view',
    paragraphs: [
      "We would rather a buyer leave this site knowing which questions to ask their supplier than remembering our brand name. The specifications, the methods and the corrections are here so that the questions can be checked, not just read.",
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
  'flaxseed-cake-meal-oil-guide': {
    heading: '我们的看法',
    paragraphs: [
      '我们主张把工艺路线写在亚麻籽固体或油规格的第一行。只写饼、粕或油还不够，必须说明压榨、额外脱脂、研磨和精加工步骤；随后再固定分析基准和取样点，数字才有比较意义。例外是路线已锁定并审核过的长期产品；即便如此，路线变更也应重新批准，不能悄悄替换。',
    ],
  },
  'expeller-pressed-vs-defatted-flaxseed-meal': {
    heading: '我们的看法',
    paragraphs: [
      '核验“脱脂”要看目标、方法、基准和批次关联，而不是一个醒目的蛋白百分比。去油后蛋白数字可能自然上升，但搬运和氧化表现仍取决于整条工艺。应把提取路线和残油目标纳入变更控制。例外是用于比较的探索性样品；它仍需具名方法，缺少完整证据时不能变成放行规格。',
    ],
  },
  'flaxseed-oil-av-pv-ala': {
    heading: '我们的看法',
    paragraphs: [
      '我们不会只凭 AV、PV 或 ALA 选亚麻籽油。先看等级和工艺路线，再逐项核对方法、单位、取样点和限值。一张数字漂亮却没有批次或样品历史的证书，不是放行文件。例外是用同一方法筛选原油的初步比较；它可以缩小候选范围，但不能据此批准发货。',
    ],
  },
  'flaxseed-oil-storage-packaging': {
    heading: '我们的看法',
    paragraphs: [
      '包装是从灌装延伸到买方开封容器的一条控制链中的一环。即使使用充氮或高阻隔包装，氧气、光照、温度、顶空和停留时间也都需要明确限值和记录。脱离这些条件的保质期不应被接受。例外是密封、受控方案下的验证包装试验；它仍要定义终点并保留参考样。',
    ],
  },
  'flaxseed-for-pet-food-guide': {
    heading: '我们的看法',
    paragraphs: [
      '我们主张先让配方角色选择亚麻籽形态，再让工艺和标签检验这个选择。研磨种子、脱脂粕、油和纤维组分不能互换，ALA 数值也不等于完整营养声称。应索取生产型样品和可测量试验记录。例外是早期概念筛选；它能缩小形态范围，但不能替代营养团队审查和目的国核对。',
    ],
  },
  'flaxseed-in-dog-food-formulation': {
    heading: '我们的看法',
    paragraphs: [
      '狗粮试验要分开三个问题：形态在分析上贡献什么、在产线上如何运行、动物在试验方案下实际表现如何。适口性或粪便观察是这次试验的结果，不是产品承诺。对照、实际添加量和工艺设定必须一并保存。例外是单批可行性试机；它能暴露搬运问题，不能支持市场声称。',
      '第一次做狗粮试验时，我们会选与配方角色一致的一种明确形态，按计划比例和工艺设定与当前原料做对照。供应商说不清形态、工艺路线和批次证据时，我们宁可暂停，也不用假设把缺口补上。',
    ],
  },
  'flaxseed-in-cat-food-formulation': {
    heading: '我们的看法',
    paragraphs: [
      '我们不会把狗粮的亚麻籽决定照搬到猫粮。物种、生命阶段、气味、质构和完整日粮都会改变问题，湿粮中的分散与受热尤其不同。应在真实产品中测试选定形态，并按明确方法记录适口性和质构。例外是台面相容性检查；它可以排除明显不合适的形态，但不能证明营养完整。',
      '第一次做猫粮试验时，我们会把油和研磨粉当成两条独立路线，其他基础配方保持不变。猫拒食或质构变化时，先改一个变量重跑，不用香精或工艺小动作掩盖结果；试验任务书里也不写治疗声称。',
    ],
  },
  'flaxseed-oil-vs-ground-flaxseed-in-pet-food': {
    heading: '我们的看法',
    paragraphs: [
      '比较油和研磨亚麻籽要看整体贡献，而不是“更浓缩”或“更天然”的口号。油带来集中脂肪流，研磨种子则同时带来纤维、体积和颗粒搬运问题。应让形态匹配添加阶段、包装和标签，再按计划比例试验。例外是配方没有明显纤维或体积约束；即便如此，氧化和标签身份仍要审查。',
    ],
  },
  'flaxseed-fiber-in-pet-food': {
    heading: '我们的看法',
    paragraphs: [
      '比较单一数字之前，必须写明纤维来源。皮壳、整粉和复配物在油、蛋白、粒度和持水行为上不同，粗纤维也不是总膳食纤维。应在真实工艺中按明确添加量测试持水和质构。例外是用同一纤维方法筛选供应商；它能缩小选项，但不能承诺消化道结果或设定通用添加量。',
    ],
  },
  'flaxseed-fractions-guide': {
    heading: '我们的看法',
    paragraphs: [
      '我们主张把组分规格的第一页写成工艺身份，而不是产品形容词。先写起始流、分离或提取路线、物理形态和分析基准，再展示任何结果。名称补不上缺失的物料平衡，证书也不能让两个不同采购身份变成可互换。例外是客户规格已锁定全部字段；即便如此，仍要核对批次并留样。',
    ],
  },
  'flaxseed-hulls-fiber-specification': {
    heading: '我们的看法',
    paragraphs: [
      '我们不会凭一个纤维标题批准亚麻籽壳。壳流、残仁基准、纤维方法、粒径方法和外来物控制要写进同一份规格。只给典型纤维值的供应商，样品仍没有完成身份定义。例外是用于探索的非关键筛选样品；它可以缩小方向，但不能放行生产批次。',
    ],
  },
  'flaxseed-gum-viscosity-grade': {
    heading: '我们的看法',
    paragraphs: [
      '黏度数字若没有浓度、温度、水合、剪切和仪器条件，我们会视为不完整。随后要把添加剂或普通原料路径与功能试验分开。高数值和食品添加剂标准都不能证明适合某个配方。例外是双方都能复现的冻结内部方法；即便如此，新来源或新工艺也要重新取样。',
    ],
  },
  'flaxseed-kernel-vs-whole-seed': {
    heading: '我们的看法',
    paragraphs: [
      '在拿籽仁与整粒比较前，我们会把残壳、碎仁、细粉和油脂基准写进规格。干净样品不能说明分离平衡，也不能说明下一批。应索取方法和生产型样品。例外是客户已定义并控制这些字段；即便如此，仍要批次记录和变更通知规则。',
    ],
  },
  'flaxseed-kernel-oil-vs-seed-oil': {
    heading: '我们的看法',
    paragraphs: [
      '没有起始籽仁流、提取和精制路线，我们不会接受仁油报价。然后再按方法和基准比较 AV、PV、ALA、水分和杂质。“仁油”不是质量等级，单次氧化结果也不是储存保证。例外是探索性供应商筛选；它能缩小候选，不能批准发货。',
    ],
  },
  'flaxseed-hull-powder-vs-hulls': {
    heading: '我们的看法',
    paragraphs: [
      '在把壳粉当作壳的替代品前，我们会要求粒径方法、细粉比例、堆积或流动观察以及取样方案。试验样品应来自交付包装，而不是人工筛分的制备样。例外是已针对一台磨机和一套筛网验证的封闭产线；任一变化都应触发新一轮试验。',
    ],
  },
  methodology: {
    heading: '我们的看法',
    paragraphs: [
      '我们宁愿公开一个有边界的规格，也不愿给一个没有方法的精确数字。买方应索取受控规格书和对应批次 COA，再核对基准和方法是否一致。供应商两者都拿不出时，这本身就是采购信息，不必在数字的小数点后争论。',
    ],
  },

  "standards": {
    heading: '我们的观点',
    paragraphs: [
      "我们先看产品路线，再看标准：整籽的限值不会自动套到壳或胶上。客户发来规格书，我们先确认它写的是哪个身份，再核对数字。",
    ],
  },
  "packaging-logistics": {
    heading: '我们的观点',
    paragraphs: [
      "我们宁愿改包装，也不想为一批退货吵架。阻隔、顶空和柜温决定到货是否和出厂一样，这三项改起来比索赔便宜。",
    ],
  },
  "quality-assurance": {
    heading: '我们的观点',
    paragraphs: [
      "规格书是我们打算做成什么，COA 是某一批测到了什么。我们从不把两者混着说，混着说就是让买方只凭纸放行。",
    ],
  },
  "export-supply": {
    heading: '我们的观点',
    paragraphs: [
      "先定目的国和它的单证，再谈价格。忽略进口规则的报价，便宜到港为止。",
    ],
  },
  "technical-data": {
    heading: '我们的观点',
    paragraphs: [
      "我们把方法和基准跟着数字一起发。没有方法的数字只是宣传语；我们宁可让买方来核。",
    ],
  },
  "product-chain": {
    heading: '我们的观点',
    paragraphs: [
      "我们不让买方把粉按籽来报。压榨、脱壳、研磨每一步都造出不同产品、有自己的规格；价格跟着步骤走，不跟着名字走。",
    ],
  },
  "factory": {
    heading: '我们的观点',
    paragraphs: [
      "我们更愿意让买方看线，而不是听描述。拿不出文件的认证范围我们不写；位置和工艺是事实，证书不是我们能编的。",
    ],
  },
  "manufacturing-quality": {
    heading: '我们的观点',
    paragraphs: [
      "定制研磨是粒径、水分和包装的约定，不是标准档的折扣。这三项写进规格书，再谈定制报价。",
    ],
  },
  "certifications": {
    heading: '我们的观点',
    paragraphs: [
      "我们只列有范围和发证机构的证书。要不出扫描件的，就不该出现在这个站上，也不会出现。",
    ],
  },
  "rnd-lab": {
    heading: '我们的观点',
    paragraphs: [
      "检测结果的好坏取决于样品。我们宁可报取样方案，也不报一个孤零零的数字——方案是买方能复现的那部分。",
    ],
  },
  "specifications": {
    heading: '我们的观点',
    paragraphs: [
      "规格书是我们打算做什么，不是结果。15 张表共用一个控制框架，是为了让买方逐行对比，让不同的列——油、ALA、目数、颜色——显出来。",
    ],
  },
  "process": {
    heading: '我们的观点',
    paragraphs: [
      "我们更愿意让买方看清哪一步做出哪个身份。压榨、脱壳、研磨各自改变规格；路线清楚了，报价就从名字变成一组可测的条件。",
    ],
  },
  "haccp": {
    heading: '我们的观点',
    paragraphs: [
      "HACCP 计划只有在 CCP 逻辑能从危害推出来时才可信。我们把九个核心产品放在同一张框架里，让买方逐步质疑，而不是递一张证书求信任。",
    ],
  },
  "products": {
    heading: '我们的观点',
    paragraphs: [
      "我们不让产品格子代替规格书。每个格子指向一个独立身份和自己的规格；要带来的问题是你的工艺能吃哪种形态，而不是哪一吨最便宜。",
    ],
  },
  "resources": {
    heading: '我们的观点',
    paragraphs: [
      "我们更愿意被按方法读，而不是按标题数字读。每篇都写依据是什么、止步在哪；行业没有定论的地方，我们照说，而不填空。",
    ],
  },
  "food-applications": {
    heading: '我们的观点',
    paragraphs: [
      "食品项目我们从句标签开始，而不是规格书：包装能声称什么，决定该用全脂、脱脂还是胶。然后才是数字。",
    ],
  },
  "applications": {
    heading: '我们的观点',
    paragraphs: [
      "我们先定应用，再定产品：颗粒线、面团和悬浮液吃的是同一颗籽的不同形态。先看工艺能吃什么，再让目数或油脂去决定。",
    ],
  },
  "about": {
    heading: '我们的观点',
    paragraphs: [
      "我们更愿意凭能拿出文件的东西被判断，而不是靠一句口号。这个页面是让买方看到站背后是谁、内容怎么做的；核不到的，就不该在这。",
    ],
  },
  "editorial": {
    heading: '我们的观点',
    paragraphs: [
      "我们更愿意公开更正，而不是悄悄改。站上每个数字都有出处；来源变了就说明变更，而不是留着旧数字装作还新。",
    ],
  },

  "privacy": {
    heading: '我们的观点',
    paragraphs: [
      "隐私政策只写询盘真正带着的数据：你发了什么、我们为什么需要、留多久。一句话解释不清的条款，就不该出现在政策里。",
    ],
  },
  "terms": {
    heading: '我们的观点',
    paragraphs: [
      "条款我们宁愿平淡，不玩聪明。价格、交期和规格以报价单为准；这一页只界定报价被怎么读。",
    ],
  },
  "cookies": {
    heading: '我们的观点',
    paragraphs: [
      "我们没上广告或画像工具，Cookie 政策写清存了什么。说不明白的工具，就不该在站上。",
    ],
  },
  "accessibility": {
    heading: '我们的观点',
    paragraphs: [
      "我们把无障碍当作技术活的一部分，不是免责声明。键盘或读屏走不通，我们宁愿改模板，也不解释限制。",
    ],
  },
  "disclaimer": {
    heading: '我们的观点',
    paragraphs: [
      "技术页是规格沟通的起点，不是某一批货的保证。我们宁愿把边界写清，也不让读者读出一个承诺。",
    ],
  },
  "compliance": {
    heading: '我们的观点',
    paragraphs: [
      "我们宁愿说清哪条规则适用于哪个市场，也不暗示一个答案管所有人。要求取决于进口商或终用途的，页面就直说。",
    ],
  },
  "declarations": {
    heading: '我们的观点',
    paragraphs: [
      "声明的价值只在于能不能随时拿出文件。我们宁愿少列几条，也不把清单拉长。",
    ],
  },
  "contact": {
    heading: '我们的观点',
    paragraphs: [
      "含糊的询单，我们宁愿回两个澄清问题，也不回一个价格。按猜的形态报价，浪费双方时间。",
    ],
  },
  "corrections": {
    heading: '我们的观点',
    paragraphs: [
      "我们宁愿公开某个数字改过，也不让旧数字留着。看得见的更正，比悄悄错掉的名声便宜。",
    ],
  },

  "home": {
    heading: '我们的观点',
    paragraphs: [
      "买方离开本站时记住的应该是一串要问供应商的问题，而不是我们的品牌名。规格、方法和更正都摆在这里，是为了让这些问题能被核对，而不只是被读过。",
    ],
  },
};
