import type { ArticleContent } from './types';

const SOURCE_FLAXSEED = {
  label: 'SAMR/openstd — GB/T 15681-2022 Flaxseed',
  href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=92988A8B8B108232B0F8FD1D908B31E4',
};
const SOURCE_EDIBLE = {
  label: 'NHC — 2017 letter on edible flaxseed and GB 19300-2014',
  href: 'https://www.nhc.gov.cn/sps/c100088/201712/c3ed1ffd4b8f4ae5a72e450487e41f58.shtml',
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
const SOURCE_GB13078 = {
  label: 'SAMR/openstd — GB 13078-2017 Feed hygiene (verify current version)',
  href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=9E5467EA1922E8342AF5F180319F34A0',
};
const SOURCE_GUM = {
  label: 'NHC — GB 1886.175-2016 Food additive: flaxseed gum',
  href: 'https://www.nhc.gov.cn/sps/c100088/201609/3e5986f39db14d43b476973dd28cbe72.shtml',
};
const SOURCE_HACCP = {
  label: 'SAMR/openstd — GB/T 27341-2009 HACCP',
  href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=FAC276BE3CC48070156D8BA81E554D5D',
};
const SOURCE_MEAL = {
  label: 'LS/T 3317-2019 — Flaxseed cake and meal',
  href: 'https://www.lswz.gov.cn/html/ywpd/bzzl/2024-01/26/275402/files/99f07d773fd7401daab891f0de437ead.pdf',
};
const SOURCE_AAFCO = {
  label: 'AAFCO — Ingredient definitions',
  href: 'https://www.aafco.org/',
};
const SOURCE_FEDIAF = {
  label: 'FEDIAF — Nutritional guidelines',
  href: 'https://europeanpetfood.org/self-regulation/nutritional-guidelines/',
};
const SOURCE_FDA = {
  label: 'FDA — Animal food and pet food',
  href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds',
};

export const QUALITY_ARTICLES_EN: Record<string, ArticleContent> = {
  'flaxseed-quality-safety-guide': {
    slug: 'flaxseed-quality-safety-guide',
    title: 'Flaxseed Quality, Safety and COA',
    description:
      'Separate product identity, specification, lot COA, certificate and destination approval; check flaxseed contaminants, sampling and food or feed paths.',
    h1: 'Flaxseed quality, safety and COA',
    eyebrow: 'Pillar guide',
    intro:
      'A buyer can receive a specification, a COA and a certificate and still not know whether a flaxseed ingredient is suitable. Those documents answer different questions. This guide separates them, then shows how contaminants, sampling and the intended food or feed route fit together.',
    sections: [
      {
        heading: 'Quick answer: five separate questions',
        body: [
          'Treat product identity, specification, lot result, certificate and destination approval as five issues. A supplier may answer one well and still leave the others unresolved.',
          'Product identity names the material and process route: whole seed, full-fat powder, pressed cake, meal, oil, hulls or gum. The specification states what buyer and seller agreed the product should be. A lot result describes what one named sample showed. A certificate is an attestation with a defined scope, not a synonym for safety. Destination approval concerns import, sale or use, and no Chinese standard grants that automatically in another market.',
          'Keep those five questions separate in the purchase file. Combining them into a folder marked “quality” makes a weak link harder to see.',
        ],
        bullets: [
          'Identity: what exactly is this material, and how was it made?',
          'Specification: which values, methods and limits were agreed?',
          'Lot result: which sample was tested, and what did it show?',
          'Certificate: who attests to what, for which scope and period?',
          'Destination: may this identity be imported, sold or used there?',
        ],
      },
      {
        heading: 'The three evidence layers',
        body: [
          'A published limit, a company specification and a lot COA operate at different levels. Confusing them is one of the most common purchasing errors because each document can look authoritative in isolation.',
        ],
        table: {
          head: ['Evidence layer', 'What it can establish', 'What it does not establish'],
          rows: [
            ['Published standard or limit', 'A rule, definition, method or limit for a defined product category, scope and version', 'That a particular product, lot or destination is covered, or that a sample met it'],
            ['Company specification', 'The identity, values, methods, units, basis and limits agreed between buyer and seller', 'That a delivered lot actually conformed'],
            ['Lot COA', 'Reported results for an identified lot or sample under the stated methods', 'Uniformity of the whole lot, future performance, or market approval'],
          ],
        },
      },
      {
        heading: 'What a COA must carry',
        body: [
          'A COA should be readable as a release record, not just a list of familiar headings. Each result needs enough context to show what was tested, how it was calculated and what decision it supported.',
        ],
        table: {
          head: ['COA field', 'What to check', 'Why it matters'],
          rows: [
            ['Product identity', 'Name, form, process route and grade', 'Prevents a result for one material being used for another'],
            ['Lot or sample ID', 'A unique identifier linked to the shipment or sample', 'Connects the result to the material in question'],
            ['Sampling date', 'When and where the sample was taken', 'Separates a process sample from a delivery sample'],
            ['Method', 'The named analytical procedure and its scope', 'Different methods can produce different results'],
            ['Unit and basis', 'Unit, as-is or dry-matter basis, and calculation basis', 'Makes values comparable with the specification'],
            ['Result', 'The measured value or a stated qualifier', 'Shows what was observed for that sample'],
            ['Limit type', 'Regulatory limit, customer limit, internal action level or typical value', 'Shows what the result was compared with'],
            ['Release decision', 'Accepted, rejected or held for review, with responsible function', 'Turns results into a recorded decision'],
          ],
        },
      },
      {
        heading: 'Contaminants and tests',
        body: [
          'Contaminant testing is a risk-based menu, not one universal panel. Mycotoxins may include aflatoxins, ochratoxin A, deoxynivalenol or zearalenone depending on the risk review and destination. Heavy metals usually begin with lead, cadmium, arsenic and mercury, while pesticide work may use a multi-residue screen plus targeted compounds. Microbiology and foreign matter become more important where the product is ready to eat or where process controls depend on them.',
          'The method and scope matter as much as the analyte name. An aflatoxin result may cover one compound or a group. A pesticide screen has a defined list and reporting range. A microbiology test answers only for the organisms and sample preparation named. Do not turn “not detected” into “absent”, and do not turn one result into a universal limit for every market, species or product form.',
          'Build the test list from the product identity, intended route, destination requirements, historical risk and customer specification. Record why each test is present. An unexplained panel is difficult to defend and easy to over-interpret.',
          'The COA is a summary, not the laboratory file. Keep the underlying report with sample preparation, reporting limit and any deviation. If the COA omits those details, ask for the report instead of assuming that its method and basis match the specification. That check is often more useful than a second decimal place.',
        ],
      },
      {
        heading: 'Sampling and retained samples',
        body: [
          'A result describes a sample before it describes a lot. The sampling plan therefore belongs with the specification, not in a later argument. Define the lot boundary, sampling points, sample size, reduction method, packaging, labelling, storage and retention before shipment.',
          'Retain a sealed portion under agreed conditions and keep a separate referee portion where the commercial risk justifies it. Record who took the sample, when, where and with what tools. Sample mass should be enough for the laboratory, a re-test and the referee check; there is no universal weight that fits every product and method. A chain of custody is only credible if each transfer is recorded.',
        ],
      },
      {
        heading: 'Food, feed and additive paths',
        body: [
          'The same flaxseed can enter different regulatory routes. Food use of whole seed or powder, a feed or pet-food ingredient, and flaxseed gum as a food additive are separate identities with separate evidence demands. A feed declaration does not become a food specification merely because the same seed can be eaten.',
        ],
        table: {
          head: ['Path', 'Identity and context', 'Main references to verify', 'What changes'],
          rows: [
            ['Food: whole seed or powder', 'Edible flaxseed or a milled food ingredient', 'GB 19300-2014; current GB 2761, GB 2762 and GB 2763; destination food rules', 'Intended-use evidence, food production controls and licence scope, contaminant scope, labelling and customer specification'],
            ['Feed or pet-food ingredient', 'Seed, powder, cake or meal used in animal food', 'GB 13078-2017; MOA feed catalogue; AAFCO, FDA or FEDIAF context for the destination', 'Feed hygiene, species and label declarations, licence scope where applicable, feed specifications and customer documents'],
            ['Flaxseed gum additive', 'An extracted and purified food additive', 'GB 1886.175-2016; current GB 2760 for use scope; destination additive rules', 'Additive identity, permitted food category, use conditions, purity and licence scope'],
          ],
        },
      },
      {
        heading: 'How to challenge a result',
        body: [
          'A challenge should begin with the record, not with a demand to re-test until a preferred number appears. Check the product identity, lot or sample ID, sampling point, method, unit, basis and calculation first. Confirm that the result was compared with the correct limit type and that the laboratory report belongs to this lot.',
          'If the record is consistent but the value is disputed, compare the retained sample with the submitted portion. Ask whether both were stored and prepared under the agreed conditions. Then use the referee procedure: same or agreed alternative method, agreed laboratory, written decision rule and a clear timeline. Record the outcome, including any amendment, retest or release decision. The sampling chapter explains how to set that mechanism before shipment.',
        ],
      },
      {
        heading: 'What this page does not claim',
        body: [
          'This page does not certify, approve or grade any product. It does not provide a universal contaminant limit, a shelf life, an import guarantee, a customer result or a medical claim. It also does not say that a Chinese standard is automatically accepted elsewhere.',
          'Standards and destination rules change. Verify the current version and the exact scope for the intended use. Product-specific claims still require the controlled specification, the genuine lot COA, the sampling record, the retained sample and the destination review.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a COA the same as a certificate?',
        a: 'No. A COA records results for a named lot or sample. A certificate has its own scope, issuer and validity period. Neither one replaces a product specification or destination approval.',
      },
      {
        q: 'Does citing a standard prove that a lot complies?',
        a: 'No. A standard defines a scope and rule. Compliance needs the relevant product identity, methods, limits, lot result and sampling basis, and may still depend on the destination.',
      },
    ],
    related: [
      'flaxseed-contaminants-testing',
      'read-flaxseed-coa',
      'flaxseed-sampling-retained-samples',
      'flaxseed-food-feed-grade-paths',
    ],
    relatedProducts: ['flaxseed-powder-80-mesh', 'flaxseed-cake', 'flaxseed-gum'],
    pillar: 'flaxseed-quality',
    order: 0,
    sources: [SOURCE_FLAXSEED, SOURCE_EDIBLE, SOURCE_GB2761, SOURCE_GB2762, SOURCE_GB2763, SOURCE_FEED, SOURCE_GUM, SOURCE_AAFCO, SOURCE_FDA],
  },

  'flaxseed-contaminants-testing': {
    slug: 'flaxseed-contaminants-testing',
    title: 'Flaxseed Contaminants: What to Test',
    description:
      'Build a flaxseed contaminant plan by route, destination and method: mycotoxins, heavy metals, pesticide residues, foreign matter and microbiology.',
    h1: 'Flaxseed contaminants: what to test',
    eyebrow: 'Quality guide',
    intro:
      'A contaminant test is not a universal pass stamp. The useful question is which tests are relevant to this product identity, intended route, destination and sampling point, and what each result can actually prove.',
    sections: [
      {
        heading: 'Begin with the route and the question',
        body: [
          'Write down the product form, intended use, destination, applicable specification and release decision before choosing a laboratory panel. Whole seed, milled powder, cake, meal and gum do not share one risk profile. Food, feed and additive routes do not share one rulebook.',
          'A broad screen can be useful for supplier comparison, but it does not replace a requirement-led test plan. Ask why each analyte is present, which method and reporting range apply, and which sample the result represents.',
        ],
      },
      {
        heading: 'Contaminant groups and what a result can tell you',
        body: ['The table separates common contaminant groups. The example tests are a planning prompt, not a mandatory panel and not a numeric limit.'],
        table: {
          head: ['Contaminant group', 'Why it matters', 'Example test scope', 'What the result cannot prove'],
          rows: [
            ['Mycotoxins', 'Mould growth around harvest or storage can produce compounds such as aflatoxins, ochratoxin A, deoxynivalenol or zearalenone; relevance depends on risk and destination', 'Named toxins or groups, with method and reporting range', 'That every mycotoxin is absent, that the whole lot matches, or that the product meets every market'],
            ['Heavy metals', 'Soil, environment, equipment or process can introduce lead, cadmium, arsenic or mercury', 'Named elements, digestion method and, where relevant, a specified species', 'That the sample covers the lot, or that an unspecified arsenic result answers a species-specific question'],
            ['Pesticide residues', 'Crop protection and storage practice may leave residues; a screen has a defined list and reporting range', 'Multi-residue screen plus targeted compounds based on risk and destination', 'A non-detect result does not mean zero residue, nor does it cover compounds outside the method scope'],
            ['Foreign matter and microbiology', 'Stones, metal, glass, insects, dust, moulds and bacteria can indicate process or storage problems', 'Visual or physical checks and named microbiological tests where applicable', 'That the whole lot is uniform, that pathogens are absent, or that process hygiene is controlled'],
          ],
        },
      },
      {
        heading: 'The route changes the rulebook',
        body: ['Use the current official version for the exact product category and intended use. This table does not provide a numeric limit.'],
        table: {
          head: ['Route', 'Destination question', 'What to check', 'Why it changes'],
          rows: [
            ['Food', 'Is the form a permitted edible product, and which food category applies?', 'Current GB 19300, GB 2761, GB 2762 and GB 2763 for China; the destination food rules where relevant', 'Food use brings its own contaminant scope, labelling and intended-use evidence'],
            ['Feed or pet food', 'Which species, feed type and destination?', 'Current GB 13078 and the MOA feed catalogue; AAFCO or FEDIAF context where relevant', 'Feed hygiene and declarations are not food standards'],
            ['Flaxseed gum additive', 'Is the material the defined additive, and is the use permitted?', 'Current GB 1886.175 and GB 2760 for China; destination additive rules where relevant', 'The additive identity and permitted use are different from a generic seed or powder'],
            ['Export enquiry', 'Which importer, category and market approval apply?', 'Official destination sources and importer requirements', 'A Chinese standard or lab report is not automatic acceptance elsewhere'],
          ],
        },
      },
      {
        heading: 'Sampling and method: one result, one scope',
        body: [
          'A laboratory report applies to the submitted sample. It does not automatically describe the bin, bag, silo or shipment. Record the sampling point, lot boundary, sample mass, reduction step, container, transport condition and chain of custody. If the sample was ground, divided or composited, record that too.',
          'Method scope is part of the result. Ask for the method identifier, reporting limit, accreditation or laboratory scope where relevant, unit and basis. Different extraction or detection methods can produce different values. A certificate from a laboratory does not prove that the sample represented the lot.',
          'Do not copy a limit from one destination, species or product category into another. Build the acceptance criterion into the specification and link it to the method and sampling plan. If the commercial decision is critical, agree a referee sample before release.',
        ],
      },
      {
        heading: 'What belongs in the test specification',
        body: [
          'For each test, write the analyte or group, method, reporting range, unit, basis, sampling point, limit source and decision rule. State whether the limit is regulatory, customer-specific, internal or informational. Review the list when the product form, process, supplier or destination changes.',
          'The result should also say what happens when a value is near a limit or a method reports a qualifier. That is a release procedure, not a number invented by the buyer or seller.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can one multi-residue screen cover every pesticide?',
        a: 'No. A screen covers the compounds and reporting range in its validated scope. Ask for the list and add targeted tests when the risk or destination requires them.',
      },
      {
        q: 'Does a passing mycotoxin result clear the whole shipment?',
        a: 'It applies to the tested sample under the stated method and sampling plan. It does not prove that every position in the lot is identical.',
      },
      {
        q: 'Can feed testing be used for a food claim?',
        a: 'No. Feed and food routes may use different standards, limits, intended uses and documents. A feed result does not establish that the material is suitable for food.',
      },
    ],
    related: ['flaxseed-quality-safety-guide', 'read-flaxseed-coa', 'flaxseed-sampling-retained-samples', 'flaxseed-food-feed-grade-paths'],
    relatedProducts: ['flaxseed-powder-80-mesh', 'flaxseed-cake'],
    pillar: 'flaxseed-quality',
    order: 1,
    sources: [SOURCE_GB2761, SOURCE_GB2762, SOURCE_GB2763, SOURCE_EDIBLE, SOURCE_GB13078, SOURCE_FEED, SOURCE_AAFCO],
  },

  'flaxseed-sampling-retained-samples': {
    slug: 'flaxseed-sampling-retained-samples',
    title: 'Flaxseed Sampling and Retained Samples',
    description:
      'Agree a defensible flaxseed sampling plan: lot definition, sample points, reduction, labelling, storage, retention and a referee sample for disputes.',
    h1: 'Flaxseed sampling and retained samples',
    eyebrow: 'Quality guide',
    intro:
      'The laboratory result begins with the sample. If the lot boundary, sampling point or retained portion is unclear, a precise-looking number cannot tell the buyer which material it describes.',
    sections: [
      {
        heading: 'A sample is evidence only inside a plan',
        body: [
          'Sampling is a chain of decisions: what counts as one lot, where material is taken, how it is reduced, how it is packed and who holds it. Agree those decisions in writing before shipment. The plan should name the custodian and storage location for each sealed portion. That detail prevents a sample from being held by the wrong department. This page gives a planning framework, not a fixed sample mass or a universal frequency.',
        ],
        table: {
          head: ['Plan element', 'What to agree', 'Why it matters'],
          rows: [
            ['Lot definition', 'Batch code, production window and storage or transport boundary', 'Prevents material from different periods being mixed as one result'],
            ['Sample size', 'Enough for the laboratory, a retest, the retained sample and the referee portion', 'The amount follows the method and lot; there is no universal mass'],
            ['Sampling points', 'Top, middle, bottom, bag positions or a defined stream sample', 'A single accessible bag may not represent the lot'],
            ['Reduction', 'Riffle splitter, quartering or another defined method with clean tools', 'Poor reduction can bias the test portion'],
            ['Packaging', 'Clean, inert, leakproof containers suited to the test', 'Protects the sample from moisture, light and contamination'],
            ['Labelling', 'Product, lot, sampling point, date, time, sampler and unique ID', 'Makes the sample traceable through testing'],
            ['Storage', 'Agreed temperature, light, humidity and transport conditions', 'Prevents avoidable change before analysis'],
            ['Retention period', 'A period tied to release, shipment and the commercial risk', 'Creates a record for a later question without claiming shelf life'],
            ['Referee sample', 'A sealed portion held by an agreed custodian', 'Allows an independent check if results are disputed'],
          ],
        },
      },
      {
        heading: 'What makes a sample defensible',
        body: ['A defensible sample is traceable, representative within the agreed plan and protected from avoidable change. Use this checklist before the material leaves the sampling point.'],
        bullets: [
          'A written plan names the lot, sampling points, tools, sample mass and reduction method.',
          'Each sample has a unique ID linked to the product identity, lot and sampling record.',
          'Sampling tools and containers are clean, dry and suitable for the tests.',
          'The sample is assembled across the planned positions or stream, not chosen only where access is easy.',
          'Seals, labels and signatures show who took, packed and transferred the sample.',
          'Temperature, moisture, light and transit conditions are recorded when they affect the test.',
          'Photographs support the record but do not replace sample identity or chain of custody.',
          'A retained or referee portion is stored separately from the portion sent to the laboratory.',
        ],
      },
      {
        heading: 'Agree the dispute workflow before shipment',
        body: [
          'A dispute is easier to resolve when the rules exist before the first result. Agree the sample identity, method, laboratory, decision rule and timeline in the commercial documents. Say how a result near a limit, a failed result or a laboratory deviation will be handled.',
          'When a result is challenged, first check the sample ID, method, unit, basis and calculation. Then compare the retained portion with the tested portion and their storage records. If the question remains, send the sealed referee portion to the agreed laboratory under the written procedure. Use the same or a pre-agreed alternative method and record why the referee result does or does not change the release decision.',
          'A re-test is not a search for a preferred answer. It is a documented check on sample identity, method and result. Define who may trigger it, who pays for it and how long each step may take before shipment or use is delayed.',
        ],
      },
      {
        heading: 'Retention without a shelf-life claim',
        body: [
          'State retention as a period from sampling, release or shipment, whichever fits the agreement. The period should reflect the likelihood and value of a later check, the stability of the sample under storage and the contract. It is not a product shelf life and should not be presented as one.',
          'Keep the sampling record, laboratory report, storage log and disposal note together. A retained sample with no record of its history is difficult to defend.',
        ],
      },
    ],
    faqs: [
      {
        q: 'How large should a retained sample be?',
        a: 'There is no universal mass. Size it for the laboratory methods, a possible retest, the referee check and the storage conditions agreed by both parties.',
      },
      {
        q: 'Can photographs replace a retained sample?',
        a: 'No. A photograph can document appearance and package condition, but it cannot provide material for a later analytical check or establish chain of custody.',
      },
      {
        q: 'Should the buyer and seller use different laboratories?',
        a: 'They can, but the decision rule should explain how the results will be compared. A pre-agreed referee laboratory is often clearer than choosing a new laboratory after a dispute.',
      },
    ],
    related: ['flaxseed-quality-safety-guide', 'read-flaxseed-coa', 'flaxseed-food-feed-grade-paths', 'flaxseed-contaminants-testing'],
    relatedProducts: ['flaxseed-powder-80-mesh', 'flaxseed-oil'],
    pillar: 'flaxseed-quality',
    order: 3,
    sources: [SOURCE_HACCP, SOURCE_FLAXSEED, SOURCE_MEAL, SOURCE_FEED],
  },

  'flaxseed-food-feed-grade-paths': {
    slug: 'flaxseed-food-feed-grade-paths',
    title: 'Food, Feed or Additive: Flaxseed Paths',
    description:
      'Distinguish food, feed and flaxseed gum additive routes by identity, standards, declarations, customer documents and destination verification.',
    h1: 'Food, feed or additive: flaxseed paths',
    eyebrow: 'Route guide',
    intro:
      'One flaxseed lot can be offered as food material, a feed ingredient or a source for an additive. Those are not three grades printed on one certificate. Each route has its own identity, rulebook and evidence path.',
    sections: [
      {
        heading: 'Same seed, different regulated routes',
        body: [
          'Start with the use the seller is actually offering. A whole seed or powder for food, a cake or meal for animal food, and flaxseed gum as a food additive do not change identity just because they come from the same crop. The table shows what changes; it does not certify a route.',
          'Ask whether the quotation refers to the material, the facility or a management system. A facility scope can support a route without making every product from that site suitable. A product specification can describe the material without proving that the facility follows the food route. Record the intended route in the purchase order and sample request before comparing price, so the invoice, specification and COA cannot drift back to a generic description.',
        ],
        table: {
          head: ['Path', 'Typical identity', 'Main standards or context to verify', 'What changes'],
          rows: [
            ['Food: whole seed or powder', 'Edible flaxseed or a milled food ingredient', 'GB 19300-2014; current GB 2761, GB 2762 and GB 2763; destination food rules', 'Intended-use evidence, food production controls and licence scope, contaminant scope, labelling and customer specification'],
            ['Feed or pet-food ingredient', 'Seed, powder, cake or meal for animal food', 'GB 13078-2017; MOA feed catalogue; AAFCO, FDA or FEDIAF context for the destination', 'Feed hygiene, species declarations, licence scope where applicable, feed labelling and customer documents'],
            ['Flaxseed gum additive', 'An extracted and purified food additive', 'GB 1886.175-2016; current GB 2760 for permitted use; destination additive rules', 'Additive identity, permitted food category, use conditions, purity and licence scope'],
          ],
        },
      },
      {
        heading: '“Food grade” is a path, not one certificate',
        body: [
          'A supplier may call a product food grade, but the buyer still needs to know which product identity, intended use, destination and evidence support that statement. Ask for the controlled specification, the lot COA, the applicable standard basis, the production scope and the customer documents required for the route.',
          'A one-page “food-grade certificate” with no product name, lot or scope is weak evidence. So is a lab report for a different form of flaxseed. Food grade is established by the combination of identity, use, compliance evidence and destination review, not by an adjective on a quotation.',
        ],
      },
      {
        heading: 'Why feed declarations do not become food specifications',
        body: [
          'Feed documents are written for feed. They may declare protein, fat, fibre, moisture, species suitability and feed-hygiene results. Those declarations support an animal-food use, but they do not answer the food standard, food contaminant scope, food labelling or edible-use question.',
          'A feed COA can still be useful evidence about a lot and process. It is not automatically transferable to a food specification, and the word “grade” does not bridge the difference.',
        ],
      },
      {
        heading: 'Feed use does not open the food route',
        body: [
          'A product can be legally offered as feed while failing the conditions for food, or simply never having been assessed for food. The difference can include the applicable standard, permitted use, production controls, contaminant scope, labelling, customer requirements and destination approval.',
          'The reverse is also true: a food-capable material is not automatically suitable for every feed species or pet-food formula. Route decisions go in both directions, and each one needs its own evidence.',
        ],
      },
      {
        heading: 'The gum additive is a different identity',
        body: [
          'Flaxseed gum is not a generic name for flaxseed powder. GB 1886.175-2016 defines a food additive made by extraction and purification from flaxseed or its hulls. Its identity, technical requirements and permitted use are separate from whole seed or milled powder.',
          'A buyer considering the additive path must check the current use standard, the permitted food category and the destination rule, as well as the supplier specification and lot data. A gum COA cannot be used to describe a powder, and a powder specification does not establish additive identity.',
        ],
      },
      {
        heading: 'Match the document pack to the route',
        body: [
          'The product name, specification version, lot COA, labels, licence scope where applicable and destination review should all describe the same route. If one document says food, another says feed and a third says additive, stop and clarify before comparing price.',
          'A Chinese standard may inform the review, but it is not automatic acceptance in another market. Verify the importer and destination requirements for the exact identity and use.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is flaxseed powder always food grade?',
        a: 'No. Food use depends on the product identity, intended use, production and contamination controls, specification, lot evidence, labelling and destination requirements.',
      },
      {
        q: 'Can a feed COA be used to sell the same lot as food?',
        a: 'No. A feed COA supports the feed route it was written for. Food use needs the relevant food standards, evidence and destination review for that identity.',
      },
      {
        q: 'Is flaxseed gum just another form of flaxseed powder?',
        a: 'No. Flaxseed gum is a defined extracted food additive under GB 1886.175, with a separate identity and use path from whole seed or powder.',
      },
    ],
    related: ['flaxseed-quality-safety-guide', 'read-flaxseed-coa', 'flaxseed-contaminants-testing', 'flaxseed-sampling-retained-samples'],
    relatedProducts: ['flaxseed-powder-80-mesh', 'flaxseed-gum'],
    pillar: 'flaxseed-quality',
    order: 4,
    sources: [SOURCE_EDIBLE, SOURCE_GUM, SOURCE_GB2761, SOURCE_GB2762, SOURCE_GB2763, SOURCE_FEED, SOURCE_GB13078, SOURCE_AAFCO, SOURCE_FEDIAF, SOURCE_FDA],
  },
};
