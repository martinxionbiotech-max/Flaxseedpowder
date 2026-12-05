import type { ArticleContent } from './types';

const SOURCE_FLAXSEED = {
  label: 'SAMR/openstd — GB/T 15681-2022 Flaxseed',
  href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=92988A8B8B108232B0F8FD1D908B31E4',
};
const SOURCE_EDIBLE = {
  label: 'NHC — 2017 letter on edible flaxseed and GB 19300-2014',
  href: 'https://www.nhc.gov.cn/sps/c100088/201712/c3ed1ffd4b8f4ae5a72e450487e41f58.shtml',
};
const SOURCE_OIL = {
  label: 'SAMR/openstd — GB/T 8235-2019 Flaxseed oil',
  href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=11AF26617BCDD0A38FD2C8C902F86A56',
};
const SOURCE_GUM = {
  label: 'NHC — GB 1886.175-2016 Food additive: flaxseed gum',
  href: 'https://www.nhc.gov.cn/sps/c100088/201609/3e5986f39db14d43b476973dd28cbe72.shtml',
};
const SOURCE_ADDITIVE_USE = {
  label: 'NHC — GB 2760-2024 food additive use standard and current food-safety standards',
  href: 'https://www.nhc.gov.cn/sps/c100088/202403/bda120e678df4a49a8beb90852559d7c.shtml',
};
const SOURCE_GB2761 = {
  label: 'NHC — GB 2761-2017 mycotoxin limits (official interpretation)',
  href: 'https://www.nhc.gov.cn/zwgk/jdjd/201704/ee3109697fa24ee4bb7a1030c924f406.shtml',
};
const SOURCE_GB2762 = {
  label: 'NHC — GB 2762-2025 contaminant limits announcement',
  href: 'https://www.nhc.gov.cn/sps/c100088/202509/5dc5e1e2b26d4d27a7913b9e71bbe931.shtml',
};
const SOURCE_GB2763 = {
  label: 'NHC — GB 2763-2026 pesticide MRL announcement',
  href: 'https://www.nhc.gov.cn/sps/c100088/202602/c0c4a9266f7e43cda1bf3bec59fc2786.shtml',
};
const SOURCE_FEED = {
  label: 'MOA — Feed ingredient catalogue',
  href: 'https://www.moa.gov.cn/ztzl/sqxzjcgs/xzjcbz/202506/t20250630_6475262.htm',
};
const SOURCE_FEED_HYGIENE = {
  label: 'SAMR/openstd — GB 13078-2017 Feed hygiene (verify current version)',
  href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=9E5467EA1922E8342AF5F180319F34A0',
};
const SOURCE_FDA = {
  label: 'FDA — Animal food and pet food (regulatory portal, not an ingredient approval)',
  href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds',
};

export const FRACTIONS_ARTICLES_EN: Record<string, ArticleContent> = {
  'flaxseed-fractions-guide': {
    slug: 'flaxseed-fractions-guide',
    title: 'Flaxseed Fractions: Hulls, Gum and Kernel',
    description:
      'Compare flaxseed hulls, gum, kernel, kernel oil and hull powder by starting material, separation route, particle form and specification for B2B buyers.',
    h1: 'Flaxseed Fractions: Hulls, Gum and Kernel',
    eyebrow: 'Pillar guide',
    intro:
      'A flaxseed fraction is a product made from a defined starting stream and a declared separation route. This guide maps the main fraction identities, the evidence behind their specifications and the questions that keep similarly named products comparable.',
    sections: [
      {
        heading: 'Quick answer: four coordinates define a fraction',
        body: [
          'A fraction is defined by its starting material, separation route, particle or physical form, and release specification. The words “hull”, “gum” or “kernel” are shorthand, not complete identities. Two suppliers can offer flaxseed hulls as a coarse screening fraction or an aspirated, milled stream. One gum may be a food additive; another may be a generic extract. Kernel oil can come from different kernel streams and finishing steps.',
          'Begin with what entered the process. Then record what was separated, what remained, how the material was reduced or purified, and which methods and limits define release. Once those coordinates align, analytical results and prices describe the same purchase. The useful question is not which fraction name is “better”, but whether a controlled fraction fits a particular application, process and regulatory route.'
        ],
      },
      {
        heading: 'Fraction map: follow the starting material',
        body: [
          'Cleaned whole seed enters dehulling, screening and aspiration, which create hull-rich and kernel-rich streams. Neither is automatically a finished product: each brings residual material, fines, broken pieces, moisture and contamination risks. The streams may be recombined, cleaned, milled, extracted or sold separately.',
          'Kernel can be pressed or extracted to kernel oil and kernel solid. Hull can become hull powder, feed gum extraction, or follow both routes. Separately, whole seed can be pressed to whole-seed oil and cake; cake may be milled or extracted to meal. These are parallel chains. Gum also needs an identity check because a food-additive standard and a generic extract may carry different scopes.'
        ],
        bullets: [
          'Whole seed retains hull, kernel and natural oil in their original association.',
          'Hull fraction comes from dehulling and separation and carries purity questions.',
          'Kernel fraction carries residual-hull, broken-kernel and fines questions.',
          'Kernel oil comes from a declared kernel stream and declared finishing steps.',
          'Hull powder is a milled hull-stream product, not another name for hulls.',
          'Whole-seed cake and oil start from intact seed, not from a separated kernel fraction.'
        ],
      },
      {
        heading: 'Identity table: five fractions and their boundaries',
        body: [
          'Use the process description and the physical form together. The table is a starting point for a specification conversation, not a grade list.'
        ],
        table: {
          head: ['Identity', 'What it normally means', 'What the name does not establish'],
          rows: [
            ['Flaxseed hulls', 'Hull-rich fraction from a declared dehulling, screening or aspiration route', 'Not a pure fibre isolate, kernel-free guarantee or finished powder'],
            ['Flaxseed hull powder', 'Milled and usually screened product from the hull stream', 'Not identical to hulls, whole-seed powder or a purity grade'],
            ['Flaxseed gum', 'Extracted, purified fraction from a declared seed or hull source', 'Not any viscous extract, a universal viscosity grade or automatically permitted in every use'],
            ['Flaxseed kernel', 'Kernel-rich fraction with a declared residual-hull allowance', 'Not necessarily hull-free or a standardised purity grade'],
            ['Flaxseed kernel oil', 'Oil from a declared kernel stream with declared finishing steps', 'Not interchangeable with whole-seed oil by name alone']
          ],
        },
      },
      {
        heading: 'Separation and yield: ask for the material balance',
        body: [
          'Seed size, moisture, tempering, equipment setting, screen condition and aspiration strength all affect dehulling. Screening and aspiration concentrate streams but also create oversize, undersize, intermediate and fines streams. Gum extraction adds a further extraction and purification chain. The supplier should identify the starting material, main process and delivered form without exposing proprietary parameters.',
          'A yield percentage needs a denominator: clean seed, dry matter, kernel feed, hull feed or packed product. It also needs rework, fines, moisture basis and calculation rules. This guide gives no yield values because they depend on the seed lot, plant, purity and basis.'
        ],
        bullets: [
          'What enters separation, at what moisture and after which cleaning?',
          'Which streams become hulls, kernel, fines, gum, hull powder or kernel oil?',
          'How are residual kernel in hulls and residual hull in kernel measured?',
          'Is yield based on clean seed, dry matter or finished product?'
        ],
      },
      {
        heading: 'Specification fields: make the method part of the number',
        body: [
          'A fraction specification should show how each result was generated. Fibre needs a basis and method; particle size needs a sieve or instrument method; viscosity needs full measurement conditions; oil needs an extraction method and moisture basis. Separate typical values, agreed ranges, guarantees and lot results, and state which one governs release.'
        ],
        table: {
          head: ['Field', 'What to define', 'Why it matters'],
          rows: [
            ['Fibre', 'Named measure, as-is or dry basis, method and result type', 'Different measures are not equivalents'],
            ['Purity', 'Hull or kernel content, foreign material and fines; sampling method', 'The name does not define separation quality'],
            ['Particle size', 'Aperture standard, sieve stack, sample size, action and residue reporting', 'A mesh word does not describe the distribution'],
            ['Viscosity', 'Concentration, temperature, hydration, shear, instrument and time', 'Different conditions give incomparable values'],
            ['Oil or residual fat', 'Extraction method, basis, process target and result type', 'Separation changes the solid analysed'],
            ['Moisture', 'Method, preparation, packing condition and acceptance limit', 'Moisture affects balance and stability'],
            ['Contaminants and hygiene', 'Route, destination, standard or customer limit, method and sampling plan', 'A generic panel is not a route-specific plan']
          ],
        },
      },
      {
        heading: 'Application logic: test the actual job',
        body: [
          'For hull products, test flow, dust, hydration and mixing in the real line. These are handling questions, not health claims; a coarse hull and a hull powder can behave differently in two systems. For gum, start with the viscosity method and intended matrix, because concentration, temperature, hydration, pH, salts and shear change the result. Additive identity and permitted use remain separate from function.',
          'For kernel oil, define source, extraction and finishing, then the relevant AV, PV, fatty-acid, moisture and impurity fields. Limits belong to the agreed specification and destination, not a universal article. Packaging and storage are part of the purchase because oil changes after the release sample.'
        ],
      },
      {
        heading: 'Buyer questions before comparing quotations',
        body: [
          'A useful enquiry turns a fraction name into a controlled purchase. Ask these questions together and request the answers in writing.'
        ],
        bullets: [
          'What exactly enters the fractionation or extraction process, and at which site?',
          'Which separation, purification, milling, extraction or finishing steps produce it?',
          'What residual material, fines or by-products may remain, and how are they controlled?',
          'Which analytical results are typical, ranged, guaranteed or lot-specific?',
          'What basis, method and laboratory sit behind each result?',
          'For gum, what concentration, temperature, hydration and shear conditions produced the viscosity result?',
          'Which food, feed, additive or pet-food route and destination are being assessed?',
          'Which sample, packaging, retained reference and change-notification commitments apply?'
        ],
      },
      {
        heading: 'What this page does not claim',
        body: [
          'This guide does not certify a supplier, product, site or destination, or establish food grade, feed grade or additive approval. It sets no universal viscosity, fibre, oil, moisture or contaminant limit and does not rank physical forms. Those conclusions need the current standard, agreed specification, lot evidence, intended use and destination review. A source link is not a batch result or a supplier certificate.'
        ],
      },
    ],
    faqs: [
      {
        q: 'Is hull powder simply hulls that have been milled?',
        a: 'It can be, but the specification still has to define the hull stream, milling and screening, particle size, purity and foreign-material controls.',
      },
      {
        q: 'Can two flaxseed gum viscosity results be compared directly?',
        a: 'Only when concentration, temperature, hydration, shear, measurement geometry, method and time are aligned. Otherwise they may describe different tests.',
      },
      {
        q: 'Is kernel oil always a higher-grade product than whole-seed oil?',
        a: 'No universal grade follows from the name. Kernel stream, extraction, finishing, limits, packaging and use must be defined and verified.',
      },
    ],
    related: [
      'flaxseed-hulls-fiber-specification',
      'flaxseed-gum-viscosity-grade',
      'flaxseed-kernel-vs-whole-seed',
      'flaxseed-kernel-oil-vs-seed-oil',
      'flaxseed-hull-powder-vs-hulls',
    ],
    relatedProducts: [
      'flaxseed-hulls',
      'flaxseed-hull-powder',
      'flaxseed-gum',
      'flaxseed-kernel',
      'flaxseed-kernel-oil',
    ],
    pillar: 'flaxseed-fractions',
    order: 0,
    sources: [SOURCE_FLAXSEED, SOURCE_EDIBLE, SOURCE_OIL, SOURCE_GUM, SOURCE_GB2761, SOURCE_GB2762, SOURCE_GB2763, SOURCE_FEED],
  },
  'flaxseed-hulls-fiber-specification': {
    slug: 'flaxseed-hulls-fiber-specification',
    title: 'Flaxseed Hulls: Fiber and Specification',
    description:
      'Flaxseed hulls, hull powder and whole-seed powder are different identities. Confirm separation, fibre basis, particle size and foreign-material controls.',
    h1: 'Flaxseed Hulls: Fiber and Specification',
    eyebrow: 'Fraction specification',
    intro:
      'Flaxseed hulls can be a useful fibre-rich stream, but the name does not define the fibre result, the purity of the separation or the physical form. This guide turns those questions into specification fields.',
    sections: [
      {
        heading: 'Quick answer: hulls are a fraction, not a fibre claim',
        body: [
          'Flaxseed hulls are the hull-rich material left after a declared separation. Hull powder is a milled, usually screened form of that stream. Whole-seed powder is milled whole flaxseed and includes kernel material and natural oil. These are different products even when all are described as brown or golden flaxseed ingredients.',
          'The specification should name the starting seed, separation route, physical form, fibre measure and method, basis, particle-size method, purity and foreign-material controls, moisture, packaging and intended route. Fibre also depends on residual kernel, separation efficiency and method, not on the word “hull”.'
        ],
      },
      {
        heading: 'Identity table: hulls, hull powder and whole-seed powder',
        body: [
          'Ask for the process route and a representative sample before treating any of these products as interchangeable.'
        ],
        table: {
          head: ['Product identity', 'Starting stream and form', 'What it is not'],
          rows: [
            ['Flaxseed hulls', 'Hull-rich fraction from dehulling, screening or aspiration; form must be specified', 'Not a pure fibre isolate, kernel-free guarantee or automatically a powder'],
            ['Flaxseed hull powder', 'Hull stream milled and usually screened to an agreed particle form', 'Not unmilled hulls, whole-seed powder or a guarantee of higher fibre or purity'],
            ['Whole-seed flaxseed powder', 'Whole cleaned seed milled without separating hull and kernel', 'Not a hull fraction; it includes kernel material and natural oil']
          ],
        },
      },
      {
        heading: 'Fibre and particle size: define both sides',
        body: [
          'Total dietary fibre, crude fibre and detergent-fibre measures are not interchangeable. Even with the same name, results change with preparation, moisture basis, method and calculation. State the measure and whether the limit is as-is or dry basis.',
          'A sieve result depends on aperture standard, screen stack, sample size, action, time and how residue is reported. A mesh name does not describe the distribution. Where dust, flow or mixing matter, request a range or distribution rather than one passing figure.'
        ],
        table: {
          head: ['Field to confirm', 'Why it changes the comparison', 'What to ask for'],
          rows: [
            ['Fibre measure', 'Different measures describe different fractions', 'Exact method, unit and whether the result is total, soluble or insoluble'],
            ['Analytical basis', 'As-is and dry-matter results are not directly comparable', 'Moisture basis, preparation and calculation'],
            ['Result type', 'Typical, range, guarantee and lot result have different roles', 'Which value governs release and which appears on the COA'],
            ['Purity and residual kernel', 'Kernel changes composition and may affect oil, fibre and flow', 'Separation method, purity test and residual-kernel report'],
            ['Particle size', 'A mesh name hides distribution and fines', 'Aperture standard, sieve sequence, sample size, action, time and residue report']
          ],
        },
      },
      {
        heading: 'Separation, purity and foreign matter',
        body: [
          'Hull quality runs from receiving through cleaning, dehulling, screening and aspiration. Ask how hull is separated from kernel, which intermediate streams form, whether fines or residual kernel are recycled, and how recontamination is prevented. A screen or aspiration change can alter the product without a name change.',
          'Foreign-material control should name the risk and the point of control. Stones, sand, sticks, other seed, metal and packaging are not equivalent. State the sampling point, method, acceptance criteria and rejection route. “Clean” is not a control plan. Define purity in product terms, then agree the measurement method.'
        ],
        bullets: [
          'Which screen or aspiration steps define the hull stream?',
          'What residual-kernel allowance and purity test apply?',
          'Which foreign materials are controlled, where and by which method?',
          'Are fines removed, retained or recombined?',
          'Which lot code and retained sample connect the delivery to release?'
        ],
      },
      {
        heading: 'Application checks without health claims',
        body: [
          'Hulls may be considered for fibre handling, bulk, water uptake or visible particles, but those outcomes need testing. Absorption, mixing, dust, segregation and colour vary with particle size, residual kernel, moisture and formula. A bench sample may behave differently in a mixer, extruder or transfer line.',
          'A fibre figure is not a health benefit, digestive effect or permitted claim. Claims depend on product, use, destination and labelling rules. Confirm the food or feed route and customer specification; the same sample can require different evidence in different markets.'
        ],
      },
      {
        heading: 'A specification sequence for hulls',
        body: [
          'Write identity, form, methods and limits in that order: seed and lot, separation, hull or hull powder, fibre and basis, particle-size method, purity and foreign matter, moisture, route-specific microbiology and contaminants, packaging and sampling. Then compare price and quantity.',
          'Request a production-style sample and a specification version the supplier will repeat on a COA. A hand-picked sample or conversation-only method leaves the comparison provisional.'
        ],
      },
    ],
    faqs: [
      {
        q: 'Are flaxseed hulls a pure fibre product?',
        a: 'No. Hulls may contain residual kernel, fines and other material within the agreed specification. Fibre and purity criteria are separate fields.',
      },
      {
        q: 'Is a higher fibre number always better?',
        a: 'Not necessarily. Tie the number to a method and basis, then check flow, labelling and destination requirements.',
      },
      {
        q: 'Can hull powder replace whole-seed powder?',
        a: 'No. Whole-seed powder includes kernel and natural oil; hull powder comes from the hull stream, with a different composition and basis.',
      },
    ],
    related: ['flaxseed-fractions-guide', 'flaxseed-gum-viscosity-grade', 'flaxseed-hull-powder-vs-hulls'],
    relatedProducts: ['flaxseed-hulls', 'flaxseed-hull-powder'],
    pillar: 'flaxseed-fractions',
    order: 1,
    sources: [SOURCE_FLAXSEED, SOURCE_EDIBLE, SOURCE_GB2761, SOURCE_GB2762, SOURCE_GB2763, SOURCE_FEED_HYGIENE, SOURCE_FEED],
  },
  'flaxseed-gum-viscosity-grade': {
    slug: 'flaxseed-gum-viscosity-grade',
    title: 'Flaxseed Gum: Viscosity, Grade and Function',
    description:
      'Compare flaxseed gum by extraction identity, viscosity conditions, purity, microbiology and food-additive route. Viscosity values need test conditions.',
    h1: 'Flaxseed Gum: Viscosity, Grade and Function',
    eyebrow: 'Fraction function',
    intro:
      'Flaxseed gum is sold into a vocabulary of viscosity, grade and function, yet those words do not have a comparable meaning without a declared identity and test method. This guide separates the measurement from the marketing.',
    sections: [
      {
        heading: 'Quick answer: viscosity is a measurement, not a grade',
        body: [
          'Flaxseed gum identity depends on the seed or hull source, extraction and purification route, physical form and specification. The Chinese food-additive standard defines one route; a generic extract may follow another. Confirm the identity before discussing grade.',
          'Viscosity depends on concentration, temperature, hydration, shear, measurement geometry, pH and salts. Two values cannot be ranked unless those conditions align, and a higher value is not automatically better. Function must be demonstrated in the real formula and process; this page makes no health or therapeutic claim.'
        ],
      },
      {
        heading: 'Viscosity-condition table: ask before comparing numbers',
        body: [
          'Treat a viscosity result as a set of conditions plus a value. Ask the supplier to report the preparation and measurement together, then decide whether the test is relevant to the buyer’s system.'
        ],
        table: {
          head: ['Condition', 'What to record', 'Why it can change the result'],
          rows: [
            ['Concentration', 'Gum solids, preparation basis and dispersion method', 'Concentration changes the measured viscosity'],
            ['Temperature', 'Dispersion and measurement temperatures, including heating or cooling', 'Hydration and flow can change with temperature'],
            ['Hydration time', 'Timing start, holding method and time before measurement', 'Partial hydration may not represent the final system'],
            ['Shear or mixing', 'Equipment, speed, time, shear history and rest period', 'Structure can change with shear and recovery'],
            ['Measurement method', 'Instrument, spindle or geometry, speed or shear rate, time and calculation', 'Instruments and settings are not interchangeable'],
            ['Medium and pH', 'Water quality, pH, salts, co-solutes and other hydrocolloids', 'The matrix changes hydration and response'],
            ['Reporting', 'Temperature, units and whether it is a single point or profile', 'A number without units or temperature is incomplete']
          ],
        },
      },
      {
        heading: 'Grade, purity and microbiology: fields to confirm',
        body: [
          '“Food grade” and “high viscosity grade” are commercial shorthand. They should resolve into a named product, a controlled specification and lot evidence. The fields below are prompts for that specification, not universal limits.'
        ],
        table: {
          head: ['Field', 'What the specification should establish', 'Evidence to request'],
          rows: [
            ['Identity and source', 'Seed or hull source, extraction, purification, form and intended route', 'Product name, process, standard reference and specification version'],
            ['Purity', 'Composition, foreign material or residual fractions; method and basis', 'Method, result type and sampling point'],
            ['Moisture or drying loss', 'Preparation, method and agreed limit for the finished form', 'Lot COA and method reference'],
            ['Ash or other markers', 'Which markers are controlled and whether typical, ranged or guaranteed', 'Method, unit and release limit'],
            ['Viscosity', 'Concentration, temperature, hydration, shear, instrument and time', 'Test conditions, units and curve or single value'],
            ['Microbiology', 'Organism or indicator, method, sample size, limit and laboratory', 'Lot result, method and sampling plan'],
            ['Contaminants', 'Food or feed route, current standard or customer limit, method and destination', 'Route-specific release evidence']
          ],
        },
      },
      {
        heading: 'Food-additive route versus generic ingredient route',
        body: [
          'In China, GB 1886.175-2016 is the national food safety standard for food-additive flaxseed gum. GB 2760-2024 sets permitted categories and use conditions; check the current version and exact category. A product standard does not allow every gum in every food at any level.',
          'A generic food-ingredient extract can have a different identity, labelling and destination route. Ask which route the supplier claims and which documents support it. An FDA portal is not FDA approval, and a Chinese standard, licence or COA does not establish entry elsewhere.'
        ],
        bullets: [
          'Is the material a food additive, a generic food ingredient or another route?',
          'Which current GB 2760 category applies, and who checked the product and destination?',
          'Which claims are identity claims rather than approval claims?',
          'Does the document pack identify manufacturer, specification, lot and destination?'
        ],
      },
      {
        heading: 'Function: test in the intended matrix',
        body: [
          'Gum function is system-specific. Hydration, concentration, shear, pH, salts and other hydrocolloids can change the result. The buyer needs a trial reflecting the actual dispersion, hold, heat and cooling steps.',
          'Define success before the trial: viscosity at a stated point, suspension, water binding, texture, syneresis, appearance or process stability. Record formula, mixing order, equipment and conditions. Do not turn one bench result into a universal use level or health claim. A grade without a specification is a label; a specification without a lot result is only a target.'
        ],
      },
      {
        heading: 'Buyer checklist',
        body: [
          'Start with the identity route, then request the viscosity method, purity and microbiology fields, and finally test the material in the intended system.'
        ],
        bullets: [
          'Product identity and extraction source, including seed or hull starting material',
          'Food-additive or generic ingredient route, with standard and category checked',
          'Full viscosity conditions, not only the headline number',
          'Purity, moisture, ash, microbiology, contaminants and the methods behind them',
          'Production-style sample, packaging, sampling plan and retained sample',
          'Written notice for source, process or standard-version changes'
        ],
      },
    ],
    faqs: [
      {
        q: 'Is higher flaxseed gum viscosity always better?',
        a: 'No. Read viscosity with concentration, temperature, hydration, shear and method. A useful value in one system may fail in another.',
      },
      {
        q: 'Does GB 1886.175-2016 establish US FDA status?',
        a: 'No. It is a Chinese standard for a defined food additive. US FDA status, permitted use and labelling are separate checks.',
      },
      {
        q: 'Can a generic flaxseed gum be used in every food?',
        a: 'No. Use depends on current permitted categories and conditions. A generic ingredient route may differ, and product and destination still need review.',
      },
    ],
    related: ['flaxseed-fractions-guide', 'flaxseed-hulls-fiber-specification', 'flaxseed-kernel-vs-whole-seed'],
    relatedProducts: ['flaxseed-gum', 'flaxseed-hulls'],
    pillar: 'flaxseed-fractions',
    order: 2,
    sources: [SOURCE_GUM, SOURCE_ADDITIVE_USE, SOURCE_FLAXSEED, SOURCE_FDA, SOURCE_FEED],
  },
  'flaxseed-kernel-vs-whole-seed': {
    slug: 'flaxseed-kernel-vs-whole-seed',
    title: 'Flaxseed Kernel vs. Whole Seed',
    description:
      'Whole flaxseed and dehulled kernel differ in identity, residual hull, broken-kernel content, oil basis and yield. Compare the fraction and the method.',
    h1: 'Flaxseed Kernel vs. Whole Seed',
    eyebrow: 'Fraction identity',
    intro:
      'A kernel is a separated fraction, while whole seed is the starting material. The difference is not just a cleaner appearance: separation changes yield, residual hull, particle composition, oil basis and the evidence needed for release.',
    sections: [
      {
        heading: 'Quick answer: whole seed and kernel are different starting points',
        body: [
          'Whole flaxseed contains hull, kernel and oil in their original association. A dehulled kernel is the kernel-rich stream from mechanical separation, not a magical hull-free seed; its specification may allow residual hull, broken kernels and fines.',
          'Separation changes composition and commercial accounting. Compare oil basis, residual-hull method, yield streams and any milling or treatment. Whole-seed, kernel and oil specifications are separate documents even when they refer to one crop.'
        ],
      },
      {
        heading: 'Identity table: five related but distinct forms',
        body: [
          'Use these identities in quotations and lot records. Do not let “kernel” or “whole seed” stand in for a detailed product description.'
        ],
        table: {
          head: ['Identity', 'What it normally means', 'What it is not'],
          rows: [
            ['Whole flaxseed', 'Cleaned seed with hull, kernel and oil in the original structure', 'Not a dehulled fraction or automatically ready for every use'],
            ['Dehulled kernel', 'Kernel-rich material from a declared separation, with residual-hull and fines limits', 'Not a zero-hull, zero-broken or fixed-oil guarantee'],
            ['Residual hull fraction', 'Hull-rich material remaining in or separated from the kernel stream', 'Not a clean primary hull product unless specified'],
            ['Broken kernel', 'Kernel fragments controlled by size or proportion', 'Not a nutritional grade; it is a physical fraction needing a limit and method'],
            ['Kernel meal', 'Milled kernel-rich material, or meal from a kernel stream after oil removal', 'Not necessarily whole-seed meal or defatted whole-seed meal']
          ],
        },
      },
      {
        heading: 'Dehulling is a quality step with its own variables',
        body: [
          'Seed size, moisture, tempering, equipment condition and separation settings affect dehulling. Screening and aspiration improve separation but create fines, broken pieces and intermediate streams. The supplier should identify which streams become kernel and which are sold or reworked.',
          'Ask how residual hull is sampled and measured, and how broken kernel and fines are defined and monitored. A clean sample is not enough; require a production-style sample, specification and lot record that connects them to the process.'
        ],
      },
      {
        heading: 'Yield accounting: name the inputs and outputs',
        body: [
          'A kernel yield needs a named reference: received seed, dry matter, dehull feed or packed kernel. It also needs fines, broken kernel, rework and moisture conventions. Without those, percentages cannot be compared. Request a mass-balance diagram or a written output description; this page gives no universal yield value.'
        ],
        bullets: [
          'Which input is the denominator: received seed, dry matter or dehull feed?',
          'How are hulls, residual hull, broken kernel, fines and rework counted?',
          'Is it a commercial yield or mass balance, and how is moisture handled?',
          'Can the lot record connect inputs, streams and packed output?'
        ],
      },
      {
        heading: 'Oil content and basis change with separation',
        body: [
          'Oil content belongs to the material analysed, not the word “kernel”. Removing hull can change concentration, but the result depends on seed lot, separation, residual hull, moisture and method. Ask whether oil is as-is or dry basis, which method was used and whether the result is typical, ranged, guaranteed or lot-specific. Do not treat an estimate from whole seed as a kernel lot result.',
          'When kernel is pressed or extracted, the solid and oil outputs need their own identities. The split belongs to the process description, not the name.'
        ],
        table: {
          head: ['Oil-related field', 'What to establish', 'Why it matters'],
          rows: [
            ['Starting identity', 'Whole seed or kernel, residual hull and treatment', 'The fraction changes the material analysed'],
            ['Analytical basis', 'As-is or dry matter, preparation and calculation', 'Different bases are not comparable'],
            ['Method', 'Extraction or instrumental method, laboratory and unit', 'Methods can produce different results'],
            ['Result type', 'Typical, range, guarantee or lot COA', 'Release needs an agreed limit type'],
            ['Moisture and storage', 'Test moisture, packing and storage history', 'Moisture affects calculation and stability'],
            ['Process output', 'Kernel meal, pressed or extracted solid, plus oil route', 'One sample does not describe the material balance']
          ],
        },
      },
      {
        heading: 'Questions to settle before switching from whole seed to kernel',
        body: [
          'Confirm identity, residual hull, broken kernel, fines, oil basis and method, process route and intended use, then test in the real operation. Kernel can reduce some handling problems while creating others through smaller particles, oil exposure or bulk behaviour. Record “premium” or “pure” claims; adjectives are not specifications.'
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a dehulled flaxseed kernel completely free of hull?',
        a: 'Not automatically. Separation can leave residual hull; state the allowance and measurement method.',
      },
      {
        q: 'Does a higher kernel purity always improve the oil?',
        a: 'No. Oil quality also depends on starting lot, extraction, finishing, oxidation control and agreed limits.',
      },
      {
        q: 'Can whole-seed and kernel oil results share one limit?',
        a: 'Do not assume so. The fraction and basis differ; each specification needs its own method and criteria.',
      },
    ],
    related: ['flaxseed-fractions-guide', 'flaxseed-hulls-fiber-specification', 'flaxseed-kernel-oil-vs-seed-oil'],
    relatedProducts: ['flaxseed-kernel', 'flaxseed-kernel-oil'],
    pillar: 'flaxseed-fractions',
    order: 3,
    sources: [SOURCE_FLAXSEED, SOURCE_EDIBLE, SOURCE_OIL, SOURCE_FEED_HYGIENE, SOURCE_FEED],
  },
  'flaxseed-kernel-oil-vs-seed-oil': {
    slug: 'flaxseed-kernel-oil-vs-seed-oil',
    title: 'Flaxseed Kernel Oil vs. Whole-Seed Oil',
    description:
      'Kernel oil and whole-seed oil start from different fractions. Compare extraction, finishing, AV, PV, ALA, moisture, impurities and specification basis.',
    h1: 'Flaxseed Kernel Oil vs. Whole-Seed Oil',
    eyebrow: 'Oil specification',
    intro:
      'Kernel oil and whole-seed oil can carry the same botanical name while describing different starting streams and, often, different process evidence. The comparison should begin with what was pressed or extracted, not with the label on the drum.',
    sections: [
      {
        heading: 'Quick answer: the starting fraction changes the purchase',
        body: [
          'Whole-seed oil comes from cleaned whole seed. Kernel oil comes from a kernel-rich stream after dehulling and separation; residual hull, fines and broken pieces belong in that identity. The buyer needs the declared starting material, extraction route and finishing steps.',
          'The oils are not interchangeable by name because their raw-material history differs. Neither is universally better. Specification, basis, traceability and application evidence must match the product. Ask which fraction entered the press or extractor, how oil was separated and which finishing steps followed, then request release fields.'
        ],
      },
      {
        heading: 'Starting-material and process table',
        body: [
          'Use one table to keep the product path visible. Each row can describe a different commercial identity even when the final package looks similar.'
        ],
        table: {
          head: ['Identity', 'Starting material', 'Extraction or separation', 'Finishing and what it does not establish'],
          rows: [
            ['Whole-seed flaxseed oil', 'Cleaned whole flaxseed', 'Pressing or another declared route from intact seed', 'Declared settling, filtration or refining; “oil” alone does not establish a grade'],
            ['Kernel flaxseed oil', 'Declared kernel stream with residual-hull and fines limits', 'Pressing or extraction with the route described', 'Starting material differs; “kernel” does not prove purity or quality'],
            ['Crude oil', 'Oil stream from the declared extraction step', 'Separation with minimal declared finishing', 'Not automatically a finished grade'],
            ['Filtered oil', 'Crude or partly finished oil', 'A stated filtration step', 'Filtration does not establish refining status'],
            ['Refined oil', 'Oil after a declared refining sequence', 'Sequence and conditions described to identify grade', 'Not a universal certificate or suitability guarantee']
          ],
        },
      },
      {
        heading: 'Oil fields: AV, PV, ALA, moisture and impurities',
        body: [
          'AV, PV, fatty-acid composition, moisture and volatile matter, and insoluble impurities describe different aspects of a sample. None is a complete verdict. Each result needs method, unit, basis and sampling point, and the limit should identify whether it is a specification, customer or destination requirement.',
          'ALA is a composition value, not a health claim or universal target. It depends on sample, method and calculation. AV and PV describe the sample at a point in its history and do not prove every package will remain within limits in storage.'
        ],
        table: {
          head: ['Field', 'What it measures', 'What to confirm'],
          rows: [
            ['Acid value (AV)', 'Free fatty acid development', 'Method, unit, sample point and limit'],
            ['Peroxide value (PV)', 'Primary oxidation products by the stated method', 'Method, sample handling, history and release or monitoring role'],
            ['ALA', 'Alpha-linolenic acid in the fatty-acid profile', 'Preparation, chromatographic method, calculation and result type'],
            ['Moisture and volatile matter', 'Water and volatile material', 'Method, preparation and limit'],
            ['Insoluble impurities', 'Particulate material not dissolved under test', 'Method, separation procedure and basis'],
            ['Packaging and storage', 'Exposure after release', 'Headspace, light, temperature, time and retained sample']
          ],
        },
      },
      {
        heading: 'Why the two product names are not interchangeable',
        body: [
          'The starting materials differ, the process history can differ, and a standard written for flaxseed oil may not cover every kernel-derived presentation or destination. Analytical limits copied from one may not fit the other, and the name can affect labels, customer specifications and traceability. Storage or application behaviour may also differ with minor components and particulate history.',
          'The conclusion is not that one is always superior. Specify the starting fraction and process, then compare results on the same basis. A premium-sounding name is not a substitute for a method.'
        ],
      },
      {
        heading: 'Build the oil specification in release order',
        body: [
          'Write identity and route first: whole seed or kernel, residual hull, extraction, settling, filtration and refining status. Add analytical fields, methods, limit type, sampling point, packaging, destination and intended use. Require a production-style sample and lot COA, and record the retained reference. A starting-material or process change is a new qualification, not a routine substitution.'
        ],
        bullets: [
          'Which seed or kernel stream entered the process?',
          'Which extraction and finishing steps produced the oil?',
          'Which standard or customer specification applies to the exact identity?',
          'Are AV, PV, ALA, moisture and impurities reported with methods and sample points?',
          'What pack and storage conditions support the claimed shelf life?',
          'Will material or process changes trigger a new qualification?'
        ],
      },
    ],
    faqs: [
      {
        q: 'Is kernel oil purer than whole-seed oil?',
        a: 'No universal purity or grade follows. Residual hull, extraction, finishing and agreed limits still determine the purchase.',
      },
      {
        q: 'Can I use whole-seed oil limits for kernel oil?',
        a: 'Only after confirming the same method, basis, scope and use. Limits should belong to the agreed identity.',
      },
      {
        q: 'Does a low peroxide value prove the oil is stable in storage?',
        a: 'No. PV is point-in-time. Packaging, oxygen, light, temperature and holding time affect what happens later.',
      },
    ],
    related: ['flaxseed-fractions-guide', 'flaxseed-kernel-vs-whole-seed', 'flaxseed-hull-powder-vs-hulls'],
    relatedProducts: ['flaxseed-kernel-oil', 'flaxseed-oil'],
    pillar: 'flaxseed-fractions',
    order: 4,
    sources: [SOURCE_OIL, SOURCE_FLAXSEED, SOURCE_GB2761, SOURCE_GB2762, SOURCE_GB2763, SOURCE_FEED],
  },
  'flaxseed-hull-powder-vs-hulls': {
    slug: 'flaxseed-hull-powder-vs-hulls',
    title: 'Flaxseed Hull Powder vs. Hulls',
    description:
      'Flaxseed hulls and hull powder differ in particle form, dust, flow, fibre basis and sampling. Compare sieve method, purity, packaging and lot evidence.',
    h1: 'Flaxseed Hull Powder vs. Hulls',
    eyebrow: 'Physical form',
    intro:
      'Hull powder is not simply a finer name for hulls. Milling changes particle distribution, dust, flow, bulk behaviour and the way the material must be sampled and packed. The specification has to capture that change.',
    sections: [
      {
        heading: 'Quick answer: the physical form is part of the identity',
        body: [
          'Hulls are a separated hull-rich stream whose form may be coarse, flaky or variable. Hull powder is that stream milled and usually screened to an agreed form. Whole-seed powder is a third identity: whole seed milled with kernel and natural oil included.',
          'Milling can improve dispersion but increase dust, surface exposure and flow problems. A mesh number is not the whole specification. Particle method, fines, bulk behaviour and packaging belong in the description. Finer also does not automatically mean higher fibre or a pure fibre isolate; fibre needs a named method and basis.'
        ],
      },
      {
        heading: 'Physical-form table',
        body: [
          'The same seed can yield all three forms, but they are not interchangeable in handling or composition.'
        ],
        table: {
          head: ['Form', 'How it is made', 'Typical handling question', 'What it is not'],
          rows: [
            ['Flaxseed hulls', 'Hull-rich fraction; may be coarse or flaky', 'How uniform is the stream and what residual kernel or fines remain?', 'Not milled powder, a pure fibre isolate or a kernel-free guarantee'],
            ['Flaxseed hull powder', 'Hull stream milled and usually screened to a declared form', 'Does the sieve method fit the line, and what dust or segregation occurs?', 'Not automatically finer, purer or more functional'],
            ['Whole-seed flaxseed powder', 'Whole seed milled with hull and kernel together', 'Which mesh and oil-retention identity applies, and how is oxidation controlled?', 'Not a hull product; it includes kernel and natural oil']
          ],
        },
      },
      {
        heading: 'Particle size, dust and flow',
        body: [
          'A sieve result is a method, not a word. Record aperture standard, screen stack, sample size, action, time and whether the result is passing percentage, residue or distribution. An “80 mesh” product can still span a wide range, and suppliers may use different methods for the same headline.',
          'Dust and flow need measured or production trials. Finer powder can be dustier, more cohesive or prone to segregation. Bulk density, water absorption or dispersion may help, but test at the transfer, mixing and packing points that matter. Whole-seed powder can behave differently because of its oil-bearing surface.'
        ],
        table: {
          head: ['Question', 'Why it matters', 'What to request'],
          rows: [
            ['Sieve method', 'The same label can come from different standards and procedures', 'Method, screen stack, sample size and residue or distribution'],
            ['Fines and distribution', 'One passing figure hides dust and coarse fractions', 'Distribution data or limits for fines and oversize'],
            ['Dust and flow', 'Mesh alone does not determine handling', 'Bulk density, flow or dust observations from a production trial'],
            ['Fibre basis', 'Milling does not define fibre', 'Measure, method, basis and result type'],
            ['Moisture and purity', 'Fines can pick up moisture, segregate or concentrate foreign matter', 'Method, limits and sampling point']
          ],
        },
      },
      {
        heading: 'Fibre basis and specification questions',
        body: [
          'State whether fibre is total dietary, crude or another named measure, with basis, method, units and result type. Define what purity limits: residual kernel, foreign material or fines. Confirm intended use and destination, because food labels, feed labels and internal targets can need different evidence. This page sets no universal fibre limit, serving size or health claim.'
        ],
      },
      {
        heading: 'Packaging and sampling considerations',
        body: [
          'Milled hull powder has more surface area and usually more dust. Packaging should limit moisture, contamination and damage while fitting the buyer’s unloading and storage. Agree liners, closures, pallet condition, compression and transport exposure.',
          'A surface scoop may not represent a segregated lot. Agree sampling pattern, size, reduction, container, label, temperature and retention period. If pack, liner, filling or storage changes, revisit the trial and retained reference; know which pack was tested and which will ship.'
        ],
        bullets: [
          'Does the liner limit moisture pickup and contamination?',
          'Can the container be sampled at depth, not only at the surface?',
          'Does the trial use the delivered form rather than a hand-sieved sample?',
          'Will a mill, screen, packing or storage change trigger notice?'
        ],
      },
      {
        heading: 'Questions to settle before switching forms',
        body: [
          'Confirm hull stream, particle method, fibre basis, dust and flow trial, pack and sampling plan, then test a production sample. A lab-friendly powder may be too dusty or cohesive on the line; coarse hull may convey more easily but hydrate slowly. If the supplier cannot say whether it is hull powder or whole-seed powder, stop before comparing fibre, flow or price.'
        ],
      },
    ],
    faqs: [
      {
        q: 'Is hull powder always finer than flaxseed hulls?',
        a: 'It is usually milled and screened, but distribution depends on mill, screen and method. Request a measured distribution.',
      },
      {
        q: 'Does milling increase the fibre content?',
        a: 'Not by definition. Fibre depends on hull stream, residual kernel, method and basis; measure it rather than infer from particle size.',
      },
      {
        q: 'Can hull powder be substituted for whole-seed powder by adding oil?',
        a: 'No. That creates a different formulated product with its own identity, process, label and specification.',
      },
    ],
    related: ['flaxseed-fractions-guide', 'flaxseed-hulls-fiber-specification', 'flaxseed-gum-viscosity-grade'],
    relatedProducts: ['flaxseed-hull-powder', 'flaxseed-hulls'],
    pillar: 'flaxseed-fractions',
    order: 5,
    sources: [SOURCE_FLAXSEED, SOURCE_EDIBLE, SOURCE_GB2761, SOURCE_GB2762, SOURCE_GB2763, SOURCE_FEED_HYGIENE, SOURCE_FEED],
  },
};
