import type { ArticleContent } from './types';

export const EN_ARTICLES: Record<string, ArticleContent> = {
  'flaxseed-powder-vs-meal': {
    slug: 'flaxseed-powder-vs-meal',
    title: 'Full-Fat Flaxseed Powder vs. Flaxseed Meal',
    description:
      'Full-fat flaxseed powder and flaxseed meal are not interchangeable. Compare the process, oil retention, physical form and specification basis.',
    h1: 'Full-fat flaxseed powder vs. flaxseed meal',
    eyebrow: 'Ingredient guide',
    intro:
      'The two names are often used as synonyms in supplier catalogues. In a purchase specification, they should not be: powder describes a physical form, while meal can describe several process routes with different oil levels.',
    sections: [
      {
        heading: 'The short answer',
        body: [
          'Full-fat flaxseed powder is normally whole flaxseed that has been cleaned and milled without prior oil extraction. “Flaxseed meal” is a broader trade term: it may mean a full-fat ground product, a mechanically pressed solid that has been milled, or a defatted product. The name alone does not tell you which one you are buying.',
          'Ask for the process route before comparing protein, fat or price. If the supplier cannot say whether oil was removed, the two quotes are not for the same ingredient.',
        ],
      },
      {
        heading: 'Where the difference shows up',
        body: ['The same seed can produce different analytical profiles and different handling requirements depending on the route.'],
        table: {
          head: ['Product', 'Typical process', 'Oil status', 'First question'],
          rows: [
            ['Full-fat flaxseed powder', 'Whole-seed grinding', 'Natural oil retained', 'Was the seed dehulled or heat-treated?'],
            ['Expeller-pressed meal', 'Mechanical pressing, then grinding', 'Part of the oil removed', 'What is the residual oil target?'],
            ['Defatted meal', 'Defined defatting route', 'Oil removed by a stated method', 'Which defatting method was used?'],
          ],
        },
      },
      {
        heading: 'What to put in the specification',
        body: [
          'For a full-fat powder, the useful specification should identify fat, moisture, protein, fibre, particle size and the oxidation indicators relevant to the product. For a pressed or defatted meal, residual oil and the process route move to the front.',
          'Every value needs a unit, a basis (as-is or dry matter), a method and a specification type (typical, range, guarantee or batch result). Without those fields, a number is not comparable across suppliers.',
        ],
      },
      {
        heading: 'A note on “meal” in pet food',
        body: [
          'A pet food formulator may use “meal” loosely when talking about a ground ingredient. That is a conversation, not a purchase specification. The written product identity should still say whether the material is full-fat, expeller-pressed or defatted, and whether it is a cake or a milled meal.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is full-fat flaxseed powder the same as ground flaxseed?',
        a: 'It can be, if the powder is made by grinding whole seed without prior oil removal. “Ground flaxseed” is a process description; confirm whether the product is 100% whole-seed ground material and whether any heat treatment or sieving was applied.',
      },
      {
        q: 'Which one has more protein?',
        a: 'Protein percentage can rise when oil is removed, but the number depends on the starting seed, the process and the analytical basis. Compare protein, fat, fibre and moisture together, not protein alone.',
      },
    ],
    related: ['read-flaxseed-coa', 'full-fat-flaxseed-specifications'],
  },

  'read-flaxseed-coa': {
    slug: 'read-flaxseed-coa',
    title: 'How to Read a Flaxseed Ingredient COA',
    description:
      'A practical reading order for a flaxseed ingredient COA: product identity, lot, method, basis, result and specification type, plus what a COA cannot prove.',
    h1: 'How to read a flaxseed ingredient COA',
    eyebrow: 'Quality guide',
    intro:
      'A COA is a record of results for a particular lot or sample. It is not a product specification, a certificate of approval or a guarantee that every future lot will match. The reading order matters.',
    sections: [
      {
        heading: 'Start with identity, not the number',
        body: [
          'First check the product name, the process route and the lot or sample identifier. A COA for “flaxseed meal” is not enough if the quotation is for full-fat powder. The document should point to the same product identity as the specification and the invoice.',
        ],
        bullets: [
          'Product name and form: powder, cake, meal, oil, hulls or gum.',
          'Lot or sample ID and the date of sampling or testing.',
          'The specification or limit the result is being compared with.',
        ],
      },
      {
        heading: 'Read the method and the basis',
        body: [
          'A result without a method is difficult to compare. Fat can be measured by different procedures; moisture and protein also depend on the method and the calculation basis. Check whether the result is reported as-is or on a dry-matter basis, and whether the specification uses the same basis.',
        ],
        table: {
          head: ['Field', 'Why it matters'],
          rows: [
            ['Result', 'The measured value for the lot or sample'],
            ['Unit', '%, mg/kg, g/100 g or another unit; not interchangeable'],
            ['Basis', 'As-is or dry matter'],
            ['Method', 'The analytical procedure used'],
            ['Specification type', 'Typical value, range, guarantee or batch result'],
            ['Laboratory', 'In-house or third-party; scope should be stated'],
          ],
        },
      },
      {
        heading: 'What a COA cannot prove',
        body: [
          'It cannot prove that every future lot will have the same result. It cannot prove that the product is suitable for a particular animal, formula or destination market. It also cannot replace a process description, a packaging specification or a regulatory review.',
          'Treat a COA as one layer of evidence. The product identity, the specification, the sampling plan and the batch record have to agree with it.',
        ],
      },
      {
        heading: 'Questions to send back',
        body: ['If the COA is incomplete, ask for the missing fields before moving to price.'],
        bullets: [
          'Which product identity and lot does this COA belong to?',
          'Is this a batch result or a typical-value sheet?',
          'What method and basis were used for each result?',
          'Which laboratory performed the test, and is it in-house or third-party?',
          'Which specification limit is the result being compared with?',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a COA the same as a TDS?',
        a: 'No. A TDS describes the product and its typical or specified characteristics. A COA records results for a particular lot or sample. A TDS can be stable across lots; a COA should be lot-specific.',
      },
      {
        q: 'Can I use a COA as a guarantee?',
        a: 'Only if the contract or specification explicitly says so. A batch result is evidence for that batch, not a promise that every future batch will be identical.',
      },
    ],
    related: ['flaxseed-powder-vs-meal', 'full-fat-flaxseed-specifications'],
  },

  'full-fat-flaxseed-specifications': {
    slug: 'full-fat-flaxseed-specifications',
    title: 'Key Specifications for Full-Fat Flaxseed Powder',
    description:
      'Which specifications matter for full-fat flaxseed powder: fat, moisture, protein, fibre, particle size and oxidation, with the basis and method to confirm.',
    h1: 'Key specifications for full-fat flaxseed powder',
    eyebrow: 'Specification guide',
    intro:
      'A full-fat powder is not defined by protein alone. Because the natural oil remains in the product, fat, moisture, particle size and oxidation control belong in the same specification conversation.',
    sections: [
      {
        heading: 'The core analytical set',
        body: [
          'A buyer should be able to see the values, units, basis and method for the parameters that matter to the application. The exact limits are product- and customer-specific; this page does not invent a universal specification.',
        ],
        table: {
          head: ['Parameter', 'Why it matters', 'What to confirm'],
          rows: [
            ['Crude fat', 'The main difference from a pressed or defatted meal', 'Method and as-is/dry basis'],
            ['Moisture', 'Storage stability and microbial risk', 'Method and limit'],
            ['Crude protein', 'Nutritional contribution', 'Method and basis'],
            ['Crude fibre', 'Formulation and handling', 'Method and basis'],
            ['Particle size', 'Mixing, dispersion and mouthfeel', 'Sieve or test method'],
            ['PV / AV', 'Oxidation state of the oil fraction', 'Method and sampling point'],
          ],
        },
      },
      {
        heading: 'Typical value, range or guarantee?',
        body: [
          'A typical value describes what the producer usually sees; it is not a minimum or maximum. A range defines an accepted band. A guarantee is a contractual commitment. A batch result belongs to one lot. These are different documents and should not be mixed in a quotation.',
        ],
      },
      {
        heading: 'Oxidation is a process question',
        body: [
          'A high-oil powder is exposed to oxygen after grinding. The supplier should describe cooling, holding time, packaging and the sampling point for oxidation indicators. A peroxide value from a stored sample is not the same as a value measured at packing.',
        ],
        bullets: [
          'When was the sample taken?',
          'How was the powder cooled and stored before packing?',
          'What packaging and headspace conditions are proposed?',
          'Which oxidation indicators are relevant to this product?',
        ],
      },
      {
        heading: 'What this page does not provide',
        body: [
          'It does not provide a universal fat, moisture or particle-size limit, and it does not claim that a specification from one supplier applies to another. Those values must come from the actual product specification and the customer’s formulation requirements.',
        ],
      },
    ],
    faqs: [
      {
        q: 'What is a typical fat content for full-fat flaxseed powder?',
        a: 'This site does not publish a universal figure. The fat content depends on the seed, the grinding route and the analytical method. Ask for the actual specification and the basis used for the result.',
      },
      {
        q: 'Does a finer powder always mix better?',
        a: 'Not necessarily. Finer particles can improve dispersion but may also increase dusting, oxidation exposure or handling difficulty. The right particle size depends on the process and the finished product.',
      },
    ],
    related: ['flaxseed-powder-vs-meal', 'read-flaxseed-coa'],
  },

  'press-cake-vs-meal': {
    slug: 'press-cake-vs-meal',
    title: 'Flaxseed Press Cake vs. Expeller-Pressed Meal',
    description:
      'Press cake and expeller-pressed meal come from the same pressing step but are different products. Compare form, handling, residual oil and specification.',
    h1: 'Flaxseed press cake vs. expeller-pressed meal',
    eyebrow: 'Ingredient guide',
    intro:
      'Both products start with mechanical pressing. The difference is what happens to the solid afterwards: a cake can be sold as a cake, or milled into a meal. That difference affects packaging, sampling, handling and the specification.',
    sections: [
      {
        heading: 'One process, two physical forms',
        body: [
          'Press cake is the solid fraction left after oil is pressed from the seed. If that solid is subsequently broken or milled, the result is an expeller-pressed meal. The input may be the same; the delivered product is not.',
        ],
        table: {
          head: ['Question', 'Press cake', 'Expeller-pressed meal'],
          rows: [
            ['Physical form', 'Cake or press solid', 'Ground or milled solid'],
            ['Handling', 'May need breaking or milling', 'Designed for mixing or further processing'],
            ['Sampling', 'Cake heterogeneity matters', 'Particle distribution matters'],
            ['Specification focus', 'Residual oil, moisture, cake size', 'Residual oil, moisture, particle size, protein'],
          ],
        },
      },
      {
        heading: 'Why the distinction affects the quote',
        body: [
          'A cake that must be milled by the buyer carries a different handling cost from a meal that is ready to use. The packaging may also differ. If the quotation does not state which form is being supplied, the unit price cannot be compared with a milled product.',
        ],
      },
      {
        heading: 'What to confirm',
        body: ['Ask for the process sequence and the final physical form in writing.'],
        bullets: [
          'Is the product sold as cake or after milling?',
          'What is the residual-oil target and the analytical basis?',
          'What is the particle size or cake-size range?',
          'How is the product sampled and packed?',
          'Which downstream handling does the buyer need to provide?',
        ],
      },
      {
        heading: 'Where each form may fit',
        body: [
          'A buyer with a mill and a formulation step may prefer cake; a buyer without that step may prefer a meal. Neither is universally better. The decision depends on the plant, the recipe and the documentation available.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is press cake the same as expeller-pressed meal?',
        a: 'No. Press cake is the solid cake after pressing. Expeller-pressed meal is the milled or ground form of that solid. The process family is related, but the physical product and handling requirements are different.',
      },
      {
        q: 'Which one has more oil?',
        a: 'Both are pressed solids, so the residual oil depends on the pressing conditions rather than the name alone. Ask for the actual residual-oil result and the method used.',
      },
    ],
    related: ['flaxseed-powder-vs-meal', 'read-flaxseed-coa'],
  },

  'china-flaxseed-supplier-checklist': {
    slug: 'china-flaxseed-supplier-checklist',
    title: 'Questions to Ask a Flaxseed Supplier in China',
    description:
      'A checklist for evaluating a flaxseed ingredient supplier: product identity, process, specification, documents, packaging, destination and sample terms.',
    h1: 'Questions to ask a flaxseed supplier in China',
    eyebrow: 'Sourcing guide',
    intro:
      'A supplier call should produce evidence, not reassurance. These questions are designed to separate a product-specific answer from a category-level sales reply.',
    sections: [
      {
        heading: 'Product identity',
        body: [
          'Ask the supplier to name the product by process and form, not only by the trade name. “Flaxseed meal” can mean several products; the answer should identify whether the material is full-fat, expeller-pressed or defatted, and whether it is a cake or a milled meal.',
        ],
      },
      {
        heading: 'Ten questions worth asking',
        body: ['Use the answers to decide whether a sample and a specification are worth pursuing.'],
        bullets: [
          'What exactly was removed from the seed, and by which process?',
          'Is the product made from whole seed, press cake or a defatted solid?',
          'What are the specification values, units, basis and methods?',
          'Which TDS and COA can you send before we discuss price?',
          'Is the COA a batch result or a typical-value sheet?',
          'What packaging formats are actually available?',
          'What is the supply status: regular, made to order, partner-supplied or unconfirmed?',
          'Which destination markets have you shipped this product to, and with which documents?',
          'Who checks the destination requirements, and what is still open?',
          'What are the sample terms and the lead time for a trial quantity?',
        ],
      },
      {
        heading: 'Documents to request',
        body: [
          'The document set should follow the product and the destination. A TDS, a specification, a sample COA and a packaging proposal are a useful starting point. Certificates and destination-specific documents should be requested only when their scope and applicability are clear.',
        ],
        table: {
          head: ['Document', 'What it should tell you', 'What it does not prove'],
          rows: [
            ['TDS', 'Product identity and typical specification', 'That a future lot will match'],
            ['COA', 'Results for a specific lot or sample', 'That the product is approved in your market'],
            ['Specification', 'The agreed limits or range', 'That the process route is correct'],
            ['Certificate of Origin', 'Origin declaration', 'Food-safety or market approval'],
            ['Packaging proposal', 'Format and materials', 'Shelf life without stability evidence'],
          ],
        },
      },
      {
        heading: 'What to do with the answers',
        body: [
          'Put the answers into a comparison table and mark every unverified claim. A supplier that can separate “confirmed”, “typical” and “still being checked” is easier to audit than one that answers every question with a confident sentence.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Should I choose the lowest price?',
        a: 'Only after the product identity, specification, packaging and delivery basis are aligned. A lower price for a different product is not a lower-cost offer.',
      },
      {
        q: 'Do I need to visit the factory?',
        a: 'A visit can be useful, but it does not replace documents. Ask for the process description, batch records, sampling plan and the scope of any certificate before or alongside a visit.',
      },
    ],
    related: ['read-flaxseed-coa', 'press-cake-vs-meal'],
  },
};
