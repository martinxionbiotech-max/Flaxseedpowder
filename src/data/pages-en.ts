import type { PageContent } from './types';

export const EN_PAGES: Record<string, PageContent> = {
  home: {
    title: 'Flaxseed Ingredients for Pet Food Manufacturing',
    description:
      'DINWEYS supplies flaxseed ingredients for pet food manufacturing, including full-fat powder, pressed meal and defatted meal, with documentation support.',
    h1: 'Flaxseed ingredients for pet food manufacturing',
    eyebrow: 'DINWEYS · Flaxseed ingredient supply',
    intro:
      'A flaxseed ingredient is not one product with one specification. The form, the oil-removal route and the documentation behind a lot change what a pet food manufacturer can actually evaluate. DINWEYS is built around that distinction.',
    sections: [
      {
        heading: 'Start with the product form, not the label',
        body: [
          '“Flaxseed powder” and “flaxseed meal” are often used as if they were interchangeable. They are not. Whole-seed grinding keeps the natural oil in the powder. Mechanical pressing removes part of the oil and produces a press cake; further grinding produces an expeller-pressed meal. A defatted meal has had oil removed by a route that must be stated, not inferred.',
          'For a pet food project, the useful first question is therefore not “which flaxseed product is cheapest?” but “which form fits the process, the label and the nutritional target?” That answer changes the specification you should request.',
        ],
        bullets: [
          'Full-fat powder: whole flaxseed is ground; natural oil remains in the ingredient.',
          'Expeller-pressed meal: mechanical pressing removes oil; the solid fraction is further processed.',
          'Defatted meal: oil is removed by a defined process; the method must be confirmed before the name is used.',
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
            ['Full-Fat Flaxseed Powder', 'Powder', 'Oil content, particle size and oxidation control'],
            ['Expeller-Pressed Flaxseed Meal', 'Meal', 'Residual oil, protein and pressing route'],
            ['Flaxseed Press Cake', 'Cake', 'Press form, residual oil and further processing'],
            ['Defatted Flaxseed Meal', 'Meal', 'Defatting method and residual fat'],
            ['Flaxseed Oil', 'Oil', 'Extraction, refining and oxidation indicators'],
            ['Flaxseed Hulls', 'Hulls', 'Separation route, fibre and foreign-material control'],
            ['Flaxseed Gum', 'Gum', 'Extraction, purity and functional specification'],
          ],
        },
      },
      {
        heading: 'Documentation before the quotation',
        body: [
          'For a B2B ingredient, the quotation is only meaningful when it is attached to a product identity. Before comparing offers, ask for the specification, the analytical basis, the available COA and the packaging proposal. If a supplier cannot state the process behind a product name, the price is not comparable.',
          'This review build keeps specification slots visibly pending until the owner supplies verified values. That is deliberate: an empty field is safer than a plausible number that nobody can defend in a supplier audit.',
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
    title: 'Flaxseed Ingredients by Processing Route',
    description:
      'Compare DINWEYS flaxseed ingredient forms by processing route: full-fat powder, press cake, expeller-pressed meal, defatted meal, oil, hulls and gum.',
    h1: 'Flaxseed ingredients, organised by process',
    eyebrow: 'Product range',
    intro:
      'The range is a set of process-defined ingredient forms, not a list of interchangeable names. Use the table to identify the form you need; use the individual page to see what must be confirmed before a quotation.',
    sections: [
      {
        heading: 'Seven forms, seven specifications',
        body: [
          'Each product has a different physical form and a different set of analytical questions. The same seed can become powder, cake, meal, oil, hulls or gum; the process route decides which one. A buyer should not accept a single “flaxseed” specification across all seven.',
        ],
        table: {
          head: ['Product', 'Process route', 'Typical buying focus'],
          rows: [
            ['Full-Fat Flaxseed Powder', 'Whole-seed grinding', 'Fat, moisture, particle size, oxidation'],
            ['Flaxseed Press Cake', 'Mechanical pressing', 'Cake form, residual oil, moisture'],
            ['Expeller-Pressed Flaxseed Meal', 'Mechanical pressing + grinding', 'Residual fat, protein, fibre, particle size'],
            ['Defatted Flaxseed Meal', 'Defined defatting route', 'Defatting method, residual fat, protein'],
            ['Flaxseed Oil', 'Extraction / pressing', 'Fatty acid profile, PV, AV, refining'],
            ['Flaxseed Hulls', 'Hull separation', 'Fibre, purity, foreign material'],
            ['Flaxseed Gum', 'Gum extraction', 'Purity, viscosity, microbiology'],
          ],
        },
      },
      {
        heading: 'What the product name must tell you',
        body: [
          'A product name should answer three questions: what part of the seed is used, what was removed, and what physical form is supplied. “Flaxseed meal” alone does not answer them. “Expeller-pressed” describes a mechanical route; “solvent-extracted” describes a different route and must not be used unless it is confirmed.',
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
        a: 'Start with the form the process can handle and the nutritional role the formula needs. A full-fat powder, an expeller-pressed meal and a defatted meal are different ingredients; the choice should be made with the formulation and quality teams, not from a product name alone.',
      },
      {
        q: 'Are all seven products always available?',
        a: 'No. Supply status must be confirmed product by product. The site marks product data as pending where the owner has not yet supplied a verified specification or supply status.',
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
    title: 'Flaxseed Ingredients for Pet Food Applications',
    description:
      'How flaxseed ingredients may be evaluated for dry pet food, wet food, treats and baked snacks, and which product-form questions to settle before a trial.',
    h1: 'Flaxseed ingredients in pet food: where they fit, and where they do not',
    eyebrow: 'Applications',
    intro:
      'Flaxseed can contribute oil, protein and fibre to a pet food formula, but the right ingredient form depends on the process and the role in the recipe. This page sets out the selection questions; it does not provide a universal inclusion rate.',
    sections: [
      {
        heading: 'Dry pet food',
        body: [
          'In extrusion and drying, the form affects how the ingredient mixes, how it disperses and how it behaves through the line. A full-fat powder brings the seed’s natural oil; an expeller-pressed or defatted meal changes the oil load and the analytical contribution. The buyer should compare the forms on the same moisture and fat basis.',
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
            ['Retain the seed’s natural oil', 'Full-fat powder', 'Fat, moisture, particle size, oxidation indicators'],
            ['Use a mechanically pressed solid', 'Expeller-pressed meal', 'Residual fat, protein, fibre, moisture'],
            ['Reduce residual oil', 'Defatted meal', 'Defatting method, residual fat, protein'],
            ['Add a liquid oil', 'Flaxseed oil', 'Fatty acid profile, PV, AV, refining'],
            ['Increase fibre or study gum function', 'Hulls / gum', 'Fibre, purity, viscosity, microbiology'],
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
      'The process routes behind full-fat powder, press cake, expeller-pressed meal and defatted meal, plus the quality questions a buyer should ask.',
    h1: 'How flaxseed ingredient forms are made — and what to verify',
    eyebrow: 'Manufacturing & quality',
    intro:
      'The process route is the product identity. This page explains the common routes and the quality questions they create. It does not claim that every route is operated at a DINWEYS facility; the verified capability statement is still pending.',
    sections: [
      {
        heading: 'Route 1 — whole-seed grinding',
        body: [
          'Cleaning and grinding whole flaxseed without prior oil extraction produces a full-fat powder. The natural oil remains in the matrix, which makes particle size, moisture and oxidation control central. The buyer should ask whether the seed is dehulled, whether any heat treatment is applied and how the powder is cooled and packed.',
        ],
      },
      {
        heading: 'Route 2 — mechanical pressing',
        body: [
          'Mechanical pressing separates part of the oil from the seed. The solid fraction is a press cake; further grinding produces an expeller-pressed meal. Residual oil, moisture and the pressing conditions determine the analytical result. “Expeller-pressed” should not be used for a solvent route.',
        ],
      },
      {
        heading: 'Route 3 — defatting',
        body: [
          'A defatted meal has had oil removed by a defined route. The method matters: mechanical pressing, solvent extraction and other routes are not interchangeable. The supplier should state the method before the product name is used in a quotation or on a label.',
        ],
      },
      {
        heading: 'Quality control that can be audited',
        body: [
          'A credible quality conversation covers raw-material receipt, in-process checks, finished-product testing, sampling, batch records and non-conforming material. The exact tests should follow the product, the process, the customer specification and the destination market — not one generic checklist copied across all seven products.',
        ],
        bullets: [
          'Raw material: identity, moisture, foreign material and supplier approval.',
          'Process: grinding, pressing, defatting and handling parameters that affect the product.',
          'Finished product: the agreed nutritional, physical, microbiological and contaminant tests.',
          'Records: lot link, sample retention, COA issue and deviation handling.',
        ],
      },
      {
        heading: 'What is still pending',
        body: [
          'This review build does not publish a factory address, production capacity, equipment list, certificate or laboratory scope. Those are evidence-based claims, and the owner has not yet supplied the underlying documents. The page therefore explains what to verify rather than asserting what exists.',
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
        a: 'No. The test set should follow the product form, the process, the customer’s specification and the destination market. A full-fat powder and a defatted meal do not carry the same risk profile.',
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
    title: 'About DINWEYS | Flaxseed Ingredients',
    description:
      'DINWEYS is a flaxseed ingredient brand focused on pet food manufacturing, built around product-form clarity, documentation and buyer support.',
    h1: 'A flaxseed ingredient brand built around one category',
    eyebrow: 'About DINWEYS',
    intro:
      'DINWEYS focuses on flaxseed ingredients for pet food manufacturing. The project is deliberately narrow: understand the processing forms, explain the buying questions and support an international ingredient enquiry without turning the site into a general agricultural catalogue.',
    sections: [
      {
        heading: 'Why flaxseed, and why pet food',
        body: [
          'Flaxseed is a high-oil seed with several commercial forms. That makes it a category where product identity matters: whole-seed grinding, mechanical pressing, defatting, oil extraction, hull separation and gum extraction produce different ingredients with different specifications.',
          'Pet food manufacturers need those distinctions in language their procurement, formulation and quality teams can use. The site is written for that conversation, not for consumer-facing pet health claims.',
        ],
      },
      {
        heading: 'What DINWEYS is set up to do',
        body: [
          'The commercial focus is the supply of flaxseed ingredients and the coordination of the product, quality and export questions around them. The site separates what is known from what is still being verified, because a B2B buyer needs to know which statement is a specification and which is a promise.',
        ],
        bullets: [
          'Explain the process route behind each product name.',
          'Support product-form selection for pet food applications.',
          'Coordinate specification, COA and packaging questions.',
          'Prepare export enquiries around the destination and the importer.',
        ],
      },
      {
        heading: 'What this site does not claim',
        body: [
          'It does not publish a factory address, a production capacity, a certificate, a customer list or an export market until the owner supplies evidence. It does not describe DINWEYS as a manufacturer of every product in the range. Where a product is made to order, partner-supplied or not yet confirmed, the page must say so.',
        ],
      },
      {
        heading: 'The review status',
        body: [
          'This is a review build. Company identity, contact details, product specifications, packaging, certifications and destination-market claims are still being verified. The public production version should not be published until those fields are resolved and the claims have been approved.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is DINWEYS a manufacturer or a trading company?',
        a: 'That relationship has not been confirmed in the source documents. The site therefore avoids claiming that every product is manufactured in a DINWEYS-owned plant. The legal and supply relationship must be stated accurately before publication.',
      },
      {
        q: 'Where is DINWEYS based?',
        a: 'The operating address and legal entity are pending confirmation. The site does not publish a placeholder address as if it were a verified location.',
      },
    ],
    cta: {
      heading: 'Need the company and supply details?',
      body: 'Ask for the current company profile, product identity and available documents. The answer should distinguish verified facts from items still under review.',
      label: 'Contact DINWEYS',
      href: '/en/contact/',
    },
  },

  resources: {
    title: 'Flaxseed Ingredient Knowledge Hub',
    description:
      'Practical notes on flaxseed powder, meal, press cake, specification reading, COA interpretation and supplier questions for pet food ingredient buyers.',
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
          'The first five notes cover full-fat powder versus meal, reading a flaxseed COA, key specifications, press cake versus expeller-pressed meal, and a China supplier checklist. They are frameworks for a buying conversation; product-specific values remain pending.',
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
          'Product form: full-fat powder, press cake, expeller-pressed meal, defatted meal, oil, hulls or gum.',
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
        heading: 'Contact status',
        body: [
          'The receiving inbox, phone number and business address are still being verified. This page therefore does not present a placeholder address or a fake form success message. The production version should publish a working channel and a privacy notice before it collects any personal data.',
        ],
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
      body: 'Use the checklist above. If the contact channel is not yet published, keep the product form, application and destination together so the enquiry can be routed when it opens.',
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
          'For a flaxseed ingredient, the quality question is product-specific. A full-fat powder, a pressed meal and a defatted meal have different oil, moisture and microbial risks. The control plan should follow the product and the process, not a generic checklist copied across the range.',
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
        heading: 'What this review build does not claim',
        body: [
          'No factory address, certificate number, laboratory scope, production capacity or “every batch tested” claim is published here. Those statements need original documents and a defined scope. The page explains how to read the evidence, not what DINWEYS has already been certified for.',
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
        a: 'The site does not use a form. Once the receiving email is published, send the product form, destination and the specific questionnaire or document list you need.',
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
      'A flaxseed powder, a press cake and an oil do not have the same packaging requirement. Oil content, moisture sensitivity, particle size and the buyer’s handling system decide the format. A fixed 20 kg or 25 kg bag is a quotation detail, not a product truth.',
    sections: [
      {
        heading: 'Start with the product, not the bag',
        body: [
          'A high-oil powder needs protection from oxygen, light and moisture; a press cake may need a different physical support; an oil needs a container and closure compatible with the grade. The packaging proposal should follow the product specification, not a catalogue default.',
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
      'How to request and compare flaxseed TDS, specifications and COAs: what each document answers, what to include in an email and what is still pending.',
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
          'The site does not use a form. When the receiving email is published, include the product form, the application, the destination and the document you need. A request that names the product identity and the decision is easier to answer than “send me your specification”.',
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
};
