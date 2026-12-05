import type { ArticleContent } from './types';
import { QUALITY_ARTICLES_EN } from './articles-quality-en';
import { SOURCING_ARTICLES_EN } from './articles-sourcing-en';
import { PROCESSING_ARTICLES_EN } from './articles-processing-en';
import { PETFOOD_ARTICLES_EN } from './articles-petfood-en';

const SOURCE_FLAXSEED = {
  label: 'SAMR/openstd — GB/T 15681-2022 Flaxseed',
  href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=92988A8B8B108232B0F8FD1D908B31E4',
};
const SOURCE_MEAL = {
  label: 'LS/T 3317-2019 — Flaxseed cake and meal',
  href: 'https://www.lswz.gov.cn/html/ywpd/bzzl/2024-01/26/275402/files/99f07d773fd7401daab891f0de437ead.pdf',
};
const SOURCE_NHC = {
  label: 'NHC — 2017 letter on edible flaxseed and GB 19300-2014',
  href: 'https://www.nhc.gov.cn/sps/c100088/201712/c3ed1ffd4b8f4ae5a72e450487e41f58.shtml',
};
const SOURCE_MOA = {
  label: 'MOA — Feed ingredient catalogue',
  href: 'https://www.moa.gov.cn/ztzl/sqxzjcgs/xzjcbz/202506/t20250630_6475262.htm',
};
const SOURCE_FDA = {
  label: 'FDA — Animal food and pet food',
  href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds',
};
const SOURCE_AAFCO = {
  label: 'AAFCO — Ingredient definitions',
  href: 'https://www.aafco.org/',
};
const SOURCE_FEDIAF = {
  label: 'FEDIAF — Nutritional guidelines',
  href: 'https://europeanpetfood.org/self-regulation/nutritional-guidelines/',
};
const SOURCE_OIL = {
  label: 'SAMR/openstd — GB/T 8235-2019 Flaxseed oil',
  href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=11AF26617BCDD0A38FD2C8C902F86A56',
};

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
    related: ['flaxseed-powder-guide', 'flaxseed-powder-mesh-selection', 'full-fat-flaxseed-specifications'],
    pillar: 'flaxseed-powder',
    order: 2,
    sources: [SOURCE_FLAXSEED, SOURCE_MEAL, SOURCE_AAFCO],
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
    pillar: 'flaxseed-quality',
    order: 2,
    sources: [SOURCE_FLAXSEED, SOURCE_MEAL, SOURCE_FDA],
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
    related: ['flaxseed-powder-guide', 'flaxseed-powder-mesh-selection', 'flaxseed-powder-vs-meal'],
    pillar: 'flaxseed-powder',
    order: 3,
    sources: [SOURCE_FLAXSEED, SOURCE_MEAL, SOURCE_FDA],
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
    related: [
      'flaxseed-cake-meal-oil-guide',
      'expeller-pressed-vs-defatted-flaxseed-meal',
      'flaxseed-oil-av-pv-ala',
    ],
    relatedProducts: ['flaxseed-cake', 'flaxseed-powder-40-mesh'],
    pillar: 'flaxseed-processing',
    order: 1,
    sources: [SOURCE_MEAL, SOURCE_NHC, SOURCE_MOA],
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
    related: [
      'china-flaxseed-sourcing-guide',
      'flaxseed-supplier-document-pack',
      'flaxseed-factory-audit-questions',
    ],
    pillar: 'flaxseed-sourcing',
    order: 1,
    sources: [SOURCE_MOA, SOURCE_FDA, SOURCE_AAFCO],
  },

  'flaxseed-powder-guide': {
    slug: 'flaxseed-powder-guide',
    title: 'Flaxseed Powder & Mesh: A Buyer’s Guide',
    description:
      'A buyer’s guide to flaxseed powder: product identity, mesh testing, process selection, specification fields, supplier questions and packaging decisions.',
    h1: 'Flaxseed Powder & Mesh: A Buyer’s Guide',
    eyebrow: 'Pillar guide',
    intro:
      'The useful question is not “which mesh is best?” but “which powder identity, measured by which method, will work in this process and package?” This guide sets the order for that decision.',
    sections: [
      {
        heading: 'Quick answer: four decisions',
        body: [
          'Treat flaxseed powder as a buying problem with four linked decisions. Settle them in this order, because each answer changes what the next question means.',
          'Write the answers as one buying brief and require every quotation to respond to it. A quote that says only “80 mesh flaxseed powder” leaves the starting fraction, the analytical basis and the protection after milling open.',
        ],
        bullets: [
          'Product identity: is the material milled whole seed with natural oil retained, partially defatted, or derived from press cake?',
          'Mesh and particle size: which nominal mesh is offered, and what sieve stack, aperture standard and residue basis define the delivered lot?',
          'Analytical basis: are values typical, ranged or guaranteed, and are they reported as-is, on a dry basis or by another stated method?',
          'Application and packaging: where will the powder be weighed, mixed, conveyed, hydrated or stored, and what barrier and handling system apply?',
        ],
      },
      {
        heading: 'What “powder” can mean',
        body: [
          'Powder is a physical form, not a process identity. A full-fat powder is normally whole flaxseed that has been cleaned and milled without prior oil extraction. A partially defatted powder has had some oil removed by a stated route. A cake-derived powder is milled from press cake, so its residual oil depends on the pressing step. A defatted powder has oil removed by a declared extraction method.',
          'The same “80 mesh” label can sit on any of these products. Mesh describes a screening claim; it does not tell you what entered the mill or what was removed. Ask for the starting fraction, the oil status and the process sequence before comparing fat, protein, colour or price.',
        ],
      },
      {
        heading: 'How mesh is set and tested',
        body: [
          'Mesh is a nominal sieve classification, not a complete particle-size measurement. A supplier should state the aperture standard and any conversion table used, the sieve stack and the order of screens, the sample size, the sieving motion and time, and how residue is reported. “Through 80 mesh” can mean almost everything passed one screen, while the delivered powder may still contain a wide range of coarse and fine particles.',
          'A sieve stack shows where material sits across several screens; screen residue describes what stays on a named screen. Neither replaces bulk density, moisture, flow or a trial in the buyer’s equipment. Do not convert 40, 80 or 120 mesh to one universal micron figure and assume equivalent behaviour: aperture definitions and test methods can differ, so the stated method is part of the specification.',
          'Request the report and a production-style sample together. If the report cannot be tied to the sample or the lot, it is useful background but not release evidence.',
        ],
      },
      {
        heading: 'Selection matrix: 40, 80 and 120 mesh',
        body: [
          'The following table is decision guidance, not a performance guarantee. Oil content, moisture, milling history, fines and storage conditions can change the result, so trial the actual production-style sample.',
        ],
        table: {
          head: ['Mesh', 'Typical starting point', 'Dust', 'Flow', 'Dispersion', 'Hydration', 'Clean-down', 'Oxidation exposure'],
          rows: [
            ['40', 'Coarser dry blends where heavy dusting is a known constraint', 'Usually less airborne than finer cuts; test transfer points', 'Often easier to convey; oil and moisture can still cause bridging', 'May need more mixing; visible particles can remain', 'Test wetting speed and lump formation', 'Coarse residue can collect in dead spots', 'Lower exposed area than finer cuts, but oil and temperature dominate'],
            ['80', 'General powder work where neither a coarse nor a fine extreme is required', 'Moderate; check bag opening, weighing and conveying', 'A practical middle point, not automatically the best', 'Check dispersion and lumps in the real recipe', 'Confirm behaviour in slurry, dough or coating', 'Fines and oil can make surfaces tacky', 'More surface than 40; packaging and holding remain decisive'],
            ['120', 'Fine blends, coatings or suspensions where smoother dispersion is useful', 'Highest tendency; control dust at every transfer', 'Can be cohesive or static; test feed rate and hang-up', 'Often easier to distribute, but poor wetting can create dust balls', 'Test clumping, mixing time and water addition', 'Finer deposits reach more surfaces and take longer to clean', 'Largest surface area; cooling, holding, packaging and sampling point matter'],
          ],
        },
      },
      {
        heading: 'Specification fields that make the number usable',
        body: [
          'A mesh number without a test method is not a release specification. Build the specification from identity first, then physical and analytical fields that match the application.',
        ],
        table: {
          head: ['Field', 'What to state', 'Why it matters'],
          rows: [
            ['Identity and route', 'Whole-seed, cake-derived, full-fat, partially defatted or defatted; dehulling if used', 'Prevents quotes for different products'],
            ['Fat and moisture', 'Value or range, method and as-is or dry basis', 'Changes stability, flow and nutritional comparison'],
            ['Protein and fibre', 'Value or range, method and basis', 'Prevents headline-only comparisons'],
            ['Particle size', 'Aperture standard, sieve stack, residue, distribution and test method', 'Makes mesh claims checkable'],
            ['Bulk density', 'Method and unit', 'Links powder form to conveying and packing'],
            ['Oxidation indicators', 'Indicators, methods and sampling point', 'Separates packing condition from later storage'],
            ['Contaminants', 'Scope, method and destination/use applicability', 'Avoids copying one market limit into another'],
            ['Document type', 'Typical value, range, guarantee or lot COA', 'Clarifies what is promised and what belongs to one lot'],
          ],
        },
      },
      {
        heading: 'Process route to ask about',
        body: [
          'A generic powder line may include cleaning, dehulling if used, milling, sieving, metal detection and packaging. That list is a question skeleton, not a claim that every plant follows the same equipment or sequence.',
        ],
        bullets: [
          'Cleaning and sorting: what removal points exist for stones, metal, glass, dust and foreign seed?',
          'Dehulling, if used: what fraction is removed, and how does the change affect fat and fibre?',
          'Milling: which equipment, temperature control, cooling and hold time apply before sieving?',
          'Sieving: which aperture, stack and oversize handling route are used, and how is screen integrity checked?',
          'Metal detection: where is the check, what reject mechanism is used, and how is the test recorded?',
          'Packaging: what barrier, headspace, lot code and closing method are proposed?',
        ],
      },
      {
        heading: 'Six supplier questions',
        body: [
          'Ask for written answers that can be attached to the sample and the quotation. A category-level answer is not enough to release a lot.',
        ],
        bullets: [
          'What is the exact product identity and process route: whole-seed, cake-derived, full-fat, partially defatted or defatted?',
          'If oil was removed, by what method, and what is the residual-fat target and basis?',
          'What is the sieve method, not only the mesh number: aperture standard, stack, sample size, motion, time and residue basis?',
          'Which specification fields are typical, ranges or guarantees, and which methods and analytical bases apply?',
          'Where is the oxidation sample taken, and what cooling, holding, packaging and headspace conditions precede it?',
          'Which COA belongs to the sample lot, and what is the scope of any document offered for the destination?',
        ],
      },
      {
        heading: 'What this page does not claim',
        body: [
          'This page does not declare a universal food grade, feed grade, certification or market approval. It does not set a shelf life, invent an oxidation or contaminant limit, or report a customer result. It also does not promise that one mesh will perform better in every mixer, drier, extruder or package.',
          'The sources are for checking scope and methods. Only the agreed specification, the relevant lot COA and the conditions of the customer’s trial can support a purchase decision for a particular material.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a finer mesh always better for flaxseed powder?',
        a: 'No. Finer particles may disperse more easily in some dry blends, but they can also increase dust, clean-down and oxidation exposure. Trial the production-style sample in the actual process before accepting the mesh.',
      },
      {
        q: 'Can I compare an 80 mesh powder from two suppliers?',
        a: 'Only when the product identity and sieve method align. Ask for the aperture standard, stack, residue and distribution, then confirm that each result belongs to the sample or lot being compared.',
      },
      {
        q: 'Does the mesh specification need bulk density?',
        a: 'It should when conveying, filling or pack settlement matters. Bulk density does not replace particle-size data, but it helps connect the powder classification to the way the line and package handle it.',
      },
    ],
    related: [
      'flaxseed-powder-mesh-selection',
      'flaxseed-powder-vs-meal',
      'full-fat-flaxseed-specifications',
      'flaxseed-powder-flow-dust-dispersion',
      'flaxseed-powder-oxidation-storage',
    ],
    relatedProducts: [
      'flaxseed-powder-40-mesh',
      'flaxseed-powder-80-mesh',
      'flaxseed-powder-120-mesh',
      'full-fat-flaxseed-powder',
    ],
    pillar: 'flaxseed-powder',
    order: 0,
    sources: [SOURCE_FLAXSEED, SOURCE_MEAL, SOURCE_NHC, SOURCE_MOA, SOURCE_FDA],
  },

  'flaxseed-powder-mesh-selection': {
    slug: 'flaxseed-powder-mesh-selection',
    title: '40 vs 80 vs 120 Mesh Flaxseed Powder',
    description:
      'Compare 40, 80 and 120 mesh flaxseed powder by use, dust, flow, trial question and packaging, then choose by method and application rather than mesh alone.',
    h1: '40 vs 80 vs 120 mesh flaxseed powder',
    eyebrow: 'Selection guide',
    intro:
      'A mesh number can narrow a shortlist, but it cannot choose the powder for you. The useful comparison combines product identity, test method, handling behaviour and a trial in the actual line.',
    sections: [
      {
        heading: 'What mesh means and what it does not mean',
        body: [
          'Mesh usually refers to a nominal screen number. It becomes useful only when the supplier states the aperture standard, sieve stack, sample preparation, sieving action and the residue basis used to classify the powder. A nominal 80 mesh claim does not prove that every particle is the same size, nor that the particle distribution matches another supplier’s 80 mesh.',
          'Mesh also says nothing about whether the product is full-fat, partially defatted or cake-derived. A fine powder made from press cake and a fine powder milled from whole seed can carry similar mesh labels while differing in oil, bulk density, flow and oxidation exposure. That is why “mesh first” is the wrong opening question.',
        ],
      },
      {
        heading: 'Comparison table',
        body: ['Use these rows to frame trials, not as performance guarantees.'],
        table: {
          head: ['Mesh', 'Typical use to test', 'Dust and flow consideration', 'Trial question', 'Packaging consideration'],
          rows: [
            ['40', 'Coarser dry blends or lines with limited dust control', 'Usually less airborne dust than finer cuts, but fines and static still need checking', 'Does the coarser granulation disperse enough in the target mix time?', 'Check settling, segregation and whether the package geometry encourages fines migration'],
            ['80', 'General dry blends where a middle particle size is being evaluated', 'Moderate dust; flow may still be affected by oil and moisture', 'Does it mix without lumps at the real addition rate?', 'Confirm headspace, reclosing and protection from moisture during use'],
            ['120', 'Fine blends, coatings or suspensions where smoother distribution matters', 'Higher dust potential and more surface for clean-down; static may affect handling', 'Can the line control dust and still disperse the powder without forming lumps?', 'Review barrier, static control and how much fine powder clings to the pack'],
          ],
        },
      },
      {
        heading: 'Selection sequence',
        body: [
          'Follow the sequence rather than starting with a preferred mesh. Whichever options survive the shortlist, request samples from the same production route and keep a reference portion sealed for comparison.',
          'If a supplier can provide only a hand-prepared sample, mark that limitation before the trial. The decision should be based on the material the line would actually receive, not on a laboratory ideal.',
        ],
        bullets: [
          'Application: name the finished product, addition rate, mixing stage and whether the system is dry, wet, coated or extruded.',
          'Process tolerance: list the dust control, conveying, mixing time, hydration and clean-down limits already present on the line.',
          'Test method: agree the aperture standard, sieve stack and residue report before comparing 40, 80 or 120 mesh claims.',
          'Sample trial: run a production-style sample through the actual feeder and mixer, then record segregation, dust and dispersion.',
          'Specification: write the chosen identity, mesh, distribution, bulk density, methods and acceptance basis into the controlled document.',
        ],
      },
      {
        heading: 'Do not choose by mesh alone',
        body: [
          'First separate full-fat powder from partially defatted and defatted powder, and whole-seed powder from cake-derived powder. The starting fraction changes fat retention, texture, oxidation exposure and price. A 120 mesh defatted powder should not be compared with a 120 mesh full-fat powder as though the screen number made them equivalent.',
          'Then compare the same test method. If one supplier reports residue on a single screen and another reports a complete distribution, the two mesh claims are not yet comparable. A hand-sieved sample is not the same evidence as a sample drawn from production.',
        ],
      },
      {
        heading: 'Questions to send a supplier',
        body: ['Put the questions in writing and keep the answers with the sample reference.'],
        table: {
          head: ['Question', 'Why ask', 'Useful answer'],
          rows: [
            ['What is the product identity and starting fraction?', 'Separates whole-seed, cake-derived and defatted forms', 'Named route, oil status and residual-fat basis'],
            ['What aperture standard and sieve stack define the mesh?', 'Makes numbers comparable', 'Method, screens, sample size and residue basis'],
            ['What are typical and guaranteed fat and moisture values?', 'Shows how the lot may behave', 'Units, methods and as-is or dry basis'],
            ['How is dust controlled during filling?', 'Links packing to the buyer’s opening step', 'Barrier, headspace and practical filling controls'],
            ['What packaging and holding time are proposed?', 'Connects mesh to oxidation exposure', 'Pack format and the agreed control basis'],
            ['Which lot will the pre-shipment sample represent?', 'Tests the actual supply, not a hand-prepared ideal', 'Lot-linked sample and COA reference'],
          ],
        },
      },
    ],
    faqs: [
      {
        q: 'Is 120 mesh always finer than 80 mesh?',
        a: 'The nominal screen number suggests a finer classification, but the result still depends on the aperture standard, sieve method and distribution. Ask for the method and residue data rather than relying on the number alone.',
      },
      {
        q: 'Which mesh is best for pet food?',
        a: 'There is no universal pet-food mesh. Dry blending, extrusion, coating and wet systems expose different dust, flow and dispersion constraints. Trial the production-style sample in the actual process.',
      },
      {
        q: 'Can I compare a cake-derived powder with a whole-seed powder at the same mesh?',
        a: 'Only after separating the product identities. Residual oil, bulk density and process history can differ even when the mesh claim is the same.',
      },
    ],
    related: ['flaxseed-powder-guide', 'flaxseed-powder-vs-meal', 'flaxseed-powder-flow-dust-dispersion'],
    relatedProducts: ['flaxseed-powder-40-mesh', 'flaxseed-powder-80-mesh', 'flaxseed-powder-120-mesh'],
    pillar: 'flaxseed-powder',
    order: 1,
    sources: [SOURCE_FLAXSEED, SOURCE_MEAL, SOURCE_NHC, SOURCE_AAFCO],
  },

  'flaxseed-powder-flow-dust-dispersion': {
    slug: 'flaxseed-powder-flow-dust-dispersion',
    title: 'Particle Size, Flow and Dust in Flaxseed Powder',
    description:
      'Understand why two 80 mesh flaxseed lots can flow and dust differently, which measurements to request, and how to design a practical dry-blend trial.',
    h1: 'Particle size, flow and dust in flaxseed powder',
    eyebrow: 'Process guide',
    intro:
      'Two powders can pass the same nominal mesh check and still behave differently at the feeder, mixer and bag-opening station. The gap sits in the distribution, bulk condition and test method.',
    sections: [
      {
        heading: 'Why two “80 mesh” lots can behave differently',
        body: [
          'A single through-screen result does not describe the whole powder. One 80 mesh lot may contain a narrow band of particles; another may contain many coarse particles just below the screen plus a large fine fraction. The fine fraction can increase dust, static and surface exposure, while the coarse fraction can change conveying and dispersion. Moisture, residual oil, bulk density, milling temperature and storage history add further differences.',
          'The sample matters too. A hand-sieved laboratory sample can be cleaner and more uniform than material taken from a production stream. Ask whether the result came from a lot sample, how it was reduced, and whether the screen was checked before and after use.',
          'The handling line also matters. A short drop into a mixer may produce little dust, while a bag-tipping station, pneumatic transfer or open hopper can release much more. Record the geometry, airflow and addition method with the powder result; otherwise the same lot can appear to behave differently at two sites.',
          'Record the sample mass and how it was reduced as well. A small grab sample can miss the coarsest particles or over-represent the fines that settle at the top of a bag. The comparison is only as good as the sampling record behind it.',
        ],
      },
      {
        heading: 'Measurements to ask for',
        body: [
          'Use one agreed record sheet so that suppliers and trial samples are compared on the same basis. The table describes measurements to request; it does not set acceptance limits.',
        ],
        table: {
          head: ['Measurement', 'What to record', 'Why it matters'],
          rows: [
            ['Sieve stack', 'Aperture standard, screen order, sample size and sieving action', 'Defines how the mesh claim was generated'],
            ['Screen residue', 'Mass retained on each named screen and the basis for reporting', 'Shows the coarse tail, not just the passing fraction'],
            ['Particle distribution', 'Complete distribution across the stack, including fines', 'Explains dust and dispersion differences'],
            ['Bulk density', 'Method, container, tapping or settling condition and unit', 'Links powder mass to feeder and pack behaviour'],
            ['Flow observation', 'Hopper, feeder or simple funnel condition and the result', 'Reveals bridging, rat-holing or erratic feed'],
            ['Dust observation', 'Transfer point, sample mass, air movement and visible result', 'Connects the laboratory sample to the buyer’s handling step'],
            ['Sample size and reduction', 'Mass taken, reduction method and whether the sample represents the lot', 'Prevents fines or coarse particles from being over- or under-represented'],
          ],
        },
      },
      {
        heading: 'Dry-blend trial design',
        body: [
          'Run a short, recorded trial before changing the specification. Keep the product identity and addition rate constant so that differences in dust, flow and dispersion can be attributed to the powder and process.',
        ],
        table: {
          head: ['Trial factor', 'How to run it', 'What to record'],
          rows: [
            ['Mixer', 'Use the production mixer or the closest available scale and geometry', 'Load level, speed, mixing time and any dead spots'],
            ['Addition rate', 'Test the planned rate and one lower and higher rate if practical', 'Feed stability, lumps and time to distribute'],
            ['Dust control', 'Observe bag opening, weighing and charging with normal controls in place', 'Visible dust, escape points and filter or extraction response'],
            ['Segregation', 'Sample top, middle and bottom after mixing and after a short hold', 'Variation in colour, particle size or fines'],
            ['Clean-down', 'Clean the trial equipment using the normal procedure', 'Time, surfaces affected and residue that remains'],
          ],
        },
      },
      {
        heading: 'What a lab sieve result can and cannot prove',
        body: [
          'A sieve result can show how a sample behaved on the named screens under the stated method. It can help compare lots and reveal a coarse or fine shift when the method is unchanged.',
          'It cannot prove how the powder will flow in a specific hopper, how much dust will escape at a bag-opening station, or how quickly it will hydrate in a recipe. Those are process and formulation questions. The reliable next step is a sample drawn from the intended lot, tested with the buyer’s equipment and recorded against the same method.',
          'Keep the raw observations, photographs and sample references with the report. A conclusion such as “flowed well” is not repeatable unless the hopper, feed setting, moisture condition and run time are also recorded. That record is what turns a trial into a purchasing decision.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does a finer mesh always dust more?',
        a: 'Not automatically. Fines, moisture, static, oil and handling energy all contribute. A finer classification often increases the risk, but the actual lot and transfer point should be observed.',
      },
      {
        q: 'Can bulk density replace a sieve test?',
        a: 'No. Bulk density describes packing and flow context; it does not define particle distribution. Ask for both when mesh behaviour matters.',
      },
      {
        q: 'How large should the trial sample be?',
        a: 'It should be large enough to run the real addition at the planned scale and to retain a reference portion. The supplier and buyer should agree the sample basis before the trial.',
      },
    ],
    related: ['flaxseed-powder-guide', 'flaxseed-powder-mesh-selection', 'flaxseed-powder-oxidation-storage'],
    relatedProducts: ['flaxseed-powder-40-mesh', 'flaxseed-powder-80-mesh'],
    pillar: 'flaxseed-powder',
    order: 4,
    sources: [SOURCE_FLAXSEED, SOURCE_MEAL, SOURCE_FDA, SOURCE_AAFCO],
  },

  'flaxseed-powder-oxidation-storage': {
    slug: 'flaxseed-powder-oxidation-storage',
    title: 'Flaxseed Powder Oxidation and Storage',
    description:
      'How oil-bearing and defatted flaxseed powders differ in oxidation exposure, which storage controls matter, and how to check receiving and release.',
    h1: 'Flaxseed powder oxidation and storage',
    eyebrow: 'Storage guide',
    intro:
      'Flaxseed powder is not automatically stable after milling. Oil content, particle size, oxygen exposure, moisture, temperature and package handling determine how quickly the material can change.',
    sections: [
      {
        heading: 'Oil-bearing powder, defatted powder and surface area',
        body: [
          'A full-fat or partially defatted powder contains oil dispersed through the particle structure. Milling creates fresh surface, and finer particles expose more area to oxygen. Heat from milling, time held before packing and headspace oxygen can all contribute to early oxidation. A defatted powder has less residual oil, but its fibre and protein fraction can still pick up moisture and odour; “defatted” is not a storage blank cheque.',
          'Compare products by identity first. A 120 mesh full-fat powder and a 120 mesh defatted powder have different oil loads and different relevant indicators. The mesh number cannot tell you which one you have or how it was protected after milling.',
          'The process point matters as much as the average oil level. Powder held warm in an open bin before packing can begin changing before the package is sealed. Ask how the line cools the powder, how long it waits, and whether the sample for oxidation testing is taken before or after that hold.',
          'Two lots with the same average fat content can still differ in the condition of the oil at packing. That is why the process description, holding record and sampling point belong with the result rather than in a separate sales document.',
        ],
      },
      {
        heading: 'Storage controls that belong in the agreement',
        body: [
          'The packaging proposal should be specific enough to test, not a generic claim that the bag is “moisture proof”. The table lists controls to define and verify; it does not prescribe a shelf life.',
        ],
        table: {
          head: ['Control', 'What to define', 'What to check', 'Why it matters'],
          rows: [
            ['Packaging barrier', 'Material structure, seals, pinholes and closure', 'Seal integrity and handling damage', 'Limits moisture and oxygen ingress'],
            ['Light', 'Package opacity or storage condition', 'Exposure from windows, lamps or open storage', 'Light can accelerate quality change in oil-bearing powder'],
            ['Temperature', 'Agreed storage band and excursion handling', 'Temperature records and stock rotation', 'Heat affects oxidation and condensation risk'],
            ['Headspace', 'Air or gas condition at closing', 'Fill level, closing method and package integrity', 'Oxygen in the package is available to the product'],
            ['Holding time', 'Receipt-to-use basis and maximum agreed hold', 'Lot age and time outside controlled storage', 'Long or uncontrolled holding increases exposure'],
            ['Opening and reclosing', 'In-use container, scoop practice and closing instruction', 'Humidity, spills and how long the pack stays open', 'The buyer’s use step can undo a good delivery pack'],
          ],
        },
      },
      {
        heading: 'Oxidation indicators and specification limits',
        body: [
          'Peroxide value (PV) is commonly used to follow early oxidation in oils and oil-bearing materials. Acid value (AV) can indicate hydrolytic change. Sensory odour and taste checks can detect changes that a single chemical result may miss. The meaning of a result depends on the method, sample preparation and sampling point.',
          'This article does not provide acceptance limits. Limits must come from the product specification, the purchase contract and the applicable destination requirements. A value at packing is not the same as a value after transport or after the buyer has opened and stored the pack. Agree which indicator, which method, which sample and which decision each result supports.',
          'A result should always identify the sampling point. A sample taken from the mill outlet answers a different question from one taken from a finished bag or from an opened pack after several days in the buyer’s store. Comparing those values without the sampling context can produce a false trend.',
        ],
      },
      {
        heading: 'Receiving and storage checklist',
        body: [
          'Record the lot and package condition before the material enters stock. Assign a named person to close findings before release. If a bag is damaged, do not simply move it to the back of the stack; isolate it, record the condition and decide whether the lot remains representative.',
        ],
        bullets: [
          'Match the product identity, lot code and quantity to the packing list and COA.',
          'Inspect bags for tears, oil stains, damp patches, pest activity and failed seals.',
          'Record the odour and appearance against a retained reference sample.',
          'Place stock under the agreed light, temperature and humidity conditions, off the floor and away from strong odours.',
          'Use a first-in, first-out basis and keep the opened pack closed between uses.',
          'Retain a sample and keep a record of any excursion, rework or delay before use.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does a lower mesh number mean the powder will keep longer?',
        a: 'Not on its own. Oil content, moisture, process history, packaging, temperature and holding time all affect change. Mesh is only one factor in the exposure picture.',
      },
      {
        q: 'Is peroxide value enough to judge storage condition?',
        a: 'PV is useful but incomplete. Ask for the method and sampling point, and consider acid value and sensory checks as part of an agreed programme.',
      },
      {
        q: 'Can the article give me a safe storage time?',
        a: 'No. Storage time and release limits must follow the product specification, contract, package and verified conditions. This page only explains the controls to agree and record.',
      },
    ],
    related: ['flaxseed-powder-guide', 'full-fat-flaxseed-specifications', 'flaxseed-powder-vs-meal'],
    relatedProducts: ['flaxseed-powder-120-mesh', 'full-fat-flaxseed-powder'],
    pillar: 'flaxseed-powder',
    order: 5,
    sources: [SOURCE_OIL, SOURCE_MEAL, SOURCE_NHC, SOURCE_FEDIAF],
  },
  ...PROCESSING_ARTICLES_EN,
  ...PETFOOD_ARTICLES_EN,
  ...QUALITY_ARTICLES_EN,
  ...SOURCING_ARTICLES_EN,
};
