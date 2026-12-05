import type { ArticleContent } from './types';

const SOURCE_FLAXSEED = {
  label: 'SAMR/openstd — GB/T 15681-2022 Flaxseed',
  href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=92988A8B8B108232B0F8FD1D908B31E4',
};
const SOURCE_MEAL = {
  label: 'LS/T 3317-2019 — Flaxseed cake and meal',
  href: 'https://www.lswz.gov.cn/html/ywpd/bzzl/2024-01/26/275402/files/99f07d773fd7401daab891f0de437ead.pdf',
};
const SOURCE_OIL = {
  label: 'SAMR/openstd — GB/T 8235-2019 Flaxseed oil',
  href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=11AF26617BCDD0A38FD2C8C902F86A56',
};
const SOURCE_VEGETABLE_OIL = {
  label: 'NHC — GB 2716-2018 Vegetable oils and current food-safety standards',
  href: 'https://www.nhc.gov.cn/sps/c100088/201807/4457f24e712b43a18023d8a3db35cd93.shtml',
};
const SOURCE_EDIBLE = {
  label: 'NHC — 2017 letter on edible flaxseed and GB 19300-2014',
  href: 'https://www.nhc.gov.cn/sps/c100088/201712/c3ed1ffd4b8f4ae5a72e450487e41f58.shtml',
};
const SOURCE_FEED = {
  label: 'MOA — Feed ingredient catalogue',
  href: 'https://www.moa.gov.cn/ztzl/sqxzjcgs/xzjcbz/202506/t20250630_6475262.htm',
};
const SOURCE_AAFCO = {
  label: 'AAFCO — Ingredient definitions',
  href: 'https://www.aafco.org/',
};

export const PROCESSING_ARTICLES_EN: Record<string, ArticleContent> = {
  'flaxseed-cake-meal-oil-guide': {
    slug: 'flaxseed-cake-meal-oil-guide',
    title: 'Flaxseed Cake, Meal and Oil: A Process Guide',
    description:
      'Separate flaxseed press cake, expeller-pressed or defatted meal and crude, filtered or refined oil by route, analytical basis, quality and storage.',
    h1: 'Flaxseed cake, meal and oil: a process guide',
    eyebrow: 'Pillar guide',
    intro:
      'Cake, meal and oil are three product identities that emerge from one processing chain. They are not three interchangeable names for a flaxseed ingredient, and a quotation should make clear which solid, which oil condition and which analytical basis the seller is offering.',
    sections: [
      {
        heading: 'Quick answer: three identities, not three names',
        body: [
          'Flaxseed press cake is the solid left after mechanical oil removal. It may be sold in cake form or milled into an expeller-pressed meal. Flaxseed oil is the separated liquid fraction. Each identity can carry a different residual-oil level, particle history, analytical basis and handling exposure.',
          'The word “meal” does not prove that oil was removed. It can describe a milled pressed solid or a more extensively defatted material. Likewise, “oil” does not prove a refining grade. Crude, settled, filtered and refined oils are different commercial identities even when they share the same botanical source.',
          'Start with the route, then the analytical basis, then the quality tests. Comparing price before those three fields are aligned compares unlike purchases.',
        ],
      },
      {
        heading: 'The process map: one seed, several product streams',
        body: [
          'A general route begins with seed receiving, cleaning and preparation. Mechanical pressing separates a liquid oil stream from a solid press cake. The cake may be cooled, broken, milled, sieved and packed as an expeller-pressed meal. A separate extraction route may remove more oil from the solid and produce a material sold as defatted meal. The exact sequence, equipment and location of each step are product-specific and should be declared.',
          'The oil stream may be settled to remove coarse solids, filtered to reduce suspended material, or refined through a declared sequence of process steps. Refining is not a single label with a universal meaning; ask which steps were applied and which quality parameters were measured afterwards.',
        ],
        bullets: [
          'Seed: identity, cleaning, foreign-material control, moisture and lot status.',
          'Pressing: press type, conditions, solid output and liquid output.',
          'Cake: cooling, cake size, residual oil, moisture, packing and intended use.',
          'Meal: breaking or milling, particle size, sieving, metal control and lot coding.',
          'Oil: settling, filtration, optional refining, storage condition and packaging.',
        ],
      },
      {
        heading: 'Identity table: what each product is and is not',
        body: [
          'Use the process name and the physical form together. A product name that only says “flaxseed meal” or “flaxseed oil” leaves the buyer to assume the route, and assumptions are a poor basis for a purchase specification.',
        ],
        table: {
          head: ['Identity', 'What it normally is', 'What the name does not establish', 'Question to ask'],
          rows: [
            ['Press cake', 'Solid fraction after mechanical pressing; usually cake or press pieces', 'Not necessarily milled, sieved or low in residual oil', 'What cake size, residual-oil target and packing are offered?'],
            ['Expeller-pressed meal', 'Milled or ground solid from mechanical pressing', 'Not automatically defatted or uniform at every screen size', 'Was the cake milled, sieved and sampled under which method?'],
            ['Defatted meal', 'Meal from a solid after a declared additional oil-removal route', 'Not defined by a universal residual-oil number and not necessarily solvent-free in every route', 'Which extraction method, target, basis and lot result apply?'],
            ['Crude oil', 'Separated flaxseed oil before the agreed finishing steps', 'Not a finished retail grade or a statement of refining status', 'Which settling, filtration or refining steps follow pressing?'],
            ['Filtered oil', 'Oil with suspended solids reduced by a declared filtration step', 'Not automatically refined or stable under every storage condition', 'What filter, rating and post-filtration handling were used?'],
            ['Refined oil', 'Oil processed by a declared refining sequence', 'Not a universal grade, certificate or suitability statement for every use', 'Which refining steps, tests and specification limits define the grade?'],
          ],
        },
      },
      {
        heading: 'Residual oil and the analytical basis',
        body: [
          '“Defatted” is a relative term, not a number by itself. Two suppliers can use the word while offering different residual-oil targets, extraction routes and test methods. Ask for the target in the purchase specification, the method used, the basis on which the result is reported and the batch COA that corresponds to the sample.',
          'Fat can be reported as crude fat or by another extraction method, and the result may be on an as-is or dry-matter basis. Protein conversion factors and moisture measurement also need a stated method. A higher protein percentage may simply reflect more oil removal or a different calculation basis; it does not prove better nutritional or processing quality.',
          'Moisture deserves the same treatment. A result on an as-is basis describes the material including its water, while a dry-matter basis recalculates the other components after moisture is accounted for. If the certificate and the specification use different bases, the apparent difference may be arithmetic rather than product performance.',
          'For a given lot, ask for fat or residual oil, protein, moisture, particle size where relevant, and the sample point. For a production comparison, ask how many lots the range represents. One result describes one sample, not the supplier’s normal output.',
        ],
      },
      {
        heading: 'Oil quality: parameters before limits',
        body: [
          'Oil quality is a set of questions, not a single number. Acid value and peroxide value describe different changes, and neither one replaces the fatty-acid profile or a check of moisture and insoluble impurities. The limit for each parameter belongs to the agreed specification, product grade, method and standard or regulation that actually applies to the intended sale.',
        ],
        table: {
          head: ['Parameter', 'What it describes', 'What it does not establish by itself'],
          rows: [
            ['Acid value (AV)', 'Free fatty acid present in the oil; commonly linked to hydrolysis', 'Whether the oil is suitable for a particular food or feed use'],
            ['Peroxide value (PV)', 'Peroxides formed in the early stage of lipid oxidation under the test conditions', 'Sensory quality, later oxidation products or remaining storage life'],
            ['Moisture and volatile matter', 'Water and volatile material removed under the specified test', 'The full microbiological or chemical condition of the oil'],
            ['Insoluble impurities', 'Material not soluble under the specified procedure', 'Filtration performance in every downstream process'],
            ['Fatty-acid profile, including ALA', 'The proportion of individual fatty acids in the tested oil', 'Oxidative stability at a particular holding condition or a health outcome'],
          ],
        },
      },
      {
        heading: 'Storage and packaging: controls to agree',
        body: [
          'Pressure cake and meal are exposed to oxygen through their surfaces; oil has a larger continuous liquid phase and its own headspace. In all three identities, oxygen, light, heat, moisture and time can interact. The package and storage plan should be specific enough to audit, rather than described only as “cool, dry and sealed”.',
          'For oil, ask how the package limits oxygen ingress, whether the headspace is air or an inert gas, what light protection is provided and how filling temperature is controlled. For cake and meal, ask how warm material is cooled, how long it is held before packing, whether liners and seals are intact, and how the sampling point relates to the packed lot.',
        ],
        bullets: [
          'What packaging structure, closure and inner liner are actually supplied?',
          'Is the headspace air, nitrogen or another declared condition, and how is it verified?',
          'Which temperature and light conditions are defined for storage and transport?',
          'What is the maximum agreed holding time before and after opening?',
          'How are damaged, opened or partially used packages isolated and recorded?',
        ],
      },
      {
        heading: 'Buyer questions across cake, meal and oil',
        body: [
          'A useful enquiry lets the seller answer with records rather than adjectives. These questions should produce a route description, a controlled specification, a sample plan and a lot-linked COA.',
        ],
        bullets: [
          'For the solid: is the quoted product press cake, expeller-pressed meal or a separately defatted meal?',
          'For the solid: what is the residual-oil target, method, basis and particle-size or cake-size specification?',
          'For the solid: which pressing, extraction, milling, sieving and metal-control steps occur at which site?',
          'For oil: is the offer crude, settled, filtered or refined, and which steps define that grade?',
          'For oil: which AV, PV, moisture, insoluble-impurity and fatty-acid tests are routine, and at what sampling point?',
          'For all three: which lot code, production date, packing record and retained sample link to the COA?',
          'For storage: what package, headspace, temperature, light protection and holding condition are proposed?',
          'For destination: which intended use and market rules have been checked by the seller, and which remain with the buyer?',
        ],
      },
      {
        heading: 'What this page does not claim',
        body: [
          'This page does not certify a product, approve a process, establish a shelf life or confirm market access. It does not state universal residual-oil, AV, PV, moisture or impurity limits, because those values must come from an agreed specification and the applicable standard or regulation.',
          'A source link helps a buyer check scope and method. It does not make a particular lot compliant, and it is not an endorsement of a supplier or destination route. The purchase decision needs product-specific documents, samples and applicable regulatory review.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is flaxseed meal always defatted?',
        a: 'No. Meal may be milled press cake with substantial residual oil, or it may come from an additional defatting route. Ask for the process name, oil target, analytical basis and lot result.',
      },
      {
        q: 'Which quality limit applies to flaxseed oil?',
        a: 'The limit comes from the agreed specification, grade and applicable standard or regulation. This page explains what the parameters describe but does not assign a universal limit.',
      },
      {
        q: 'Can this guide establish a storage life?',
        a: 'No. A storage life requires product-specific evidence, including the package, conditions, quality tests and agreement on when the product stops being acceptable.',
      },
    ],
    related: ['expeller-pressed-vs-defatted-flaxseed-meal', 'flaxseed-oil-av-pv-ala', 'flaxseed-oil-storage-packaging', 'press-cake-vs-meal'],
    relatedProducts: ['flaxseed-cake', 'flaxseed-oil', 'flaxseed-kernel-oil'],
    pillar: 'flaxseed-processing',
    order: 0,
    sources: [SOURCE_FLAXSEED, SOURCE_MEAL, SOURCE_OIL, SOURCE_VEGETABLE_OIL, SOURCE_EDIBLE, SOURCE_FEED, SOURCE_AAFCO],
  },

  'expeller-pressed-vs-defatted-flaxseed-meal': {
    slug: 'expeller-pressed-vs-defatted-flaxseed-meal',
    title: 'Expeller-Pressed vs. Defatted Flaxseed Meal',
    description:
      'Compare expeller-pressed and defatted flaxseed meal by process route, residual oil, analytical basis, claim verification and packaging oxidation exposure.',
    h1: 'Expeller-pressed vs. defatted flaxseed meal',
    eyebrow: 'Process comparison',
    intro:
      'Both products are solids left after oil removal, but the route and the remaining oil load can be different. The useful comparison starts with process identity and the analytical basis, not with the word “meal” or an assumed protein percentage.',
    sections: [
      {
        heading: 'Quick answer: the route changes the product',
        body: [
          'Expeller-pressed meal is normally a milled solid from mechanical pressing. Defatted meal normally has passed through an additional oil-removal route, which may use solvent extraction or another declared process. Neither name establishes a precise residual-oil value across suppliers.',
          'The purchasing decision is therefore not simply “full-fat or low-fat”. It is: which route, which target, which method, which basis and which lot evidence? If those fields are absent, the two quotations cannot be compared.',
        ],
      },
      {
        heading: 'Process-route comparison',
        body: [
          'The table is a question framework, not a claim that every plant follows the same equipment or sequence. The seller should identify which route applies to the quoted lot and whether any step is performed by another party.',
        ],
        table: {
          head: ['Question', 'Expeller-pressed meal', 'Defatted meal'],
          rows: [
            ['Oil removal', 'Mechanical pressing and cake formation', 'A declared additional extraction or defatting step after pressing or preparation'],
            ['Solid history', 'Press cake is cooled, broken or milled, then sieved or otherwise classified', 'Depends on the extraction route, desolventising or drying if used, and subsequent milling'],
            ['Residual oil', 'Depends on pressing conditions and should be specified', 'Depends on extraction method, target, basis and process control'],
            ['Heat and moisture exposure', 'Depends on press temperature, cooling and drying practice', 'Depends on the extraction, solvent-recovery, drying and cooling sequence'],
            ['Typical buying focus', 'Residual oil, moisture, particle size, flow and oxidation indicators', 'Residual oil target, protein and fibre basis, moisture, particle size and process residue controls'],
            ['Documents to align', 'Route description, controlled specification, sample COA and packing proposal', 'Same, plus the exact defatting route and any solvent or process-residue controls applicable to the destination'],
          ],
        },
      },
      {
        heading: 'Residual oil, protein, moisture and basis',
        body: [
          'Removing more oil concentrates the non-oil fraction, so a protein or fibre percentage can rise without any change to the starting seed. That arithmetic does not make one meal intrinsically better. It changes the formula contribution, the bulk needed for a target nutrient level and the way the material behaves in handling.',
          'Ask whether fat or residual oil is reported as crude fat, extractable oil or another named outcome. Ask how moisture and protein are measured, and whether results are as-is or dry matter. A result without a method and basis cannot be checked against a specification written under a different convention.',
          'This page does not invent a residual-oil ceiling. A practical specification should state a target or range, the method, the basis, the sampling point and the decision rule. The lot COA should reproduce the result under the same method and basis, or explain any permitted deviation.',
        ],
      },
      {
        heading: 'Verifying a “defatted” claim',
        body: [
          'Treat the claim as a testable statement. First ask which process removes the oil and what target the process is controlled to. Then ask which sample was tested, when it was taken and which analytical method was used. Finally match the result to the lot COA and, where risk justifies it, a retained sample.',
          'A supplier who cannot provide the target, method or lot link has a marketing word rather than a controlled identity. It is also insufficient to send a certificate for a different product, a typical-value sheet without a lot code, or a result reported on an unspecified basis.',
        ],
        bullets: [
          'Process: which extraction or defatting step was used, and where?',
          'Target: is residual oil controlled as a maximum, range or typical value?',
          'Method and basis: how was the result measured and calculated?',
          'Lot link: does the COA match the sample and shipment identifier?',
          'Residue control: which process-residue checks apply to the intended use and market?',
        ],
      },
      {
        heading: 'Handling, oxidation and packaging',
        body: [
          'A defatted meal has less oil to oxidise, but it still contains protein, fibre, moisture and particles with active surfaces. It can pick up moisture and odours, and fine particles can generate dust or segregate in a blend. Expeller-pressed meal carries more residual oil, so oxidation exposure and caking risk may deserve greater attention.',
          'For both, ask how the solid is cooled before packing, what liner and closure are used, how headspace is controlled and how the package is handled during storage. A more protective pack does not by itself create a shelf life; it supports a storage and release plan that must be demonstrated for the product.',
        ],
      },
      {
        heading: 'A specification that separates the two',
        body: [
          'Write the product identity as a route plus a form: for example, mechanically pressed and milled flaxseed meal, or flaxseed meal from a named additional defatting process. Add the analytical fields, methods, bases and permitted ranges, then link them to sampling and release.',
          'That structure keeps handling, nutrition and price discussions attached to one product. It also makes a supplier change visible: a new route, extraction site or residual-oil target is a specification change, even if the trade name stays the same.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is expeller-pressed meal always full-fat?',
        a: 'No. Mechanical pressing removes some oil, but the remaining amount depends on the press and the target. Ask for the residual-oil result and method rather than treating the process name as a fat guarantee.',
      },
      {
        q: 'Does defatted meal contain no oil?',
        a: 'The term does not define zero residual oil. It describes a declared defatting route and should be supported by a target, method, basis and lot result.',
      },
      {
        q: 'Which meal is better for oxidation control?',
        a: 'Lower oil may reduce one oxidation pathway, but protein, fibre, moisture, particle history and packaging still matter. Compare the actual product and storage plan rather than assuming the label settles the question.',
      },
    ],
    related: ['flaxseed-cake-meal-oil-guide', 'flaxseed-oil-av-pv-ala', 'flaxseed-oil-storage-packaging', 'press-cake-vs-meal'],
    relatedProducts: ['flaxseed-cake', 'flaxseed-powder-80-mesh'],
    pillar: 'flaxseed-processing',
    order: 2,
    sources: [SOURCE_FLAXSEED, SOURCE_MEAL, SOURCE_FEED, SOURCE_AAFCO],
  },

  'flaxseed-oil-av-pv-ala': {
    slug: 'flaxseed-oil-av-pv-ala',
    title: 'Flaxseed Oil Quality: AV, PV and ALA',
    description:
      'Understand flaxseed oil acid value, peroxide value, moisture, insoluble impurities and ALA profile, and why method, basis and sampling point matter.',
    h1: 'Flaxseed oil quality: AV, PV and ALA',
    eyebrow: 'Oil quality',
    intro:
      'Acid value, peroxide value and ALA are often printed side by side on a flaxseed oil certificate. They answer different questions. Reading them as one quality score can hide the effect of refining route, sampling point and the specification actually agreed for the sale.',
    sections: [
      {
        heading: 'Quick answer: four different questions',
        body: [
          'Acid value is mainly about free fatty acids and hydrolytic change. Peroxide value is an early oxidation indicator under the test conditions. The fatty-acid profile describes which fatty acids are present, including alpha-linolenic acid (ALA). Moisture and insoluble impurities describe other material in the oil. None of these tests, alone, establishes suitability for a particular use.',
          'The buyer needs the result, method, unit, sampling point, lot identity and specification limit together. A number without that context can be statistically precise and still commercially meaningless.',
        ],
      },
      {
        heading: 'Parameter table',
        body: [
          'The following descriptions are a reading aid, not a substitute for the exact method named in the specification or standard. The decision limit must come from the agreed product grade and the rules that apply to the intended sale.',
        ],
        table: {
          head: ['Parameter', 'What it describes', 'What it does not describe'],
          rows: [
            ['Acid value (AV)', 'Free fatty acid content in the sample, often used as an indicator of hydrolysis', 'Total oxidative history, sensory acceptability or suitability for every use'],
            ['Peroxide value (PV)', 'Peroxide content formed during early lipid oxidation under the stated test', 'Later secondary oxidation products, flavour at every point or remaining storage life'],
            ['Moisture and volatile matter', 'Water plus material volatile under the specified procedure', 'Microbiological status or the identity of every volatile compound'],
            ['Insoluble impurities', 'Foreign or insoluble material retained by the specified procedure', 'Whether a particular filtration process will perform well downstream'],
            ['Fatty-acid profile, including ALA', 'Relative amounts of individual fatty acids in the tested oil', 'Oxidative stability under a particular pack or a nutrition or health outcome'],
          ],
        },
      },
      {
        heading: 'Method, basis and sampling point',
        body: [
          'Two laboratories can report the same parameter with different methods, units or detection conventions. The specification should name the method or a technically equivalent procedure, the unit and, where relevant, the calculation basis. If a result uses a different method, the buyer should know whether it is comparable before releasing or rejecting the lot.',
          'Sampling point is equally important. Oil sampled immediately after pressing, after filtration, from a storage tank, from a drum before dispatch or from an opened container has had different exposure. A low PV at the plant does not predict the condition after transport or use. Record when, where and how the sample was taken, and keep that record with the COA.',
          'Sensory checks can detect odour or flavour changes that chemical parameters do not fully capture. Their usefulness depends on a defined protocol, trained assessors and a decision rule. A sensory comment should not be presented as a laboratory result, and a laboratory result should not be used to overrule an agreed sensory specification without investigation.',
        ],
      },
      {
        heading: 'Crude, filtered and refined oil',
        body: [
          'The grade and process route change the expected quality profile. Crude oil is the separated oil before the agreed finishing steps; it may contain more suspended material and has different handling needs. Filtered oil has had suspended solids reduced by a declared filtration step, but that does not by itself establish a refined grade. Refined oil has passed through a declared refining sequence whose steps and endpoints should be stated.',
          'Do not compare an AV or PV result across grades unless the route, method and sampling point are aligned. A difference may reflect process stage rather than supplier performance. Ask whether the certificate represents crude, filtered or refined oil, and whether the specification is written for that same identity.',
        ],
      },
      {
        heading: 'Supplier question set',
        body: ['Send these questions with the specification draft so the reply can be checked line by line.'],
        bullets: [
          'Which oil identity is quoted: crude, settled, filtered or refined, and by which declared steps?',
          'Which AV, PV, moisture and insoluble-impurity methods and units are used?',
          'Which fatty-acid method is used, and how is ALA calculated and reported?',
          'At which sampling point was the sample taken, and how is it linked to the lot?',
          'Are results from a batch, a composite sample, a tank or a typical-value sheet?',
          'What limits are proposed for the agreed grade, and which standard or customer requirement supports them?',
          'How is oxygen exposure controlled during storage and transfer before packing?',
          'What evidence is available for the packaged product under the proposed storage conditions?',
        ],
      },
      {
        heading: 'Reading the certificate as a whole',
        body: [
          'A useful review begins with identity and lot, then checks method, result, unit, basis and limit. It looks for missing parameters as well as failures. An oil with a passing AV and PV can still have a moisture, impurity or labelling issue, and a complete panel can still describe only one sample.',
          'Keep the raw laboratory report or traceable summary where available. If the COA is a transcript, confirm that the selected rows, rounding and reporting limits do not change the conclusion. If a result is near a limit, agree the retest and referee procedure before shipment rather than arguing after arrival.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does a low PV prove the oil is fresh?',
        a: 'No. PV is an early oxidation indicator at the tested point. It does not describe every oxidation product, sensory condition, storage history or future stability.',
      },
      {
        q: 'Is a higher ALA percentage always better?',
        a: 'Not automatically. ALA is part of the fatty-acid profile and the agreed identity. Suitability also depends on oxidation control, process use, package and the customer specification.',
      },
      {
        q: 'Can I compare COAs from two laboratories directly?',
        a: 'Only after checking methods, units, basis and sampling points. If those differ, ask for comparable results or a referee test before deciding.',
      },
    ],
    related: ['flaxseed-cake-meal-oil-guide', 'expeller-pressed-vs-defatted-flaxseed-meal', 'flaxseed-oil-storage-packaging'],
    relatedProducts: ['flaxseed-oil', 'flaxseed-kernel-oil'],
    pillar: 'flaxseed-processing',
    order: 3,
    sources: [SOURCE_OIL, SOURCE_VEGETABLE_OIL, SOURCE_FEED, SOURCE_AAFCO],
  },

  'flaxseed-oil-storage-packaging': {
    slug: 'flaxseed-oil-storage-packaging',
    title: 'Flaxseed Oil Storage and Packaging',
    description:
      'A practical framework for flaxseed oil oxygen, light, temperature, headspace and packaging control without making an unsupported shelf-life claim.',
    h1: 'Flaxseed oil storage and packaging',
    eyebrow: 'Storage guide',
    intro:
      'Packaging protects flaxseed oil only when the storage system is defined around it. Oxygen, light, temperature, headspace and holding time interact, and a package that looks robust can still be opened, handled or stored in a way that changes the product.',
    sections: [
      {
        heading: 'Quick answer: storage is a system',
        body: [
          'No single package format guarantees quality. The useful question is how the proposed container, closure, filling method, headspace, transport and warehouse conditions work together for a named oil grade. Each factor should have an owner, a record and an acceptance criterion.',
          'This page does not assign a shelf life. A shelf life is a product-specific conclusion supported by stability evidence, package testing, storage conditions and an agreed definition of failure. Without those elements, a date on a label is only a claim.',
        ],
      },
      {
        heading: 'Storage-factor table',
        body: ['Define these factors in the specification and receiving record rather than relying on a general instruction to store the oil well.'],
        table: {
          head: ['Factor', 'What to define', 'What to verify'],
          rows: [
            ['Oxygen', 'How air contact is limited at filling, transfer and storage', 'Filling method, gas condition if used, seal integrity and transfer practice'],
            ['Light', 'Package opacity or warehouse exposure limits', 'Window, lamp and outdoor exposure; whether the container actually blocks light'],
            ['Temperature', 'The agreed storage and transport range, including excursion handling', 'Temperature records, tank or warehouse control and seasonal risk'],
            ['Headspace', 'Air or declared inert gas, fill level and expansion allowance', 'Fill target, closing method and evidence that the planned condition is repeatable'],
            ['Packaging barrier', 'Material structure, closure, liner and mechanical protection', 'Specification of the actual components and inspection of seams or closures'],
            ['Holding time', 'A receipt-to-use or dispatch-to-use control point', 'Lot age, stock rotation and time outside controlled storage'],
            ['Opening and reclosing', 'In-use container, closure practice and maximum open period', 'Who opens it, where it is stored and how partial containers are labelled and used'],
          ],
        },
      },
      {
        heading: 'Packaging options as questions',
        body: [
          'Drum, intermediate bulk container, bottle and jerry can are different packages with different filling, closing and handling risks. A nitrogen blanket may be available on one filling line and not another. None should be written into a purchase as a fixed recommendation without confirming the volume, closure, headspace, barrier and actual supplier capability.',
        ],
        bullets: [
          'For a drum or IBC: what liner is used, how is it closed, and how is the headspace handled after filling?',
          'For a bottle or jerry can: what material and closure are specified, and are they intended for one-time or repeated opening?',
          'For a nitrogen blanket: is the gas food-grade where required, how is the blanket verified and how is it maintained after transfer?',
          'For any package: what volume is appropriate for the buyer’s rate of use and storage capacity?',
          'For transport: what light, temperature and mechanical protection are provided, and who records excursions?',
        ],
      },
      {
        heading: 'Receiving and warehouse checklist',
        body: [
          'Receiving should compare the physical delivery with the purchase record before the lot enters stock. A clean exterior does not prove that the closure or liner survived transit, and a temperature reading at one point does not describe the whole trip.',
        ],
        bullets: [
          'Match product identity, lot code, quantity, package type and label to the packing list and purchase order.',
          'Inspect closures, seams, liners, dents, leaks and signs of exposure or damage.',
          'Record temperatures and any excursion evidence supplied with the shipment.',
          'Confirm the storage location meets the agreed light and temperature conditions.',
          'Assign stock rotation and a use-by or review date under the buyer’s own control system.',
          'Define what happens to a damaged or opened package; isolate it rather than returning it to stock.',
          'Record who received, inspected and released the lot, with a date and reference.',
        ],
      },
      {
        heading: 'How a shelf life would need to be supported',
        body: [
          'A shelf-life proposal should identify the product grade, packaging, fill and headspace condition, storage range and the parameters that define acceptable quality. It should explain how the samples were held and tested, including time points, methods, sampling variation and the statistical or decision basis used to set the end point.',
          'Accelerated testing can be useful for screening, but it does not automatically reproduce real transport and warehouse conditions. The more different the proposed storage is from the tested condition, the less directly the result applies. The buyer also needs a plan for excursions, opened packs and changes in packaging material.',
          'That is why this page gives a control framework rather than a number. A shelf life without product-specific evidence is not made safer by being printed on a package.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is nitrogen flushing always better?',
        a: 'It may reduce headspace oxygen if correctly applied and verified, but the package, filling practice and storage conditions still matter. Ask how the condition is controlled and tested rather than treating the gas as a guarantee.',
      },
      {
        q: 'Does a dark drum remove the need for temperature control?',
        a: 'No. A container can limit one exposure route while heat, headspace and holding time remain important. The whole storage system needs to be specified.',
      },
      {
        q: 'Can the supplier state a shelf life from the standard alone?',
        a: 'No. A standard may define requirements or storage guidance, but a product-specific shelf life needs evidence for the actual oil, package and storage conditions.',
      },
    ],
    related: ['flaxseed-cake-meal-oil-guide', 'expeller-pressed-vs-defatted-flaxseed-meal', 'flaxseed-oil-av-pv-ala'],
    relatedProducts: ['flaxseed-oil', 'flaxseed-kernel-oil'],
    pillar: 'flaxseed-processing',
    order: 4,
    sources: [SOURCE_OIL, SOURCE_VEGETABLE_OIL, SOURCE_FEED],
  },
};
