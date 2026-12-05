import type { ArticleContent } from './types';
import { QUALITY_ARTICLES_EN } from './articles-quality-en';
import { SOURCING_ARTICLES_EN } from './articles-sourcing-en';
import { PROCESSING_ARTICLES_EN } from './articles-processing-en';
import { PETFOOD_ARTICLES_EN } from './articles-petfood-en';
import { FRACTIONS_ARTICLES_EN } from './articles-fractions-en';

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
          'Full-fat flaxseed powder is normally whole flaxseed that has been cleaned and milled without prior oil extraction. “Flaxseed meal” is a broader trade term: it may mean a full-fat ground product, a mechanically pressed solid that has been milled, or a defatted product. The name alone does not tell you which one you are buying or define a release specification.',
          'Start with the process route. Ask what entered the mill, whether oil was removed, how the solid was handled after pressing or extraction, and how the final particle size is demonstrated. If the supplier cannot answer those questions in writing, two quotations are not yet comparable; they may be prices for different ingredients.',
          'The route changes fat and moisture exposure, bulk behaviour, oxidation risk, sampling, packaging and the questions a laboratory should answer. A useful comparison therefore begins with product identity and only then moves to analysis, sample performance and price.'
        ],
      },
      {
        heading: 'Decision table: three routes, three different purchases',
        body: [
          'The same seed can produce different analytical profiles and different handling requirements depending on the route. Use the table below to separate the purchase before asking for a certificate or a best price. It describes what must be evidenced, not a grade or a performance ranking.'
        ],
        table: {
          head: ['Route', 'Process evidence', 'Oil status', 'Mesh claim', 'First question'],
          rows: [
            ['Whole-seed ground', 'Cleaning, dehulling if used, milling, sieving; no extraction', 'Natural seed oil retained', 'Aperture, stack, residue basis, production sample', 'Was only whole seed milled?'],
            ['Press-cake ground', 'Press record, cake break or milling, sieving', 'Part pressed out; residual oil on agreed basis', 'Cake size or milled size, method, sample point', 'Which solid entered the mill?'],
            ['Defatted', 'Declared removal route, drying, milling, sieving', 'Named removal method; not inferred from name', 'Milling/sieving record; mesh does not show route', 'Which method, and how is residual oil tested?'],
          ],
        },
      },
      {
        heading: 'What the name cannot tell you',
        body: [
          '“Powder”, “ground flaxseed” and “meal” are names, not evidence. Before a sample is approved, six checks should be answerable from the supplier’s documents and the sample label.'
        ],
        bullets: [
          'Whether the starting material was whole seed, a dehulled fraction, press cake or another extracted solid.',
          'Whether any oil was removed, by which route, and whether the claimed oil status is typical, guaranteed or only a batch observation.',
          'How residual oil is expressed, including method, unit, analytical basis and sampling point.',
          'What the mesh number means in practice: aperture standard, sieve stack, sample preparation, motion, time and residue calculation.',
          'Whether heating, cooling, holding or conditioning occurred before packing, because those steps can change moisture, aroma and oxidation indicators.',
          'Which specification version, lot ID and COA connect to the exact sample being offered, rather than to another product in the catalogue.',
        ],
      },
      {
        heading: 'Evidence to request with a quotation',
        body: [
          'A quotation becomes useful when every claim can be tied to the product being sold. The following evidence does not need to be elaborate, but it does need to connect. Ask for the same identifiers on the sample, quotation and batch document.'
        ],
        table: {
          head: ['Evidence', 'What it should connect to', 'Why it matters'],
          rows: [
            ['Process flow', 'Quoted identity and sample', 'Shows oil removal and origin'],
            ['Specification version', 'Units, methods, limit types', 'Prevents typical-as-guarantee'],
            ['Sieve report', 'Offered sample or lot', 'Makes mesh testable'],
            ['Lot COA', 'Lot ID and sample date', 'Separates batch from sheet'],
            ['Packaging', 'Fat, form, handling', 'Links barrier to material'],
            ['Change control', 'Future lots', 'Shows whether route may change'],
          ],
        },
      },
      {
        heading: 'The sample and specification handoff',
        body: [
          'A useful handoff is short: one sample ID, one product identity, one specification version, one quotation line and one COA. The supplier should label the sample with the route, oil status, lot or production date, sieve method and packaging condition. The buyer should record receipt date, seal condition and storage location. If the sample was split, both parts should trace back to the same identifier.',
          'When the trial succeeds, convert the observations into specification language rather than adjectives. “Flows well” can become a defined bulk-density method and handling observation; “fine” can become an aperture standard, sieve stack and residue basis; “fresh” can become a stated oxidation indicator, method and sampling point. Keep the trial sample as the reference for the next lot and ask the supplier which specification field corresponds to each observed difference.',
          'This handoff also exposes a weak offer early. A supplier who can provide one sample but cannot connect it to a specification or lot document has supplied a demonstration, not a controlled ingredient. That may still be useful for exploration, but it is not enough for a first production order.'
        ],
      },
      {
        heading: 'How to compare powder and meal without false equivalence',
        body: [
          'Compare like documents before comparing results. Use the same analytical methods where possible, report every value on the stated basis, and keep the sampling point visible. If one supplier reports fat on an as-is basis and another on a dry basis, do not place the numbers side by side without the calculation and method that explain the difference. Do not silently normalise a result to make a comparison look tidy; record the conversion and have both parties accept it.',
          'Protein can appear higher after oil is removed because the other components have changed, not because the ingredient has become the same product. Compare fat, moisture, protein, fibre and particle size as a set. Then compare what the buyer must do with the delivered form: break cake, mill, sieve, dry, blend, convey or protect it after opening. A lower material price can disappear behind extra handling, yield loss or a rejected trial.',
          'Ask for matched sample quantities and a sealed reference sample. Run the comparison in the intended process, not only in a beaker or on a photograph. Record dust, flow, mixing, dispersion, visible particles, clean-down and any change after storage under the proposed pack. Those observations help define the next specification revision without pretending that a laboratory result alone predicts factory performance.'
        ],
      },
      {
        heading: 'A note on “meal” in pet food',
        body: [
          'A pet food formulator may use “meal” loosely when talking about a ground ingredient. That is a conversation, not a purchase specification. The written product identity should still say whether the material is full-fat, expeller-pressed or defatted, and whether it is a cake or a milled meal. It should also make clear whether the product contains the whole seed or a separated fraction.',
          'If the intended use is regulated as feed, the destination and species may bring additional identity or labelling questions. Those questions belong with the agreed product definition and the applicable rulebook, not with an assumption based on the word “meal”. The buyer should keep the commercial description, technical description and regulatory description aligned.',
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
        heading: 'First, decide what document you are holding',
        body: [
          'The first check is not whether a result looks attractive. It is whether the document is a COA at all. A technical data sheet may describe typical properties across production. A specification may define the limits the parties agreed. A certificate of analysis should report results for an identified lot or sample and compare them with a stated specification. Those documents serve different purposes and should not be used interchangeably.',
          'Next, connect the document to the commercial product. Check the product name, physical form and process route. A COA for “flaxseed meal” is not enough if the quotation is for whole-seed full-fat powder, and a result for press cake is not evidence for a milled meal unless the sample link and process description support that claim. The product identity on the COA, specification, quotation and invoice should agree before a result is discussed.',
          'A COA may also be issued for a development sample. That can be legitimate, but it is not release evidence for a later delivery unless the subject is made clear.',
        ],
      },
      {
        heading: 'Release fields to read in order',
        body: [
          'A usable release record should allow another person to understand what was tested, how it was tested and why the batch was accepted or held. The following fields are not decoration. Each one closes a different gap between a number and a decision.',
        ],
        table: {
          head: ['Field', 'Verify', 'Can block release when'],
          rows: [
            ['Identity', 'Name, form and route match the order', 'It describes another material'],
            ['Lot ID', 'COA, bag, pack and shipping documents agree', 'The delivered lot cannot be linked'],
            ['Sample date', 'Sampling or production date is stated', 'The sample is stale or untraceable'],
            ['Method', 'A named procedure is shown', 'Methods differ without explanation'],
            ['Unit and basis', 'Unit, basis and calculation are explicit', 'The limit uses another basis'],
            ['Result', 'Value belongs to the identified sample', 'It is only a generic typical value'],
            ['Limit type', 'Typical, range, guarantee or release limit is identified', 'A typical value is treated as enforceable'],
            ['Release decision', 'Pass, hold, re-test or reject is recorded', 'No disposition is established'],
          ],
        },
      },
      {
        heading: 'A result is not a release decision',
        body: [
          'A list of passing results becomes meaningful only when the decision rule is known. Which specification version applies? Is every parameter a release parameter, or are some included for information? What happens if a result is outside a limit but still within an agreed retest allowance? Who decides whether a lot is held? The purchase specification and quality agreement should answer those questions before the first delivery.',
          'The four common documents should not be blended into one. A TDS describes the product category or typical properties. A specification states agreed requirements. A COA records results for a lot or sample. A retained sample preserves material for comparison or investigation. None of them alone proves every future lot, market suitability or certification.',
        ],
        table: {
          head: ['Document', 'Purpose', 'Boundary'],
          rows: [
            ['Technical data sheet', 'Describe usual characteristics', 'Does not prove a lot matches'],
            ['Agreed specification', 'Define requirements and rules', 'Does not report a lot result'],
            ['Lot COA', 'Report identified batch results', 'Does not guarantee future lots'],
            ['Retained sample', 'Preserve a controlled reference', 'Does not replace sampling records'],
          ],
        },
      },
      {
        heading: 'What a COA cannot prove',
        body: [
          'A COA is evidence about a defined sample or lot, not a universal certificate. It cannot establish that every future lot will have the same result, that the supplier’s process is consistently controlled, or that the material is suitable for a particular animal, formula, processing step or destination market. It also cannot replace a process description, packaging specification, sampling plan, regulatory review or customer qualification.',
        ],
        bullets: [
          'It does not prove that the sample was representative of the entire lot unless the sampling method supports that claim.',
          'It does not prove that the product is certified, approved or accepted in the buyer’s market.',
          'It does not prove that the process route or specification will remain unchanged.',
          'It does not preserve the evidence by itself; the underlying sample and records still need a chain.',
        ],
      },
      {
        heading: 'Retained sample and re-test handoff',
        body: [
          'Before the first shipment, agree what will be retained, how much, in what pack, at what condition and for how long. Record where the sample came from, when it was taken, who sealed it and how it was split. Both buyer and supplier may keep portions from the same controlled sample so that a later dispute starts from comparable material rather than from two unrelated bags.',
          'A re-test should have a trigger, a method and a decision rule. A result outside a limit might lead to a check of the sample identity and method, a second test on the retained portion, a referee laboratory or a formal rejection. The agreement should say which route applies and who bears the cost. It should also prevent a re-test from becoming an unlimited search for a passing number.',
          'When a new lot arrives, compare its COA and retained sample with the approved reference. If the identity, method, basis or limit type has changed, stop and clarify the specification before comparing the result. Re-testing can resolve an analytical question; it cannot repair a missing product identity or an unapproved process change.',
        ],
      },
      {
        heading: 'Questions to send back',
        body: ['If the COA is incomplete, ask for the missing fields before moving to price. Make the release logic visible.'],
        bullets: [
          'Which product identity and lot does this COA belong to, and does that identity match the quotation?',
          'Is this a batch result, a sample result or a typical-value sheet?',
          'What method and analytical basis were used for each result?',
          'Which laboratory performed the test, and was it in-house or third-party?',
          'Which specification version and limit type is each result being compared with?',
          'What is the release decision, and what happens if a result falls outside the limit?',
          'Where is the retained sample, and what is the agreed re-test route?',
        ],
      },
      {
        heading: 'Do not treat a COA as a certificate',
        body: [
          'The word “certificate” in a document title does not turn a batch analysis into market approval or a formal certification. A COA is not a certificate of conformity, a regulatory registration, an organic certificate or a customer approval. Those documents, where they exist, have their own issuer, scope and validity period. A buyer should not accept a COA as evidence for a claim it was never designed to support.',
          'Use the COA to connect the lot to the agreed specification and release decision. Use other, properly scoped documents for claims about management systems, product certification or destination requirements. If a supplier cannot explain which document supports which claim, the file is not ready for approval.',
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
    related: ['flaxseed-quality-safety-guide', 'flaxseed-contaminants-testing', 'flaxseed-sampling-retained-samples'],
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
        heading: 'A specification is an agreement, not a catalogue headline',
        body: [
          'A full-fat flaxseed powder specification has to describe the material the supplier intends to deliver and the evidence the buyer will use to accept it. Words such as “premium”, “fine” or “food grade” do not do that work. The document should identify the process route, the physical form, the analytical fields that matter, the test methods, the reporting basis and the action taken when a result sits outside the agreed limit.',
          'No single set of limits applies to every seed supply, milling line, application or destination. The exact values must be confirmed in the agreed specification or the applicable standard. The purpose of this page is to show the fields that should travel together, so a buyer can ask whether the proposed limit is a typical value, a range, a guarantee or a result from one lot.',
          'Record the source and version of every proposed value. A figure copied from a brochure without its method and basis is not yet a specification; it is a starting point for the technical conversation.',
        ],
      },
      {
        heading: 'The specification fields that travel together',
        body: [
          'The following table is a field guide, not a proposed universal limit. For every row, ask for the value or range, unit, method, analytical basis and document type. A field without that context is difficult to compare and almost impossible to enforce.'
        ],
        table: {
          head: ['Field', 'State in the specification', 'Why it matters'],
          rows: [
            ['Fat', 'Value/range, method, unit, basis', 'Identity, oxidation, handling'],
            ['Moisture', 'Limit/range, method, basis', 'Caking, flow, microbial risk'],
            ['Protein', 'Method, factor, unit, basis', 'Nutritional comparison'],
            ['Fibre', 'Measure, method, unit, basis', 'Formulation and labelling'],
            ['Particle size', 'Aperture, stack, residue, sample method', 'Makes mesh testable'],
            ['Bulk density', 'Method, condition, unit', 'Conveying and filling'],
            ['Oxidation indicators', 'Indicator, method, sampling point', 'Packing versus storage'],
            ['Contaminants', 'Agreed scope and destination', 'Avoids generic approval'],
            ['Method, basis and type', 'Method, unit, basis, status', 'Repeatable and auditable'],
          ],
        },
      },
      {
        heading: 'Typical value, range, guarantee and lot COA',
        body: [
          'These four terms are often used as if they mean the same thing. They do not. A typical value describes what the producer usually sees; it is not a minimum or maximum. A range defines a band the parties accept. A guarantee is a contractual commitment. A lot COA records results for a particular batch or sample. A quotation that mixes them without labels leaves the buyer unsure what will be enforced at receiving.',
          'The same number can also mean different things depending on the basis. Moisture measured as-is and fat reported on a dry basis are not interchangeable. Protein calculated with different factors may not be directly comparable. The agreed specification should say how each result is expressed and which method will be used if a result is disputed. If the supplier cannot name the status, treat the value as descriptive until the contract or specification makes it enforceable.'
        ],
        table: {
          head: ['Statement', 'Supports', 'Does not establish'],
          rows: [
            ['Typical value', 'Producer’s usual result', 'Release limit or lot promise'],
            ['Range', 'Accepted operating band', 'Compliance without sampling rule'],
            ['Guarantee', 'Contractual obligation', 'Lot result without batch evidence'],
            ['Lot COA', 'Identified batch results', 'Future consistency or approval'],
          ],
        },
      },
      {
        heading: 'Oxidation, handling and the receiving condition',
        body: [
          'A full-fat powder contains an oil fraction that is exposed when the seed structure is opened. The supplier should explain when the oxidation sample is taken, how the powder is cooled or held before packing, what barrier and headspace are proposed, and what the buyer is expected to do after opening. A result from a sample that sat in a warehouse is not the same evidence as a result taken at the packing line.',
          'Ask which oxidation indicators are relevant to the agreed product and how they are measured. Do not choose an indicator simply because it appears on another supplier’s sheet. The specification should connect the indicator, method, unit, sampling point and limit type. If no limit has been agreed, record the result as information and confirm the release rule in the current specification or standard.',
          'Particle size and bulk density also belong in the receiving conversation. A powder can pass a named screen yet still contain a broad distribution of coarse particles and fines. Those differences may alter dust, flow, mixing and clean-down even when the mesh label is unchanged. A production-style sample and a defined test method are more useful than a single adjective.'
        ],
      },
      {
        heading: 'Receiving and sampling checklist',
        body: [
          'The receiving plan should be agreed before the first delivery. It does not need to turn every truck into a research project, but it should define what is checked, where the sample comes from and what happens when evidence is missing. The buyer can then record each checkpoint against the same lot and specification version used in the order.',
          'The record should be dated and linked to the lot rather than left as an informal note. That is what allows a later reviewer to see whether the release decision followed the agreed plan.',
        ],
        bullets: [
          'Identity and labels: product, route, lot ID, pack count and seal condition agree across the delivery.',
          'Packaging integrity: record damage, staining, odour, insects, moisture and the opening condition.',
          'Sampling: state tool, points, sample size, splitting, date and operator; keep the sample representative.',
          'Moisture and appearance: compare the method, result, colour, caking, foreign material and visible particles with the specification.',
          'Particle-size verification: link the sieve method, stack, residue and sample to the lot, so the mesh claim can be reproduced.',
          'Oxidation check: record the indicator, method, sampling point, result and limit type.',
          'Retained sample: store a sealed reference portion with a location and retrieval record.',
        ],
      },
      {
        heading: 'Do not turn a field guide into a universal limit',
        body: [
          'This page does not provide a universal fat, moisture, particle-size, oxidation or contaminant limit. It does not claim that one supplier’s specification applies to another, and it does not treat a food or feed description as market approval. Those values and permissions must come from the actual product specification, the intended use and the applicable destination requirements.',
          'Before approving a supplier, confirm how specification changes are notified, which version governs the order and which lot evidence will accompany the delivery. A clear specification is not a guarantee that every lot will comply; it is the basis on which compliance can be checked. The receiving plan, retained sample and change-control record make that basis operational.',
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
          'Press cake is the solid fraction left after oil is pressed from the seed. If that solid is subsequently broken or milled, the result is an expeller-pressed meal. The input may be the same; the delivered product is not. One leaves the press as a coherent or broken solid and is packed that way. The other has passed through an additional size-reduction step before packing.',
          'That difference is not cosmetic. It changes how the buyer samples, conveys, stores, breaks, mills, blends and tests the material. It also changes what a supplier can reasonably claim about uniformity. A cake can vary across its thickness as well as between pieces, while a milled meal can vary across particle sizes and fines. One result may describe the sample, not every piece or particle without a supporting sampling plan.',
          'For purchasing, the safest starting point is to treat press cake and expeller-pressed meal as two delivered identities. They may share a press and a process family, but they should not share a quotation line unless the commercial description makes the form unambiguous.'
        ],
      },
      {
        heading: 'Residual oil and the analytical basis',
        body: [
          'Both forms are pressed solids, so neither is fully defatted merely because the name includes “pressed”. Residual oil depends on seed, pressing and downstream treatment. This page publishes no value; a universal figure would be fabricated. Ask for the offered lot result and the basis for comparison.',
          'The basis matters as much as the number. An as-is result includes moisture; a dry-basis result excludes it. Different methods or sampling points may prevent comparison even when both values are percentages. Put basis, method and sampling point into the specification before the result becomes a release criterion.'
        ],
        table: {
          head: ['Item', 'Expression', 'Supplier question', 'Why it matters'],
          rows: [
            ['Residual oil', 'Value/range, unit, basis', 'Which sample or lot?', 'Pressed versus defatted'],
            ['Analytical basis', 'As-is or dry matter', 'Same basis on spec and COA?', 'Moisture can mislead'],
            ['Method', 'Named procedure and lab', 'Which method?', 'Allows reproduction'],
            ['Sampling point', 'Press, mill or packed lot', 'Where sampled and split?', 'Representativeness'],
            ['Limit type', 'Typical, range, guarantee, batch', 'Enforced at receiving?', 'Observation versus obligation'],
            ['Oil status', 'Full-fat, partial, declared route', 'Oil removed after pressing?', 'Avoids product confusion'],
          ],
        },
      },
      {
        heading: 'Why the distinction affects the quote',
        body: [
          'A cake that must be broken or milled by the buyer carries a different handling cost from a meal that is ready to use. The packaging may also differ. A milled meal can settle, generate dust or segregate during transport, while a cake may need protection against breakage and moisture uptake. Both can oxidise because both retain an oil fraction, but the exposed surface and the sampling challenge are not the same.',
          'If the quotation does not state which form is being supplied, the unit price cannot be compared with a milled product. The buyer needs to account for freight density, storage volume, milling yield, dust control, sampling loss and the cost of rejected or reworked material. Those are real parts of the delivered cost even when they do not appear on the price line.',
        ],
      },
      {
        heading: 'Handling and packaging comparison',
        body: [
          'The following comparison is a set of questions for the trial, not a universal handling rule. Actual behaviour depends on the press, cake size, residual oil, moisture, milling equipment, temperature and package. Test the offered form in the receiving and production environment.'
        ],
        table: {
          head: ['Dimension', 'Cake', 'Meal', 'Receiving question'],
          rows: [
            ['Bulk density', 'Cake size and compression', 'Particles and settling', 'Method and planned volume?'],
            ['Breakage', 'Fractures in handling', 'Further fines possible', 'Packaging test?'],
            ['Milling', 'Buyer may mill', 'Already reduced', 'Who controls size?'],
            ['Dust', 'At buyer breakage', 'At opening and transfer', 'Dust controls?'],
            ['Sampling', 'Piece variation', 'Distribution and segregation', 'Representative sample?'],
            ['Packaging', 'Breakage and moisture', 'Barrier and headspace', 'Protect delivered identity?'],
          ],
        },
      },
      {
        heading: 'Same press, different delivered identity',
        body: [
          'The phrase “same press, different delivered identity” is a useful way to separate the shared origin from the commercial product. The press is upstream. The delivered identity is the combination of starting seed, pressing route, any post-press treatment, final physical form, particle or cake size, and packing. If any one of those changes, the buyer should not assume that the old specification, sample or COA still applies.',
          'Ask the supplier to write the sequence without relying on the product name alone: seed selection and cleaning, pressing, cake handling, optional milling, sieving if used, metal detection or other controls where applicable, and packing. Then place the QC sample and certificate alongside that sequence. A document that says only “expeller-pressed flaxseed” leaves the buyer unable to tell whether the material is cake, meal or a further-processed solid.',
          'This is also where a supplier change can hide. A quotation may remain structurally similar while the supplier switches from cake to meal, changes the mill or adds a downstream screening step. A change-control clause and a requirement to re-approve the sample and specification can prevent a substitution that the invoice does not reveal.'
        ],
      },
      {
        heading: 'What to confirm before ordering',
        body: [
          'Ask for the process sequence and the final physical form in writing. Then make those answers part of the purchase description rather than a note in an email.'
        ],
        bullets: [
          'Is the product sold as cake, as a milled meal, or in another declared form?',
          'What residual-oil result and basis belong to the offered sample or lot, and what limit type applies?',
          'What cake-size or particle-size range is specified, and how is it measured?',
          'Where and how is the product sampled, split, sealed and retained?',
          'What packaging protects the delivered form through the actual transport route?',
          'Which downstream steps, equipment and dust controls must the buyer provide?',
          'What changes would require a new sample and specification?',
        ],
      },
      {
        heading: 'Where each form may fit',
        body: [
          'A buyer with a suitable mill and a formulation step may prefer cake; a buyer without that step may prefer a meal. Neither is universally better. The decision depends on the plant, the recipe, the receiving system, the packaging route and the documentation available.',
          'A cake may reduce the supplier-side milling step but transfer work and variation to the buyer. A meal may reduce buyer-side handling but introduce dust, settling and a different sampling burden. The correct choice is the one the buyer can receive repeatedly and verify against an agreed specification, not the one with the simplest name.',
          'If the intended use is food or feed, confirm the applicable identity and documentation expectations for that route. It does not declare a product suitable for a particular market, species or application.',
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
        heading: 'Use the first call to create a traceable file',
        body: [
          'A first supplier conversation should end with a small, consistent file rather than a folder of disconnected attachments. The file needs one product identity, one process route, one specification version and, where available, one sample lot with its COA. It also needs the legal seller, the proposed packing format and the destination being quoted. If those elements do not agree, the supplier is not yet ready for a sample request or a price comparison.',
          'Ask the supplier to name the product by process and form, not only by the trade name. “Flaxseed meal” can mean several products; the answer should identify whether the material is full-fat, expeller-pressed or defatted, and whether it is a cake or a milled meal. A product described as “food grade” or “premium” still needs that technical identity. The same discipline applies whether the seller is a factory or a trading company: the responsibility for the documents should be clear.'
        ],
      },
      {
        heading: 'Document consistency table',
        body: [
          'Do not assess each document in isolation. Lay them side by side and look for the same product identity, seller, process route, specification version and, where relevant, lot identifier. The table below is intentionally narrow: it covers the documents that usually determine whether a first call can advance.',
          'The legal seller deserves its own check. A trading company may legitimately sell a product made by another entity, but it should be able to explain that relationship and the scope of the documents it holds. A licence or registration does not automatically cover every product in the catalogue. Ask which entity, product and activity the document covers, and compare that answer with the quotation. A vague statement that “all documents are available” is not a consistency check.'
        ],
        table: {
          head: ['Document', 'Check', 'Supports', 'Does not settle'],
          rows: [
            ['Quotation', 'Seller, product, form, route, packing and validity', 'Offer being compared', 'Matches sample or lot?'],
            ['TDS', 'Identity and typical properties agree', 'Product description', 'Lot release result'],
            ['Specification', 'Version, limits, methods, basis, types', 'Agreed requirements', 'Lot conformity'],
            ['Sample COA', 'Sample ID, lot, date, method, basis, result', 'Sample evidence', 'Future consistency'],
            ['Licence and scope', 'Issuer, entity, scope, validity', 'Named permission', 'Quality or market approval'],
            ['Packing list', 'Product, lot, packs and weights agree', 'Order traceability', 'Protection without storage basis'],
          ],
        },
      },
      {
        heading: 'Five-stage qualification sequence',
        body: [
          'A concise first call should follow a sequence. Each stage either produces evidence for the next one or exposes a gap worth resolving before more time is spent. This is not a substitute for a full supplier audit or a complete document pack; it is the short route from an enquiry to a controlled sample.',
          'The sequence also prevents a common mistake: asking for prices before the product identity is stable. If two quotes use different routes, packing or destinations, comparing them rewards the seller who wrote the shortest description, not the one offering the lower delivered cost. Hold the price conversation until the earlier stages produce a consistent file, then compare like with like.'
        ],
        table: {
          head: ['Stage', 'Question', 'Evidence', 'Stop when'],
          rows: [
            ['1. Identify seller', 'Who is legally responsible?', 'Legal name and manufacturer link', 'Entities conflict'],
            ['2. Fix identity', 'Starting material, route, form, oil?', 'Written identity and process', 'Story changes'],
            ['3. Align specification', 'Fields, methods, units, bases?', 'Versioned spec and matching COA', 'Incompatible documents'],
            ['4. Verify sample', 'Production-representative and traceable?', 'Sample, lot, date, retention', 'No route or spec link'],
            ['5. Test and close', 'Works in process and repeatable?', 'Trial, revised spec, change terms', 'Unexplained sample'],
          ],
        },
      },
      {
        heading: 'Red flags to record, not argue about',
        body: [
          'A red flag is not proof of a bad supplier. It is a reason to pause and ask for evidence in a form that can be checked. Record the issue, the date and the document version so the next conversation starts from the same facts.'
        ],
        bullets: [
          'The product name changes between the quotation, TDS, specification and COA.',
          'The seller cannot identify who manufactures the product or who is responsible for the specification.',
          'The COA has no lot or sample ID, no method, no basis or no limit comparison.',
          'The specification mixes typical values and guaranteed limits without saying which is which.',
          'A claimed certificate or licence is presented as product approval without a visible scope and issuer.',
          'Packaging or supply terms are confirmed only verbally and conflict with the packing list or quotation.',
          'The supplier answers a question about one product with a generic category statement instead of lot-level evidence.',
        ],
      },
      {
        heading: 'Six questions for the first call',
        body: ['Keep the first call short enough to finish, but ask for answers that can be attached to the file.'],
        bullets: [
          'What exactly is the product, including starting material, process route, physical form and oil status?',
          'Which specification fields are typical, ranged or guaranteed, and what methods and bases apply?',
          'Which TDS, specification and sample COA can you send before we discuss price?',
          'Does this sample come from a production lot, and how can we identify that lot later?',
          'What packaging is actually available, and how is the product protected during storage and transport?',
          'Which destination requirements are you claiming to support, with which document and scope?'
        ],
      },
      {
        heading: 'What to do with the answers',
        body: [
          'Put the answers into a comparison table and mark every unverified claim. A supplier that can separate “confirmed”, “typical” and “still being checked” is easier to audit than one that answers every question with a confident sentence. For each open item, record who will provide the evidence and by when. Do not treat a friendly response as verification.',
          'A buyer should be able to see what was claimed, what was shown and what remains open. Keep those answers factual and dated.',
          'Use the first call to decide whether a sample, a specification discussion and an audit are worth pursuing. A full document pack and a factory audit have their own questions; this checklist should remain the concise gate at the start. If the supplier can pass this gate without changing the product story, the buyer has a clearer basis for the next round.',
          'The call does not need to end with a supplier approval. A more useful outcome is a short list of confirmed facts, open items and the evidence that would close them. That record tells the buyer whether to request a sample, ask for a specification revision or stop. It also gives the next colleague a file that can be checked without replaying the entire sales conversation. Date and version that file so later changes remain visible.'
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
  ...FRACTIONS_ARTICLES_EN,
};
