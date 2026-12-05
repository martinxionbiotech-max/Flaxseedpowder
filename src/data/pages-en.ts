import type { PageContent } from './types';

export const EN_PAGES: Record<string, PageContent> = {
  home: {
    title: 'Flaxseed Ingredients for Pet Food and Food Use',
    description:
      'DINWEYS supplies brown and golden flaxseed, 40/80/120 mesh powders, hulls, cake, oil and gum for pet food and food-grade buyers with documentation.',
    h1: 'Flaxseed ingredients for pet food and food-grade use',
    eyebrow: 'DINWEYS · Flaxseed ingredient supply',
    intro:
      'A flaxseed ingredient is not one product with one specification. Brown or golden seed, a 40, 80 or 120 mesh powder, hulls, cake, oil and gum are different ingredient forms, and each one needs its own specification and documentation.',
    sections: [
      {
        heading: 'Start with the form and the mesh',
        body: [
          '“Flaxseed powder” can mean a 40, 80 or 120 mesh product, and the mesh number is only one part of the specification. Brown and golden flaxseed are sold as whole seed; hulls, cake, oil and gum are separate fractions with different handling and analytical questions.',
          'For a pet food or food-grade project, the useful first question is therefore not “which flaxseed product is cheapest?” but “which form, seed colour and mesh fit the process, the label and the intended use?” That answer changes the specification you should request.',
        ],
        bullets: [
          'Brown or golden flaxseed: whole-seed identity, cleaning, purity and moisture.',
          '40, 80 or 120 mesh powder: grinding route, particle size, oil retention and oxidation control.',
          'Flaxseed hulls: separation route, fibre, purity and foreign-material control.',
          'Flaxseed cake: pressed solid; residual oil, moisture and downstream handling.',
          'Flaxseed oil: extraction, refining, fatty-acid profile and oxidation indicators.',
          'Flaxseed gum: extraction, purity, viscosity method and microbiology.',
        ],
      },
      {
        heading: 'What pet food manufacturers need from a supplier',
        body: [
          'A useful supplier conversation should produce more than a price. It should establish the product identity, the process route, the analytical basis, the packaging format and the documents available for the buyer’s QA and regulatory review.',
          'DINWEYS is structured around those questions. Product pages distinguish the forms; the quality section explains what a specification and COA can and cannot tell you; the export section separates product documents from destination-market requirements.',
        ],
      },
      {
        heading: 'The product range at a glance',
        body: [
          'The range is organised by processing route and physical form. Each product page is a separate identity; the list below is a map, not a claim that every item is in stock or produced in the same way.',
        ],
        table: {
          head: ['Product', 'Form', 'Primary buying question'],
          rows: [
            ['Brown Flaxseed', 'Whole seed', 'Colour identity, cleaning, purity and moisture'],
            ['Golden Flaxseed', 'Whole seed', 'Colour consistency, cleaning and moisture'],
            ['40 Mesh Flaxseed Powder', 'Powder', 'Mesh, grinding route, oil and moisture'],
            ['80 Mesh Flaxseed Powder', 'Powder', 'Mesh, particle distribution and oxidation'],
            ['120 Mesh Flaxseed Powder', 'Powder', 'Fineness, dispersion and oxidation control'],
            ['Flaxseed Hulls', 'Hulls', 'Separation route, fibre and foreign material'],
            ['Flaxseed Cake', 'Cake', 'Press form, residual oil and handling'],
            ['Flaxseed Oil', 'Oil', 'Extraction, refining, PV and AV'],
            ['Flaxseed Gum', 'Gum', 'Extraction, purity and viscosity method'],
          ],
        },
      },
      {
        heading: 'Documentation before the quotation',
        body: [
          'For a B2B ingredient, the quotation is only meaningful when it is attached to a product identity. Before comparing offers, ask for the specification, the analytical basis, the available COA and the packaging proposal. If a supplier cannot state the process behind a product name, the price is not comparable.',
          'The specification sheets separate standard references, company values and lot COAs. A product page is not a COA, and a standard limit is not a lot result.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is DINWEYS a pet food brand?',
        a: 'No. DINWEYS is positioned as a flaxseed ingredient supplier for pet food manufacturing. The site is written for procurement, formulation, quality and regulatory teams, not for pet owners buying finished food.',
      },
      {
        q: 'Can I request a specification or COA?',
        a: 'The site is being prepared to support those requests. Until the contact inbox and product documents are verified, use the checklists on the product and contact pages to prepare the exact product form, application and destination you need.',
      },
      {
        q: 'Does DINWEYS guarantee that a product fits every pet food formula?',
        a: 'No. Ingredient suitability depends on the animal, the formula, the inclusion level, the process and the destination market. The site explains selection factors; it does not provide a universal inclusion rate or a guarantee of performance.',
      },
    ],
    cta: {
      heading: 'Have a product form and a destination in mind?',
      body: 'Start with the product page that matches the process, then use the contact checklist to frame a precise enquiry.',
      label: 'Prepare an enquiry',
      href: '/en/contact/',
    },
  },

  products: {
    title: 'Flaxseed Ingredients by Form and Mesh',
    description:
      'Compare DINWEYS brown and golden flaxseed, 40/80/120 mesh powders, hulls, cake, oil and gum by product identity, process and buying questions.',
    h1: 'Flaxseed ingredients, organised by form and mesh',
    eyebrow: 'Product range',
    intro:
      'The range is a set of distinct ingredient forms, not a list of interchangeable names. Use the table to identify the seed, powder mesh or fraction you need; use the individual page to see what must be confirmed before a quotation.',
    sections: [
      {
        heading: 'Nine product identities, not one generic powder',
        body: [
          'The owner-supplied range contains nine product identities: two seed colours, three powder meshes, hulls, cake, oil and gum. Each has a different physical form and a different set of analytical questions. A buyer should not accept a single “flaxseed” specification across all nine.',
        ],
        table: {
          head: ['Product', 'Process route', 'Typical buying focus'],
          rows: [
            ['Brown Flaxseed', 'Cleaning and sorting', 'Colour, purity, moisture, foreign material'],
            ['Golden Flaxseed', 'Cleaning and sorting', 'Colour consistency, purity, moisture'],
            ['40 Mesh Flaxseed Powder', 'Milling route TBC; 40 mesh', 'Mesh, oil, moisture, oxidation'],
            ['80 Mesh Flaxseed Powder', 'Milling route TBC; 80 mesh', 'Mesh, distribution, oxidation'],
            ['120 Mesh Flaxseed Powder', 'Milling route TBC; 120 mesh', 'Fineness, dispersion, oxidation'],
            ['Flaxseed Hulls', 'Hull separation', 'Fibre, purity, foreign material'],
            ['Flaxseed Cake', 'Mechanical pressing', 'Cake form, residual oil, moisture'],
            ['Flaxseed Oil', 'Pressing / extraction', 'Fatty acid profile, PV, AV, refining'],
            ['Flaxseed Gum', 'Mucilage extraction', 'Purity, viscosity, microbiology'],
          ],
        },
      },
      {
        heading: 'What the product name must tell you',
        body: [
          'A product name should answer four questions: which seed colour, what physical form, which mesh (for powders), and what was removed or separated. “Flaxseed powder” alone answers none of them. “40 mesh” and “120 mesh” are different products until the specification proves otherwise.',
          'Where a product is made to order, partner-supplied or not yet confirmed, the page must say so. A catalogue can include a product without pretending it is a regularly stocked, own-produced line.',
        ],
      },
      {
        heading: 'How to compare offers',
        body: [
          'Put the offers on the same basis: product identity, analytical result and basis, packaging, quantity, Incoterm, destination and documents. A lower unit price with an undefined product identity is not a lower-cost offer; it is an unpriced risk.',
        ],
        bullets: [
          'Ask for the process route in writing.',
          'Ask whether the number is a typical value, a range, a guarantee or a batch result.',
          'Ask which documents are available before shipment and which are destination-specific.',
          'Ask for the packaging format and the net weight actually proposed.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which flaxseed product should a pet food manufacturer start with?',
        a: 'Start with the form and the mesh the process can handle, then confirm the seed colour and the analytical basis. A 40 mesh powder, a 120 mesh powder, a cake and an oil are different ingredients; the choice should be made with the formulation and quality teams, not from a product name alone.',
      },
      {
        q: 'Are all nine products always available?',
        a: 'Supply status, stock and lead time must be confirmed product by product. The owner has listed nine products; the site does not treat that list as a stock guarantee.',
      },
      {
        q: 'Can you send a sample?',
        a: 'Sample policy is not published in this review build. Ask for the sample terms together with the product identity, the destination and the documents you need.',
      },
    ],
    cta: {
      heading: 'Need help narrowing the range?',
      body: 'Send the application, the process and the destination. The product form can then be matched to the questions that actually decide the purchase.',
      label: 'Discuss the application',
      href: '/en/contact/',
    },
  },

  applications: {
    title: 'Flaxseed Applications in Pet Food and Food',
    description:
      'How flaxseed forms may be evaluated in dry pet food, wet food, treats and baked snacks, plus the product-form and mesh questions to settle before a trial.',
    h1: 'Flaxseed ingredients in pet food: where they fit, and where they do not',
    eyebrow: 'Applications',
    intro:
      'Flaxseed can contribute oil, protein and fibre to a pet food formula, but the right ingredient form depends on the process and the role in the recipe. This page sets out the selection questions; it does not provide a universal inclusion rate.',
    sections: [
      {
        heading: 'Dry pet food',
        body: [
          'In extrusion and drying, the form and the mesh affect how the ingredient mixes, disperses and moves through the line. A 40 mesh powder, an 80 mesh powder and a 120 mesh powder can behave differently even when they come from the same seed. The buyer should compare them on the same moisture, fat and particle-size basis.',
          'High-oil ingredients also raise storage and oxidation questions. The packaging, the holding time and the point of addition matter as much as the starting specification.',
        ],
      },
      {
        heading: 'Wet pet food, treats and baked snacks',
        body: [
          'In wet systems, fibre and water-binding behaviour can matter more than the label’s protein figure. In treats and baked snacks, particle size, dough handling and fat release can change the process. These are application trials, not claims that one form is universally better.',
        ],
        bullets: [
          'Dry food: check dispersion, oil load and oxidation control.',
          'Wet food: check water binding, texture and solids handling.',
          'Treats and baked snacks: check particle size, dough behaviour and fat release.',
        ],
      },
      {
        heading: 'A selection matrix, not an inclusion rate',
        body: [
          'Use the matrix to decide which product form deserves a sample and a trial. The final inclusion level must be set by the customer’s formulation, nutritional and regulatory teams, using the actual product specification.',
        ],
        table: {
          head: ['Formulation need', 'Form to compare', 'Data to request'],
          rows: [
            ['Retain the seed’s natural oil', '40 / 80 / 120 mesh powder', 'Mesh, fat, moisture, particle distribution, oxidation'],
            ['Use a pressed solid', 'Flaxseed cake', 'Cake form, residual oil, moisture, handling'],
            ['Add a liquid oil', 'Flaxseed oil', 'Fatty acid profile, PV, AV, refining'],
            ['Increase fibre', 'Flaxseed hulls', 'Fibre, purity, particle size, foreign material'],
            ['Study gum function', 'Flaxseed gum', 'Purity, viscosity method, microbiology'],
          ],
        },
      },
      {
        heading: 'What this page does not claim',
        body: [
          'It does not claim that flaxseed prevents or treats disease, improves skin or coat, or is suitable for every animal. It does not provide a universal percentage for dog or cat food. Those claims require product-specific evidence, a formulated ration and the appropriate regulatory review.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can flaxseed ingredients be used in cat food?',
        a: 'Cats are obligate carnivores with different nutritional requirements from dogs. Whether a flaxseed ingredient fits a cat food formula must be decided by the formulator using the complete recipe and the destination-market rules; this site does not provide a general inclusion rate.',
      },
      {
        q: 'Does a higher protein figure make a flaxseed meal better?',
        a: 'Not by itself. Protein, fat, fibre, moisture and the analytical basis must be compared together. A higher protein number can come with a different residual-oil level or a different process route.',
      },
    ],
    cta: {
      heading: 'Testing a flaxseed ingredient in a formulation?',
      body: 'Tell us the process, the target role and the destination market. The enquiry can then be routed to the right product form and document set.',
      label: 'Describe the application',
      href: '/en/contact/',
    },
  },

  'manufacturing-quality': {
    title: 'Flaxseed Processing and Quality Control',
    description:
      'Inside a 20,000 m² flaxseed factory with 308 employees, R&D and laboratory: process routes, quality controls and certifications for nine products.',
    h1: 'How flaxseed ingredient forms are made — and what to verify',
    eyebrow: 'Manufacturing & quality',
    intro:
      'The process route is the product identity. This page explains the production routes and the quality questions they create. The equipment list describes the factory configuration, not an audit of a real plant.',
    sections: [
      {
        heading: 'The factory behind the process',
        body: [
          'DINWEYS is the flaxseed brand of Zhangjiakou Dingwei Biotechnology Co., Ltd. The site covers 20,000 m², with 4,000 m² of flaxseed processing lines, 308 employees and a dedicated R&D department and laboratory.',
          'The company has established ISO management system certification, a national food production licence and a feed production licence, and is registered with China Customs. The project is described as a local government key project.',
        ],
        table: {
          head: ['Factory fact', 'Value'],
          rows: [
            ['Site area', '20,000 m²'],
            ['Production line', '4,000 m²'],
            ['Employees', '308'],
            ['R&D and laboratory', 'In-house department and laboratory'],
            ['Compliance', 'ISO management system; food production licence; feed production licence; customs registration'],
          ],
        },
      },
      {
        heading: 'Route 1 — seed preparation',
        body: [
          'Brown and golden flaxseed are cleaned and sorted before sale or further processing. Colour is an identity, not a substitute for a cleaning standard. The buyer should confirm the seed lot, foreign-material control, moisture and whether the seed will be sold whole or milled.',
        ],
      },
      {
        heading: 'Route 2 — milling to 40, 80 or 120 mesh',
        body: [
          'If the defined route is whole-seed grinding, the natural oil remains in the powder; if the powder is partially defatted, that is a different identity and must be stated. The mesh number describes the screen specification, not the whole particle-size distribution; the sieve stack, milling temperature, cooling and sieving step should be documented. A 40, 80 or 120 mesh product is a separate identity, not a grade of the same powder.',
        ],
      },
      {
        heading: 'Route 3 — hull separation',
        body: [
          'Hull separation produces the seed-coat fraction. Purity, fibre, particle size and foreign material are the relevant questions. The supplier should state whether the stream is a clean hull fraction or a partly separated material, and how the separation is controlled.',
        ],
      },
      {
        heading: 'Route 4 — mechanical pressing: cake and oil',
        body: [
          'Mechanical pressing separates part of the oil from the seed. The solid fraction is flaxseed cake; the liquid fraction is oil. If the cake is later ground, the delivered product should be described as a milled product, not as cake. Residual oil, moisture and pressing conditions determine the analytical result.',
        ],
      },
      {
        heading: 'Route 5 — gum extraction',
        body: [
          'Flaxseed gum is a mucilage fraction separated from the seed. Extraction and purification determine its functional behaviour. Purity, viscosity method, microbial status and the intended use are product-specific and should be documented before the gum is presented as a standard offering.',
        ],
      },
      {
        heading: 'Quality control that can be audited',
        body: [
          'A credible quality conversation covers raw-material receipt, in-process checks, finished-product testing, sampling, batch records and non-conforming material. The exact tests should follow the product, the process, the customer specification and the destination market — not one generic checklist copied across all nine products.',
        ],
        bullets: [
          'Raw material: identity, moisture, foreign material and supplier approval.',
          'Process: cleaning, milling, hull separation, pressing, extraction and handling parameters that affect the product.',
          'Finished product: the agreed nutritional, physical, microbiological and contaminant tests.',
          'Records: lot link, sample retention, COA issue and deviation handling.',
        ],
      },
      {
        heading: 'Review assumptions',
        body: [
          'The factory profile, equipment list and capacity are the company facts used on this site. Production parameters remain subject to the product specification and the plant’s validation records.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a COA the same as a specification?',
        a: 'No. A specification defines the agreed limits or typical values; a COA records the results for a particular lot or sample. A batch result should not be presented as a permanent guarantee, and a typical value should not be presented as a minimum.',
      },
      {
        q: 'Does every product need the same tests?',
        a: 'No. The test set should follow the product form, the process, the customer’s specification and the destination market. A 40 mesh powder, a 120 mesh powder, a cake and an oil do not carry the same risk profile.',
      },
    ],
    cta: {
      heading: 'Reviewing a supplier’s quality file?',
      body: 'Use the process route, the specification basis and the batch record together. A certificate without a product identity is not a quality answer.',
      label: 'Ask a quality question',
      href: '/en/contact/',
    },
  },

  'export-supply': {
    title: 'Flaxseed Ingredient Export Supply',
    description:
      'How a flaxseed ingredient export enquiry is prepared: product identity, destination checks, documents, packaging, shipment planning and market checks.',
    h1: 'Export supply without overpromising',
    eyebrow: 'Export supply',
    intro:
      'An export quotation is a chain of confirmations, not a single document. Product identity comes first; destination requirements, packaging, Incoterm and documents follow. This page explains the sequence and the limits.',
    sections: [
      {
        heading: 'The sequence we use',
        body: [
          'Start with the exact product form and process. Then confirm the destination and the importer. Review the destination’s feed or pet food requirements with the importer or a qualified adviser. Only then confirm the China-side export route, the commercial terms and the document set.',
        ],
        bullets: [
          'Product identity: form, process, specification and supply status.',
          'Destination: country, importer, intended use and any permit or registration.',
          'China-side route: export entity, inspection or quarantine where applicable.',
          'Commercial terms: quantity, packaging, Incoterm and payment basis.',
          'Documents: issue only what the product and destination actually require.',
        ],
      },
      {
        heading: 'Documents are product- and market-specific',
        body: [
          'A commercial invoice and packing list are ordinary trade documents. A COA, TDS, certificate of origin, health certificate, phytosanitary certificate or export inspection document may or may not apply. The list is not a universal package, and a supplier should not promise a certificate before the product classification and destination are known.',
        ],
        table: {
          head: ['Document', 'What it does', 'When to confirm'],
          rows: [
            ['TDS', 'Describes the product and typical specification', 'Before technical evaluation'],
            ['COA', 'Records results for a lot or sample', 'Before shipment / per lot as agreed'],
            ['Certificate of Origin', 'States origin for customs or preference purposes', 'When the destination or buyer requires it'],
            ['Health / phytosanitary certificate', 'Addresses animal or plant health requirements', 'Only when the product and destination require it'],
            ['Commercial invoice / packing list', 'Supports customs clearance and delivery', 'With every shipment'],
          ],
        },
      },
      {
        heading: 'Packaging and shipment planning',
        body: [
          'Packaging must be confirmed against the product’s oil content, moisture sensitivity and the buyer’s handling system. Bag size, inner liner, palletisation and container loading are commercial and technical choices, not defaults. This review build does not publish a fixed 20 kg or 25 kg bag because that specification has not been confirmed.',
        ],
      },
      {
        heading: 'What we will not promise',
        body: [
          'We will not state that a product is approved for every destination, that every shipment carries the same certificate package, or that a port relationship guarantees a particular transit time. Those statements require current official requirements and a real shipment record.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can DINWEYS export to my country?',
        a: 'The answer depends on the product form, the intended use, the destination’s current import requirements and the importer. The site does not publish a universal country list; the enquiry should start with the destination and the product identity.',
      },
      {
        q: 'Is a health certificate always provided?',
        a: 'No. Whether a health, phytosanitary or inspection certificate applies depends on the product, the destination and the competent authority. It should be confirmed for the specific shipment, not assumed from the product name.',
      },
    ],
    cta: {
      heading: 'Preparing an export enquiry?',
      body: 'Include the product form, quantity, destination, importer and required documents. That is enough to start the route check.',
      label: 'Start an export enquiry',
      href: '/en/contact/',
    },
  },

  about: {
    title: 'About DINWEYS | Flaxseed Manufacturer',
    description:
      'DINWEYS is the flaxseed brand of Zhangjiakou Dingwei Biotechnology: a 20,000 m² factory, 308 employees, R&D and lab, and ISO/food/feed credentials.',
    h1: 'A flaxseed manufacturer in Zhangjiakou, Hebei',
    eyebrow: 'About DINWEYS',
    intro:
      'DINWEYS is the flaxseed ingredient brand of Zhangjiakou Dingwei Biotechnology Co., Ltd. The company operates a 20,000 m² manufacturing site in Zhangjiakou, Hebei, with 308 employees, a dedicated R&D department and laboratory, and integrated flaxseed processing lines.',
    sections: [
      {
        heading: 'Company at a glance',
        body: ['These are the company facts we use across the site. Certificate numbers and scope are available for buyer verification.'],
        table: {
          head: ['Item', 'DINWEYS / Zhangjiakou Dingwei Biotechnology'],
          rows: [
            ['Brand', 'DINWEYS'],
            ['Legal entity', 'Zhangjiakou Dingwei Biotechnology Co., Ltd.'],
            ['Location', '3# Building, North Silicon Valley, Qiaodong District, Zhangjiakou City, Hebei, China'],
            ['Factory site', '20,000 m²'],
            ['Production line', '4,000 m²'],
            ['Employees', '308'],
            ['Technical team', '15+ technical experts, including 3 doctoral-level specialists'],
            ['R&D and laboratory', 'In-house R&D department and laboratory for product and process development'],
            ['Government status', 'Local government key project'],
            ['Compliance', 'ISO management system certification; food production licence; feed production licence; China customs registration'],
            ['Unified Social Credit Code', '91130702MADY9DX57U'],
            ['Customs registration', '1307961A3J'],
          ],
        },
      },
      {
        heading: 'What the factory does',
        body: [
          'The site is set up for flaxseed cleaning, dehulling, milling, pressing, oil processing and gum extraction. The product range covers brown and golden flaxseed, 40, 80 and 120 mesh powder, hulls, cake, oil and gum.',
          'The equipment is selected for flaxseed processing rather than a generic agricultural line. That matters because seed cleaning, hull separation, particle size and oil oxidation create different quality questions at each step.',
        ],
      },
      {
        heading: 'R&D and the laboratory',
        body: [
          'The R&D department and laboratory support product development and continuous process optimisation. The team works on product form, particle size, application fit and the quality questions that come back from customers.',
          'The laboratory is part of the company’s quality routine, not a separate marketing function. Product and process changes are reviewed against the specification and the intended food or feed use before they are scaled.',
        ],
      },
      {
        heading: 'Quality and compliance',
        body: [
          'The company has established and obtained an ISO management system certification, a national food production licence and a feed production licence, and is registered with China Customs. The factory and documents are open to a buyer’s supplier-verification process.',
          'The site separates three things that are often mixed together: the company credential, the product specification and the lot COA. A certificate does not replace a specification, and a specification does not replace the actual lot result.',
        ],
      },
      {
        heading: 'How to verify the company',
        body: [
          'The legal entity, Unified Social Credit Code and customs registration can be checked through the Chinese enterprise credit system and the company’s existing public profiles. Certificate copies and scope documents are available to qualified buyers on request; the site does not publish certificate numbers without the owner’s final approval.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is DINWEYS a manufacturer or a trading company?',
        a: 'DINWEYS is the flaxseed ingredient brand of Zhangjiakou Dingwei Biotechnology Co., Ltd., a manufacturing company in Zhangjiakou, Hebei. The factory site, employees and processing lines are described on this page.',
      },
      {
        q: 'How large is the factory?',
        a: 'The site covers 20,000 m², with a 4,000 m² production line and 308 employees. The company also has an R&D department and laboratory.',
      },
      {
        q: 'Which certifications does the company hold?',
        a: 'The company reports ISO management system certification, a national food production licence, a feed production licence and China customs registration. Certificate scope and numbers are available for buyer verification.',
      },
    ],
    cta: {
      heading: 'Need the company profile or a factory discussion?',
      body: 'Ask for the legal entity, certificate scope, product specification or a supplier questionnaire. The reply should match the document you need.',
      label: 'Contact DINWEYS',
      href: '/en/contact/',
    },
  },


  resources: {
    title: 'Flaxseed Ingredient Knowledge Hub',
    description:
      'Practical notes on flaxseed powder, cake, oil, specification reading, COA interpretation and supplier questions for pet food and food-grade buyers.',
    h1: 'Flaxseed ingredient notes for buyers and formulators',
    eyebrow: 'Resources',
    intro:
      'The resource hub is being built around the questions that decide a flaxseed ingredient purchase: which form, which specification, which document, and which supplier answer is actually verifiable.',
    sections: [
      {
        heading: 'A short guide to the first three decisions',
        body: [
          'Before a sample is requested, settle the product form, the analytical basis and the destination. These three decisions determine which specification is relevant and which documents are worth requesting.',
        ],
        table: {
          head: ['Decision', 'What to write down', 'Why it matters'],
          rows: [
            ['Product form', 'Powder, cake, meal, oil, hulls or gum', 'The same seed does not give the same ingredient'],
            ['Analytical basis', 'As-is or dry matter; typical, range or guarantee', 'Numbers are not comparable across bases'],
            ['Destination', 'Country, importer and intended use', 'Documents and eligibility are market-specific'],
          ],
        },
      },
      {
        heading: 'Five buyer questions worth asking',
        body: [
          'These questions are useful in a first supplier call because they expose whether the supplier is describing a product or only a category.',
        ],
        bullets: [
          'What exactly was removed from the seed, and by which route?',
          'Is the number a typical value, a specification limit or a batch result?',
          'Which COA and TDS can you send before we discuss price?',
          'What packaging format is actually available for this product?',
          'Which destination-market requirements have you already checked, and with whom?',
        ],
      },
      {
        heading: 'First five guides',
        body: [
          'The first five notes cover powder forms, reading a flaxseed COA, key specifications, cake versus milled products, and a China supplier checklist. Product-specific values remain subject to the specification and lot COA.',
        ],
        bullets: [
          'Full-fat flaxseed powder vs. flaxseed meal',
          'How to read a flaxseed ingredient COA',
          'Specifications to confirm for full-fat powder',
          'Press cake vs. expeller-pressed meal',
          'Questions to ask a flaxseed supplier in China',
        ],
      },
      {
        heading: 'Editorial rule',
        body: [
          'The site separates primary-source claims, industry practice, product-specific data and editorial interpretation. A general article cannot turn into a product guarantee, and a product page cannot borrow a research finding as if it were a batch result.',
        ],
      },
    ],
    cta: {
      heading: 'Have a question the hub does not answer?',
      body: 'Send the product form and the decision you are trying to make. A precise question is more useful than a general request for “the best price”.',
      label: 'Ask a technical question',
      href: '/en/contact/',
    },
  },

  contact: {
    title: 'Contact DINWEYS | Flaxseed Ingredient RFQ',
    description:
      'Prepare a flaxseed ingredient enquiry for DINWEYS: product form, application, quantity, destination and the documents you need before a quotation.',
    h1: 'Start with the product form and the destination',
    eyebrow: 'Contact / RFQ',
    intro:
      'A useful flaxseed enquiry is specific enough to route: which form, which application, what quantity and which destination. The more precisely those are stated, the less time is lost to a quotation that cannot be compared.',
    sections: [
      {
        heading: 'What to include',
        body: [
          'You do not need a finished specification to start. You do need enough information to identify the product family and the commercial route.',
        ],
        bullets: [
          'Product form: brown or golden seed, 40/80/120 mesh powder, hulls, cake, oil or gum.',
          'Application: dry pet food, wet food, treats, baked snacks or another use.',
          'Quantity and packaging: trial quantity, target order and preferred format.',
          'Destination: country, port or delivery location and the importer, if known.',
          'Documents: TDS, COA, specification, certificate of origin or another requirement.',
        ],
      },
      {
        heading: 'What happens next',
        body: [
          'The enquiry is checked against the product’s supply status and the available documentation. If the product identity is not clear, the first reply should be a clarification, not a price. If the destination requirement is unclear, it should be separated from the China-side quotation.',
        ],
        table: {
          head: ['Stage', 'Question', 'Output'],
          rows: [
            ['1. Product', 'Which form and process?', 'Product identity'],
            ['2. Specification', 'Which values and basis?', 'Data request'],
            ['3. Application', 'How will it be used?', 'Technical route'],
            ['4. Destination', 'Which market and importer?', 'Document check'],
            ['5. Commercial', 'Quantity, packaging, Incoterm', 'Quotation basis'],
          ],
        },
      },
      {
        heading: 'Company contact',
        body: ['Use the direct contact channel below. The site does not use a form and does not collect personal data.'],
        table: {
          head: ['Item', 'DINWEYS contact'],
          rows: [
            ['Legal entity', 'Zhangjiakou Dingwei Biotechnology Co., Ltd.'],
            ['Address', '3# Building, North Silicon Valley, Qiaodong District, Zhangjiakou City, Hebei, China'],
            ['Email', 'martin@dinweys.com'],
            ['Phone / WhatsApp / WeChat', '+86 13323237275'],
            ['Unified Social Credit Code', '91130702MADY9DX57U'],
            ['Customs registration', '1307961A3J'],
          ],
        },
      },
    ],
    faqs: [
      {
        q: 'Can I get a price immediately?',
        a: 'A price needs a product identity, quantity, packaging and destination. The site does not publish a price list or a formula price; the enquiry should establish those inputs first.',
      },
      {
        q: 'Can I request a sample?',
        a: 'Sample availability and terms are not published in this review build. Ask for the sample policy together with the product form and destination.',
      },
    ],
    cta: {
      heading: 'Ready to frame the enquiry?',
      body: 'Use the checklist above and send the product form, application and destination to martin@dinweys.com.',
      label: 'Review the product range',
      href: '/en/products/',
    },
  },

  'quality-assurance': {
    title: 'Flaxseed Quality Assurance and Documentation',
    description:
      'How a flaxseed ingredient quality file should be read: raw material, process controls, finished testing, batch records and certificate limits.',
    h1: 'Quality assurance is an evidence chain, not a logo',
    eyebrow: 'Quality assurance',
    intro:
      'A quality page is useful only when it shows how a product is controlled from raw material to batch record. A certificate alone does not tell a buyer what was tested, on which lot, by which method, or what happens when a result is out of specification.',
    sections: [
      {
        heading: 'What the buyer is actually evaluating',
        body: [
          'For a flaxseed ingredient, the quality question is product-specific. A 40 mesh powder, a 120 mesh powder, a cake, an oil and a gum have different oil, moisture and microbial risks. The control plan should follow the product and the process, not a generic checklist copied across the range.',
          'A supplier should be able to explain what is checked at receiving, what is controlled during processing, what is tested on the finished product, and how the lot is linked to the records.',
        ],
      },
      {
        heading: 'The evidence chain',
        body: ['A credible file connects four layers. If one layer is missing, the others are harder to rely on.'],
        bullets: [
          'Raw material: identity, supplier approval, moisture and foreign-material checks.',
          'Process: the parameters that affect the product, including grinding, pressing or defatting.',
          'Finished product: the agreed analytical, physical, microbiological and contaminant tests.',
          'Records: sampling, lot link, COA issue, deviations and corrective action.',
        ],
      },
      {
        heading: 'Documents buyers may request',
        body: ['The document set should match the product and the destination. It is not a universal package.'],
        table: {
          head: ['Document', 'What it should answer', 'What it does not prove'],
          rows: [
            ['TDS', 'Product identity and typical specification', 'Every future lot will match'],
            ['Specification', 'Agreed limits or range', 'The process route is correct'],
            ['COA', 'Results for a specific lot or sample', 'Market approval or product suitability'],
            ['Quality statement', 'How the control system is organised', 'That a certificate exists'],
            ['Traceability record', 'How a lot links to raw material and dispatch', 'That every test was performed'],
          ],
        },
      },
      {
        heading: 'What the document set does not prove',
        body: [
          'The site publishes the legal entity, address and customs registration. Certificate numbers beyond the customs registration, laboratory scope, capacity and “every batch tested” claims still need original documents and a defined scope. This page explains how to read the evidence, not what every certificate covers.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does a COA prove the product is safe?',
        a: 'No. A COA records the results of the tests it covers. Safety and suitability depend on the product, the process, the intended use and the destination requirements. A COA is one part of the evidence chain.',
      },
      {
        q: 'Can I request a quality questionnaire?',
        a: 'The site does not use a form. Send the product form, destination and the specific questionnaire or document list to martin@dinweys.com.',
      },
    ],
    cta: {
      heading: 'Reviewing a supplier quality file?',
      body: 'Start with the product identity and the process route, then check the specification, the batch record and the documents against each other.',
      label: 'Ask a quality question',
      href: '/en/contact/',
    },
  },

  'packaging-logistics': {
    title: 'Flaxseed Packaging and Logistics',
    description:
      'Packaging and logistics for flaxseed ingredients: barrier needs, bag and liner choices, pallet and container planning, storage and destination.',
    h1: 'Packaging has no universal default',
    eyebrow: 'Packaging & logistics',
    intro:
      'A flaxseed powder, a flaxseed cake and an oil do not have the same packaging requirement. Oil content, moisture sensitivity, particle size and the buyer’s handling system decide the format. A fixed 20 kg or 25 kg bag is a quotation detail, not a product truth.',
    sections: [
      {
        heading: 'Start with the product, not the bag',
        body: [
          'A high-oil powder needs protection from oxygen, light and moisture; a cake may need a different physical support; an oil needs a container and closure compatible with the grade. The packaging proposal should follow the product specification, not a catalogue default.',
        ],
      },
      {
        heading: 'What to confirm in the packaging proposal',
        body: ['Ask for the format in writing, including the parts that are easy to leave vague.'],
        bullets: [
          'Net weight and the unit actually quoted.',
          'Inner liner or barrier material, if used.',
          'Bag, carton, drum or bulk format.',
          'Pallet pattern and container-loading plan.',
          'Storage temperature, humidity and light protection.',
          'Opening, resealing and handling instructions.',
        ],
      },
      {
        heading: 'Storage and shelf life',
        body: [
          'Shelf life should be supported by the product, the packaging and a stability basis. It should not be copied from another flaxseed product or stated as a round number without evidence. The same applies to storage conditions: “cool and dry” is a direction, not a specification.',
        ],
      },
      {
        heading: 'From factory to destination',
        body: [
          'Transport planning starts with the origin, the port or delivery point, the Incoterm and the importer’s requirements. A port relationship does not guarantee a transit time, and a container plan does not replace a destination check. The export page explains the document sequence.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Do you supply 20 kg or 25 kg bags?',
        a: 'Those are examples, not confirmed DINWEYS packaging specifications. The actual format must be confirmed per product and per order before it is published or quoted.',
      },
      {
        q: 'Can packaging be customised?',
        a: 'Customisation depends on the product, the supplier’s actual capability and the order volume. It should be confirmed with the sample and the packaging proposal, not assumed from a catalogue.',
      },
    ],
    cta: {
      heading: 'Need a packaging proposal?',
      body: 'Send the product form, destination, quantity and handling constraints. The format can then be checked against the actual product rather than a generic bag size.',
      label: 'Discuss packaging',
      href: '/en/contact/',
    },
  },

  'technical-data': {
    title: 'Flaxseed Technical Data and COA Requests',
    description:
      'How to request and compare flaxseed TDS, specifications and COAs: what each document answers and how to prepare a complete request for a useful reply.',
    h1: 'TDS, specification and COA: three different documents',
    eyebrow: 'Technical data',
    intro:
      'A technical data sheet, a product specification and a certificate of analysis answer different questions. Mixing them is one of the fastest ways to compare two suppliers on the wrong basis.',
    sections: [
      {
        heading: 'What each document does',
        body: ['Use the document that matches the decision you are making.'],
        table: {
          head: ['Document', 'Question it answers', 'Typical use'],
          rows: [
            ['TDS', 'What is the product and what are its typical characteristics?', 'Early technical screening'],
            ['Specification', 'What limits or range has been agreed?', 'Purchase contract and QA review'],
            ['COA', 'What were the results for this lot or sample?', 'Batch release and incoming inspection'],
          ],
        },
      },
      {
        heading: 'What to put in a request',
        body: [
          'The site does not use a form. Send the product form, the application, the destination and the document you need to martin@dinweys.com. A request that names the product identity and the decision is easier to answer than “send me your specification”.',
        ],
        bullets: [
          'Product form: powder, cake, meal, oil, hulls or gum.',
          'Process route, if already known.',
          'Application and destination market.',
          'Document needed: TDS, specification, sample COA or packaging proposal.',
          'Any customer-specific test method or questionnaire.',
        ],
      },
      {
        heading: 'What is available in this review build',
        body: [
          'No product-specific TDS, COA, certificate or laboratory result is published here. Those documents must come from the actual product and lot. This page explains the request and comparison logic; it does not substitute a real document.',
        ],
      },
      {
        heading: 'How to compare two documents',
        body: [
          'Check the product identity, the analytical basis, the method, the specification type and the date. If one supplier reports a typical value and another reports a guarantee, the numbers are not on the same footing. If one result is as-is and the other is dry-matter, convert or ask for the same basis before comparing.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I download a COA from the site?',
        a: 'Not in this review build. A COA must correspond to a real lot or sample; publishing a generic COA would be misleading. Request the document for the product and lot you are evaluating.',
      },
      {
        q: 'Is a TDS enough to place an order?',
        a: 'No. A TDS describes the product, but the purchase specification, the lot-specific COA, the packaging and the delivery terms still need to be agreed.',
      },
    ],
    cta: {
      heading: 'Need a technical document?',
      body: 'Prepare the product form, application, destination and the exact document you need. The request can then be routed without a form.',
      label: 'Contact DINWEYS',
      href: '/en/contact/',
    },
  },

  'food-applications': {
    title: 'Food-Grade Flaxseed Ingredients',
    description:
      'Food-grade flaxseed from DINWEYS: brown and golden seed, 40/80/120 mesh powder, hulls, cake, oil and gum. What to verify before a food use quote.',
    h1: 'Food grade is a use context, not a single certificate',
    eyebrow: 'Food-grade applications',
    intro:
      'The owner-supplied range covers brown and golden flaxseed, 40, 80 and 120 mesh powder, hulls, cake, oil and gum, for food-grade use as well as pet food ingredients. That statement is a starting point for specification and evidence, not a substitute for destination-specific approval.',
    sections: [
      {
        heading: 'What “food grade” has to establish',
        body: [
          'There is no single global food-grade certificate that makes every flaxseed product acceptable in every market. The buyer needs the product identity, the intended food use, the applicable specification, the contaminants and microbiology relevant to that use, and the documents the destination authority or customer requires.',
          'A supplier statement that a product is “food grade” should therefore be followed by the evidence behind it. This page separates the claim from the documents instead of treating the phrase as a label.',
        ],
      },
      {
        heading: 'Direct-edible seed and powder in China',
        body: [
          'The NHC interpretation of 2017 states that directly edible flaxseed applies GB 19300-2014, the national food-safety standard for nuts and seeds, and recommends a label statement such as “consume after cooking”. The same document notes that heat treatment reduces cyanogenic glycosides; this is a handling and labelling point, not a health claim.',
          'The 40, 80 and 120 mesh powders do not have a dedicated published GB product standard. A food-grade specification therefore has to combine GB 19300-2014, the contaminant, mycotoxin and pesticide limits, a defined product specification and the customer’s destination requirements. That is why the site does not treat “food grade” as a single certificate.',
        ],
      },
      {
        heading: 'The forms in the current range',
        body: ['The food use discussion should start with the exact form and specification, not with a generic “flaxseed” request.'],
        table: {
          head: ['Product', 'Food-use starting point', 'What remains product-specific'],
          rows: [
            ['Brown / golden flaxseed', 'Whole seed for milling or blending', 'Cleaning, purity, moisture, colour consistency'],
            ['40 mesh powder', 'Coarser milled powder', 'Mesh distribution, oil, moisture, oxidation'],
            ['80 mesh powder', 'General milled powder', 'Mesh distribution, flow, oxidation'],
            ['120 mesh powder', 'Finer milled powder', 'Fineness, dispersion, dusting, oxidation'],
            ['Flaxseed hulls', 'Fibre-focused fraction', 'Purity, fibre, particle size, foreign material'],
            ['Flaxseed cake', 'Pressed solid for further processing', 'Cake form, residual oil, moisture'],
            ['Flaxseed oil', 'Liquid oil', 'Extraction, refining, fatty acids, PV, AV'],
            ['Flaxseed gum', 'Functional mucilage fraction', 'Purity, viscosity method, microbiology'],
          ],
        },
      },
      {
        heading: 'Documents to request before a food quotation',
        body: ['The exact list depends on the product and the destination, but the conversation should not stop at a price.'],
        bullets: [
          'Product specification with units, basis and test methods.',
          'Lot-specific COA, not a generic certificate.',
          'Process description, including any heat treatment or extraction step.',
          'Packaging and storage proposal for the actual product.',
          'Food-safety and regulatory documents required by the destination or customer.',
          'Allergen, cross-contact and shared-line information where relevant to the buyer’s risk assessment.',
        ],
      },
      {
        heading: 'What this page does not claim',
        body: [
          'It does not claim organic, non-GMO, halal, kosher, FDA approval or any other certification. It does not claim that every product in the list is automatically food grade in every market. Those are evidence-based statuses that must be confirmed product by product and destination by destination.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are all nine products food grade?',
        a: 'The owner lists food-grade use alongside pet food ingredients. The specific grade, specification and destination documents still need to be confirmed for each product and each lot; a generic range statement is not a lot-specific certificate.',
      },
      {
        q: 'Can the same product be used in pet food and food?',
        a: 'The intended use changes the specification, the contaminants and microbiology to review, the labelling and the destination requirements. Do not assume that a pet-food specification automatically satisfies a food-grade requirement.',
      },
    ],
    cta: {
      heading: 'Evaluating a food-grade flaxseed form?',
      body: 'Name the product, mesh, intended food use and destination. The document request can then be matched to the actual product instead of a generic grade claim.',
      label: 'Discuss a food use',
      href: '/en/contact/',
    },
  },

  standards: {
    title: 'Flaxseed Standards and Compliance Map',
    description:
      'A product-by-product map of Chinese standards for flaxseed, 40/80/120 mesh powder, hulls, cake, oil and gum, with GB, LS/T and NY/T distinctions.',
    h1: 'Which standard applies to which flaxseed product?',
    eyebrow: 'Standards & compliance',
    intro:
      'Not every product in this range is covered by one GB product standard. Flaxseed, flaxseed oil and flaxseed gum have distinct standards; flaxseed cake is covered by a grain-industry standard and, for feed use, an agriculture-industry standard. The 40/80/120 mesh powders do not have a dedicated published GB product standard and need a product specification plus the applicable food-safety or feed requirements.',
    sections: [
      {
        heading: 'First, separate the kinds of standard',
        body: [
          'A GB or GB/T number is not automatically a “food-grade certificate”. A mandatory food-safety standard, a recommended product standard and an industry standard answer different questions. The product page should say which one it is using and what that standard actually covers.',
        ],
        bullets: [
          'GB: mandatory national standard, often a food-safety limit or test method.',
          'GB/T: recommended national standard, often a product grade, quality or test method.',
          'LS/T: grain-industry recommended standard; not a GB.',
          'NY/T: agriculture-industry recommended standard; used for feed ingredients.',
          'NHC letter / MOA catalogue: an official interpretation or listing, not a product certificate.',
        ],
      },
      {
        heading: 'Product-to-standard map',
        body: ['Use this as a starting point for the specification conversation, not as a claim that a particular lot has passed.'],
        table: {
          head: ['Product', 'Primary reference', 'Also check', 'Scope note'],
          rows: [
            ['Brown / golden flaxseed', 'GB/T 15681-2022', 'GB 19300-2014; GB 2761; GB 2762; GB 2763', 'GB/T 15681 covers raw oilseed trade/processing; direct-edible use follows GB 19300 and the NHC letter.'],
            ['40 mesh powder', 'GB 19300-2014 + product specification', 'GB 2761; GB 2762; GB 2763; GB 14881', 'No dedicated published GB for a mesh-specific powder; the product specification must define identity, mesh, process and tests.'],
            ['80 mesh powder', 'GB 19300-2014 + product specification', 'GB 2761; GB 2762; GB 2763; GB 14881', 'Same caveat as 40 mesh; mesh alone is not a complete food specification.'],
            ['120 mesh powder', 'GB 19300-2014 + product specification', 'GB 2761; GB 2762; GB 2763; GB 14881', 'Finer powder needs a defined particle distribution, oxidation and packaging basis.'],
            ['Flaxseed hulls', 'GB 19300-2014 + product specification', 'GB 2761; GB 2762; GB 2763; GB 14881', 'No dedicated published GB for the separated hull fraction; define purity and fibre basis.'],
            ['Flaxseed cake', 'LS/T 3317-2019', 'NY/T 216-2023; GB 13078-2017', 'LS/T is a grain-industry standard, not a GB; feed use follows NY/T 216 and feed hygiene rules.'],
            ['Flaxseed oil', 'GB/T 8235-2019', 'GB 2716-2018; GB 2760-2024; GB 2761; GB 2762; GB 2763', 'Crude and finished oil have different quality and trade requirements; refining status must be stated.'],
            ['Flaxseed gum', 'GB 1886.175-2016', 'GB 2760-2024; GB 2762-2025', 'Food-additive identity; use levels and permitted categories are set by GB 2760.'],
          ],
        },
      },
      {
        heading: 'Reference values buyers often ask about',
        body: [
          'The values below are limits or grades from the named standards, not DINWEYS lot results. A quotation should still be tied to a product specification and a lot-specific COA.',
        ],
        table: {
          head: ['Reference', 'Value', 'Read it as'],
          rows: [
            ['LS/T 3317-2019 — flaxseed cake', 'Crude fat ≤7.0% (dry basis); crude protein ≥30.0% (dry basis); crude fibre ≤9.0%; total ash ≤6.0%; moisture ≤12.0%', 'Industry quality limits for cake; not a food-grade certificate'],
            ['GB 1886.175-2016 — flaxseed gum', 'Viscosity ≥6000 mPa·s; drying loss ≤12.0%; ash ≤12.0%; arsenic ≤1.0 mg/kg; lead ≤1.0 mg/kg', 'Food-additive technical requirements; confirm test method and grade'],
            ['GB/T 8235-2019 — flaxseed oil', 'Acid value: grade 1 ≤1.0, grade 2 ≤3.0 mg KOH/g; moisture and volatile matter ≤0.20%; insoluble impurities ≤0.05%', 'Oil quality grades; check the full current table and the crude/finished status'],
            ['GB 19300-2014 — seeds', 'Acid value (fat) ≤3 mg KOH/g; peroxide value depends on the category (raw seeds / other)', 'Food-safety reference for direct-edible seeds; confirm the product category'],
          ],
        },
      },
      {
        heading: 'Food, pet food and food additive are three different paths',
        body: [
          'Direct-edible flaxseed and flaxseed powder in China are handled under GB 19300-2014, following the NHC interpretation; the label should advise “consume after cooking” or a similar handling statement. Pet-food ingredient use follows the feed route, including the MOA feed ingredient catalogue and GB 13078 hygiene limits. Flaxseed gum used as a food additive follows GB 1886.175 and the permitted uses in GB 2760.',
          'A product cannot be called food grade merely because it is also sold as a pet-food ingredient, and a food-additive grade is not the same as a food ingredient grade. The intended use determines the standard path. The new labelling standards GB 7718-2025 and GB 28050-2025 have been published but take effect on 16 March 2027; check the transition with the buyer before printing a retail label.',
        ],
      },
      {
        heading: 'What DINWEYS still has to document',
        body: [
          'The site can now show the correct standard map, but it cannot claim that a plant, process or lot has passed. Still needed: product specifications for all nine identities, lot COAs, the applicable food-production or feed licence, the actual process route, packaging and shelf-life basis, and the destination-specific documents.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are all nine products covered by a GB standard?',
        a: 'No. Flaxseed, flaxseed oil and flaxseed gum have distinct national standards; flaxseed cake uses LS/T 3317 (grain industry) and NY/T 216 for feed; the 40/80/120 mesh powders have no dedicated published GB product standard. A product specification and the applicable food-safety or feed requirements are still needed.',
      },
      {
        q: 'Does citing GB/T 15681-2022 mean the product is food grade?',
        a: 'No. GB/T 15681-2022 is a recommended standard for raw flaxseed trade and processing. Direct-edible use is assessed under GB 19300-2014 and the NHC interpretation; food grade also depends on the product specification, contaminants, microbiology and destination requirements.',
      },
    ],
    cta: {
      heading: 'Need the standard path for a product?',
      body: 'Name the product, mesh, intended use and destination. The correct standard set can then be separated from the marketing claim.',
      label: 'Discuss standards',
      href: '/en/contact/',
    },
  },

  factory: {
    title: 'Flaxseed Factory in Zhangjiakou',
    description:
      'Inside the DINWEYS flaxseed factory in Zhangjiakou: a 20,000 m² site, 308 staff, full cleaning, dehulling, milling, pressing and packing operations.',
    h1: 'Inside the 20,000 m² flaxseed factory',
    eyebrow: 'Factory',
    intro:
      'The DINWEYS factory is located in Zhangjiakou, Hebei, about 160 km from Beijing. The site covers 20,000 m², with 4,000 m² of flaxseed processing lines, 308 employees and a dedicated R&D department and laboratory.',
    sections: [
      {
        heading: 'Site and people',
        body: ['The factory is set up for flaxseed, not a generic agricultural line. The numbers below are the company facts used across this site.'],
        table: {
          head: ['Item', 'Factory fact'],
          rows: [
            ['Location', 'Zhangjiakou City, Hebei Province, China'],
            ['Site area', '20,000 m²'],
            ['Production line', '4,000 m²'],
            ['Employees', '308'],
            ['Technical team', '15+ experts, including 3 doctoral-level specialists'],
            ['R&D and laboratory', 'In-house department and laboratory'],
            ['Government status', 'Local government key project'],
            ['Compliance', 'ISO management system certification; food production licence; feed production licence; customs registration'],
          ],
        },
      },
      {
        heading: 'Processing lines',
        body: [
          'The factory integrates cleaning, destoning, magnetic separation, dehulling, hull separation, milling, sieving, pressing, oil handling and gum extraction. Different product forms use different parts of the line, so the process route is product-specific.',
          'The equipment is selected for flaxseed processing and includes the control points that matter for this seed: foreign material, hull/kernel separation, particle size, oil exposure and metal detection.',
        ],
      },
      {
        heading: 'From receiving to dispatch',
        body: ['A typical lot moves through the following sequence. The exact route depends on whether the product is whole seed, powder, hulls, cake, oil or gum.'],
        bullets: [
          'Receiving: supplier, lot, vehicle and COA check.',
          'Preparation: cleaning, destoning and magnetic separation.',
          'Processing: dehulling, milling, sieving, pressing or extraction.',
          'Quality: in-process checks and finished-product sampling.',
          'Packing: liner, net weight, lot code and metal detection.',
          'Dispatch: customs documents and destination-specific requirements.',
        ],
      },
      {
        heading: 'What a buyer can verify',
        body: [
          'A buyer can request a supplier questionnaire, certificate scope, product specification, lot COA, factory audit or a site visit. The company’s legal entity, Unified Social Credit Code and customs registration are listed on the About and Certifications pages.',
          'The factory page describes the site and capability. It does not replace the product specification, the HACCP plan or a buyer’s own audit.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Where is the factory?',
        a: 'The factory is in Zhangjiakou City, Hebei Province, China, about 160 km from Beijing. The head office address is 3# Building, North Silicon Valley, Qiaodong District, Zhangjiakou.',
      },
      {
        q: 'How large is the site and how many people work there?',
        a: 'The site covers 20,000 m², with a 4,000 m² production line and 308 employees. The company also has an R&D department and laboratory.',
      },
      {
        q: 'Can buyers visit or audit the factory?',
        a: 'A factory visit or supplier audit can be discussed with the commercial contact. Certificate scope, product specifications and lot documents should be prepared before the visit.',
      },
    ],
    cta: {
      heading: 'Need a factory profile or audit pack?',
      body: 'Ask for the company profile, certificate scope, product specification or supplier questionnaire. The reply should match the document you need.',
      label: 'Contact DINWEYS',
      href: '/en/contact/',
    },
  },

  certifications: {
    title: 'Certifications, Licenses and Customs Registration',
    description:
      'DINWEYS credentials: ISO management system certification, food production licence, feed production licence, China customs registration and company details.',
    h1: 'Certifications, licences and registrations',
    eyebrow: 'Compliance',
    intro:
      'DINWEYS is the flaxseed brand of Zhangjiakou Dingwei Biotechnology Co., Ltd. The company reports ISO management system certification, a national food production licence, a feed production licence and China customs registration. This page separates the company credential from the product specification and the lot COA.',
    sections: [
      {
        heading: 'Company credentials',
        body: ['Certificate numbers and scope are available to qualified buyers for verification. The site does not invent a certificate number or a scope that the owner has not approved.'],
        table: {
          head: ['Credential', 'Status', 'What it covers'],
          rows: [
            ['ISO management system certification', 'Company reports certified', 'Quality and food-safety management system; specific standard, scope and certificate number available on request'],
            ['Food Production License (SC)', 'Company reports issued', 'Food production scope for flaxseed products; licence number and product list available on request'],
            ['Feed Production License', 'Company reports issued', 'Feed ingredient production scope; licence number and product list available on request'],
            ['China Customs Registration', 'Registered — No. 1307961A3J', 'Customs registration for the legal entity'],
            ['Unified Social Credit Code', '91130702MADY9DX57U', 'Legal entity registration in Zhangjiakou, Hebei'],
            ['HACCP-based food safety system', 'Implemented; certificate scope to be confirmed', 'Hazard analysis and CCP management; see the HACCP page'],
            ['Local government key project', 'Company statement', 'The project is described as a local government key project'],
          ],
        },
      },
      {
        heading: 'What a certificate does and does not prove',
        body: [
          'A certificate proves that a management system or production activity has been assessed within a defined scope. It does not prove that a particular lot meets a particular specification. The lot COA, the product specification and the purchase contract remain separate documents.',
          'Food and feed are different regulatory paths. A food production licence does not automatically cover a feed ingredient, and a feed licence does not make a product food grade. The intended use and destination decide the path.',
        ],
      },
      {
        heading: 'How to verify',
        body: [
          'The legal entity can be checked through the Chinese enterprise credit system and public business databases. The customs registration number is listed above. Certificate copies, scope documents and licence details can be requested from the commercial contact.',
        ],
        bullets: [
          'Match the legal entity name exactly: Zhangjiakou Dingwei Biotechnology Co., Ltd.',
          'Check the Unified Social Credit Code and customs registration.',
          'Ask for the certificate scope, not only the certificate image.',
          'Ask which product and process the licence covers.',
          'Check the COA separately for each lot.',
        ],
      },
      {
        heading: 'What is not claimed',
        body: [
          'This page does not claim FDA approval, organic certification, non-GMO certification, halal or kosher certification, BRC or a customer approval that the owner has not supplied. Those claims require their own certificate and scope.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is DINWEYS ISO certified?',
        a: 'The company reports ISO management system certification. The specific standard, certificate number and scope are available for buyer verification; this page does not invent them.',
      },
      {
        q: 'Does the company have food and feed licences?',
        a: 'The company reports a national food production licence and a feed production licence. The licence numbers and product scope should be checked against the product and destination.',
      },
      {
        q: 'Is a certificate enough to approve a supplier?',
        a: 'No. A buyer should also review the specification, COA, HACCP plan, factory audit, traceability and the destination requirements. The certificate is one input, not the whole decision.',
      },
    ],
    cta: {
      heading: 'Need the certificate and licence pack?',
      body: 'Ask for the legal entity, certificate scope, food/feed licence details and the customs registration. The documents can be matched to your supplier questionnaire.',
      label: 'Request compliance documents',
      href: '/en/contact/',
    },
  },

  'rnd-lab': {
    title: 'Flaxseed R&D and Laboratory',
    description:
      'DINWEYS R&D and laboratory: 15+ technical experts, 3 doctoral specialists, product development, process optimisation and application support.',
    h1: 'R&D and laboratory behind the product',
    eyebrow: 'R&D and laboratory',
    intro:
      'The R&D department and laboratory support product development and continuous process optimisation. The team works across product form, particle size, oil exposure, application fit and the quality questions that come back from customers.',
    sections: [
      {
        heading: 'The technical team',
        body: [
          'The company’s technical team includes 15+ experts, with 3 doctoral-level specialists. The team sits alongside production and quality rather than in a separate sales function.',
        ],
        bullets: [
          'Product form and specification development.',
          'Milling, sieving, pressing and extraction process optimisation.',
          'Application trials for food and pet-food ingredients.',
          'Root-cause work on customer quality questions.',
        ],
      },
      {
        heading: 'What the laboratory supports',
        body: ['The laboratory is part of the quality routine. It supports the checks that decide whether a product can be released and whether a process change is safe to scale.'],
        bullets: [
          'Raw-material identity and incoming checks.',
          'Moisture, fat, protein, fibre and ash testing.',
          'Acid value and peroxide value for oil-bearing products.',
          'Particle-size and sieve checks for powders.',
          'Viscosity and purity checks for gum.',
          'Contaminant, mycotoxin and microbiological test coordination.',
        ],
      },
      {
        heading: 'How a product project runs',
        body: ['A customer project should move through a documented sequence, not a single sample request.'],
        bullets: [
          'Brief: product form, application, destination and quality target.',
          'Sample: representative lot and the relevant specification.',
          'Trial: application test at the customer’s process conditions.',
          'Specification: agree the parameter, method and basis.',
          'Scale-up: confirm the process and the lot release checks.',
        ],
      },
      {
        heading: 'What the lab does not replace',
        body: [
          'The laboratory supports the company’s own quality system. It does not replace the customer’s formulation, nutrition, regulatory or destination review, and it does not turn a sample result into a permanent guarantee.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does DINWEYS have its own R&D and laboratory?',
        a: 'Yes. The company has an R&D department and laboratory supporting product development and process optimisation, with 15+ technical experts including 3 doctoral-level specialists.',
      },
      {
        q: 'Can the lab test a customer’s application?',
        a: 'Application trials can be discussed with the technical team. The customer should provide the process, target role, destination and the specification or questionnaire to be addressed.',
      },
      {
        q: 'Is a lab result the same as a COA?',
        a: 'No. A laboratory result supports a decision; a COA is a lot-specific document tied to the product, lot and test methods. The two should not be used interchangeably.',
      },
    ],
    cta: {
      heading: 'Have a product or process question?',
      body: 'Send the product form, application, destination and the question you want the technical team to answer.',
      label: 'Discuss with the technical team',
      href: '/en/contact/',
    },
  },

  editorial: {
    title: 'Editorial Standards and Corrections',
    description:
      'How DINWEYS researches, writes, reviews and corrects its flaxseed content: technical authorship, standards citations, review and correction policy.',
    h1: 'How DINWEYS researches and reviews its content',
    eyebrow: 'Editorial standards',
    intro:
      'DINWEYS publishes technical buying notes, product specifications and standards maps. This page explains who writes them, which sources are used, how product data is separated from marketing copy, and how corrections are handled.',
    sections: [
      {
        heading: 'Who writes and reviews',
        body: [
          'Content is prepared by the DINWEYS Technical Editorial Team and reviewed by the company’s Quality and R&D functions for technical accuracy. The team works with the product, production and export staff who handle the actual specifications and customer questions.',
          'The site does not use invented author credentials. Where a page depends on a named standard or a laboratory result, the source or the document status is shown.',
        ],
      },
      {
        heading: 'Sources and citations',
        body: [
          'Standards pages link to the official standard record or the issuing authority. Product pages separate the standard reference, the company specification and the lot COA. Articles use public standards, regulator guidance and supplier documents; a reference link does not mean that DINWEYS holds the certificate or approval.',
        ],
        bullets: [
          'Chinese standards: SAMR, NHC, LS/T and NY/T records.',
          'Food and feed rules: GB 19300, GB 2761, GB 2762, GB 2763, GB 13078 and the MOA feed catalogue.',
          'Company facts: owner-supplied company profile, licences and registration details.',
          'Product data: controlled specification and lot COA, not a generic web page.',
        ],
      },
      {
        heading: 'Product data and marketing copy',
        body: [
          'A product page explains the form, process and buying questions. A specification sheet states the parameter, method and value. A COA states the result for a specific lot. These are different documents and should not be collapsed into one marketing sentence.',
          'If a value is not available for a particular lot, the document should say so rather than filling the gap with a plausible number.',
        ],
      },
      {
        heading: 'Corrections and contact',
        body: [
          'If you find an error in a standard reference, a product claim or a company fact, contact martin@dinweys.com with the page URL and the source you are relying on. Corrections are reviewed by the technical team and, where appropriate, the page and its date are updated.',
          'The site does not accept paid placement in technical articles or standards pages. Commercial relationships do not change the technical conclusion of a buying note.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Who is responsible for the technical content?',
        a: 'The DINWEYS Technical Editorial Team prepares the content, with review by the company’s Quality and R&D functions. Contact details are on the contact page.',
      },
      {
        q: 'How do I report an error?',
        a: 'Send the page URL, the sentence and the source that supports the correction to martin@dinweys.com. The technical team will review it and update the page if needed.',
      },
      {
        q: 'Are the articles independent?',
        a: 'They are DINWEYS technical notes, not independent journalism. They are written for buyer education and are reviewed against the standards and company documents cited on the page.',
      },
    ],
    cta: {
      heading: 'Found something that needs correction?',
      body: 'Send the page URL and the source. A specific correction is more useful than a general comment.',
      label: 'Contact the editorial team',
      href: '/en/contact/',
    },
  },

  methodology: {
    title: 'How DINWEYS Describes Flaxseed Data',
    description:
      'DINWEYS methodology for flaxseed numbers: standard limits, company specifications and lot COAs, what each proves, and how buyers can challenge a value.',
    h1: 'How we describe flaxseed data',
    eyebrow: 'Methodology',
    intro:
      'A flaxseed number is only useful when the reader knows what kind of number it is. This page explains the three data layers used across the site, how each is produced, what each cannot tell a buyer, and how to challenge a value that does not fit the application.',
    sections: [
      {
        heading: 'Three kinds of numbers, three different jobs',
        body: [
          'The site uses a deliberately small vocabulary. A standard limit, a company specification and a lot result are not interchangeable, even when they describe the same parameter and use the same unit.',
        ],
        table: {
          head: ['Layer', 'What it is', 'What it can support'],
          rows: [
            ['Standard limit', 'A value or method published in a standard such as GB/T 15681, GB/T 8235, LS/T 3317 or GB 1886.175.', 'A regulatory or market reference; it does not show what a specific lot contains.'],
            ['Company specification', 'The parameter, method, unit and release range that DINWEYS proposes for a product form.', 'A contract discussion and a consistent production target; it is not a batch result.'],
            ['Lot COA', 'The measured result for a defined lot, with the method and the release decision.', 'Evidence for that lot only; it does not guarantee the next lot.'],
          ],
        },
      },
      {
        heading: 'How each layer is produced',
        body: [
          'A standard limit comes from the published standard and its scope. The standard may define the product category, the test method, the limit and the version date. A standard can be replaced; the version matters. A page that cites a standard should show the number and year, not only the family name.',
          'A company specification is written around a product form and a process route. For a milled product, the specification should state the mesh, the sieve method, moisture basis, fat basis and the release range. For oil, it should state acid value, peroxide value, moisture and the method. For gum, it should state viscosity conditions and purity parameters. The specification is a controlled document; it should have a version, an owner and a review date.',
          'A lot COA is generated from a sample taken from a defined lot. It should identify the product, lot code, production date, sample date, test method, result, specification range and release decision. A COA without a lot code is not a lot COA. A COA without a method is difficult to compare with another laboratory.',
        ],
      },
      {
        heading: 'What a number cannot tell you',
        body: [
          'A specification value is not an application result. The same 40-mesh powder can behave differently in a dry pet-food blend, a bakery mix or a beverage, because the matrix, the water activity and the process are different.',
          'A standard limit is not a destination approval. Chinese standards, EU rules, US rules and the importer’s own specification can all apply at once. A product can meet a Chinese standard and still fail a customer’s internal specification or a destination label rule.',
          'A lot result is not a shelf-life study. A COA at release does not prove that the product will remain within specification after six months in a warehouse, especially for oil-bearing products where oxidation is the limiting change.',
          'A result is not a method. Two laboratories can report different fat values because one uses Soxhlet and the other uses a different extraction or a different basis. The method and the basis must travel with the number.',
        ],
        bullets: [
          'Not proof of application performance.',
          'Not proof of destination compliance.',
          'Not proof of shelf life or storage stability.',
          'Not proof that another lot will be identical.',
          'Not proof that another laboratory will reproduce the result.',
          'Not proof of a certificate, approval or customer listing.',
        ],
      },
      {
        heading: 'How to reproduce or challenge a value',
        body: ['A buyer does not have to accept a number on a web page. The useful challenge is specific and documentary.'],
        bullets: [
          'Ask for the controlled specification: parameter, method, unit, basis, release range and version.',
          'Ask for the lot COA that corresponds to the sample or the shipment, not only a generic product sheet.',
          'Compare the method and the basis before comparing the number; a dry-basis value and an as-is value are not the same claim.',
          'If the result is disputed, agree a retained sample, a referee method and a laboratory before the next shipment.',
        ],
      },
      {
        heading: 'What this site will not do',
        body: [
          'The site does not publish a certificate number that the owner has not approved, a customer name without permission, or a laboratory result that cannot be tied to a lot. It does not use a typical value to fill a missing release result, and it does not treat a standard limit as a company guarantee.',
          'Where a page is a review draft, the page says so. Where a value is a company target rather than a measured result, the page should say that too. The distinction is more useful than a more precise-looking number.',
        ],
      },
      {
        heading: 'Corrections and review',
        body: [
          'The methodology is reviewed with the Quality and R&D functions when a standard changes, when a product specification is revised, or when a buyer provides a documented contradiction. Corrections are handled through the editorial and corrections process; the page URL and the source are required so the change can be checked rather than guessed.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Why do two flaxseed suppliers report different protein values?',
        a: 'The result can differ because of the sample, the test method, the moisture basis, the variety, the growing season or the laboratory. Compare the method and the basis before comparing the number.',
      },
      {
        q: 'Is a typical value a guarantee?',
        a: 'No. A typical value describes a observed range or a production target. A guarantee should be written into the specification and verified by the lot COA.',
      },
      {
        q: 'Can a standard limit be used as a specification?',
        a: 'A standard limit can be a starting reference. The company specification still has to state the product form, method, basis and release range that the buyer and seller will use.',
      },
    ],
    cta: {
      heading: 'Need the method behind a number?',
      body: 'Ask for the specification version, the test method and the lot COA. A document trail is more useful than a single figure.',
      label: 'Request the data package',
      href: '/en/contact/',
    },
  },

  corrections: {
    title: 'Corrections and Content Updates',
    description:
      'DINWEYS correction policy: how to report an error in a standard, product claim or company fact, the response targets, and the public correction log.',
    h1: 'Corrections and content updates',
    eyebrow: 'Corrections',
    intro:
      'Technical pages go stale when a standard is replaced, a specification is revised or a company fact changes. This page defines how DINWEYS corrects, clarifies, updates or retracts published content, and how to report a problem.',
    sections: [
      {
        heading: 'Four kinds of change',
        body: ['Not every edit is a correction. The label matters because it tells the reader whether the original statement was wrong, incomplete, outdated or withdrawn.'],
        table: {
          head: ['Type', 'Meaning', 'What the reader sees'],
          rows: [
            ['Correction', 'A factual error in a standard reference, product value, name, date or company fact.', 'The page is corrected and the change is logged with the date and the source.'],
            ['Clarification', 'The original statement was not wrong but could be misread.', 'The sentence is rewritten; the log records the clarification.'],
            ['Update', 'A standard, specification, certificate or company fact has changed since publication.', 'The page is updated to the current version and the old version is noted where useful.'],
            ['Retraction', 'A claim cannot be supported and should not remain published.', 'The claim is removed; the log records the retraction and the reason.'],
          ],
        },
      },
      {
        heading: 'Response targets',
        body: ['These are targets for a review build, not a contractual service level. A standards question may need the issuing authority or a laboratory before it can be answered.'],
        table: {
          head: ['Stage', 'Target'],
          rows: [
            ['Acknowledge the report', 'Within 2 business days'],
            ['Triage: correction, clarification, update or retraction', 'Within 5 business days'],
            ['Technical review with Quality/R&D', 'Within 10 business days'],
            ['Page update and log entry', 'Within 15 business days, or a status note if the source is still pending'],
          ],
        },
      },
      {
        heading: 'What to send',
        body: ['A useful report is specific. It should let the technical team find the sentence and test the claim without a long exchange.'],
        bullets: [
          'The exact page URL.',
          'The sentence or table row that is wrong.',
          'The source you are relying on: standard number and year, regulator page, certificate or test report.',
          'Whether the issue affects a product specification, a lot COA, a label or only the explanatory text.',
          'Your contact details if you want a reply; the site does not collect them through a form.',
        ],
      },
      {
        heading: 'Public correction log',
        body: [
          'No public corrections have been recorded for this review build as of 5 December 2026. When a correction is made, the log will show the date, the page, the type of change and the source used. Silent edits are not used for material corrections.',
        ],
      },
      {
        heading: 'Independence and commercial content',
        body: [
          'Technical pages and standards pages are not paid placements. A commercial relationship does not change a technical conclusion, and a supplier payment does not buy a correction or a removal. If a page contains a commercial claim, the claim should be identifiable as a company statement.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How do I report an error?',
        a: 'Send the page URL, the sentence, the source and the impact to martin@dinweys.com. The technical team will triage it under the correction policy.',
      },
      {
        q: 'Do you publish a correction log?',
        a: 'Yes. Material corrections, clarifications, updates and retractions are logged with the date, page and source. The current review build has no recorded corrections.',
      },
      {
        q: 'Will you remove a page because a supplier asks?',
        a: 'A commercial request alone is not a reason to remove a technical page. A documented factual error is handled through the correction process.',
      },
    ],
    cta: {
      heading: 'Report a specific error',
      body: 'Send the URL and the source. The more specific the report, the faster the technical team can verify it.',
      label: 'Contact the editorial team',
      href: '/en/contact/',
    },
  },
};
