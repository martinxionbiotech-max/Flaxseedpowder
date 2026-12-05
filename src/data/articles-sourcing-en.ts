import type { ArticleContent } from './types';

const SOURCE_MOFCOM = {
  label: 'MOFCOM — Ministry of Commerce of China',
  href: 'https://www.mofcom.gov.cn/',
};
const SOURCE_GACC = {
  label: 'GACC — General Administration of Customs of China',
  href: 'http://www.customs.gov.cn/',
};
const SOURCE_MOA = {
  label: 'MOA — Feed ingredient catalogue',
  href: 'https://www.moa.gov.cn/ztzl/sqxzjcgs/xzjcbz/202506/t20250630_6475262.htm',
};
const SOURCE_FLAXSEED = {
  label: 'SAMR/openstd — GB/T 15681-2022 Flaxseed',
  href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=92988A8B8B108232B0F8FD1D908B31E4',
};
const SOURCE_HACCP = {
  label: 'SAMR/openstd — GB/T 27341-2009 HACCP',
  href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=FAC276BE3CC48070156D8BA81E554D5D',
};
const SOURCE_GSXT = {
  label: 'SAMR — National Enterprise Credit Information Publicity System',
  href: 'https://www.gsxt.gov.cn/',
};
const SOURCE_AAFCO = {
  label: 'AAFCO — Ingredient definitions',
  href: 'https://www.aafco.org/',
};

export const SOURCING_ARTICLES_EN: Record<string, ArticleContent> = {
  'china-flaxseed-sourcing-guide': {
    slug: 'china-flaxseed-sourcing-guide',
    title: "China Flaxseed Sourcing: A Buyer's Guide",
    description:
      'Qualify a Chinese flaxseed supplier in five stages: document pre-check, specification alignment, factory evidence, sample trial and commercial terms.',
    h1: "China Flaxseed Sourcing: A Buyer's Guide",
    eyebrow: 'Pillar guide',
    intro:
      'A Chinese supplier quotation is easier to collect than a reliable supply decision. Qualify in sequence: define the need, check documents, align sample and specification, examine process evidence, then agree commercial terms. Each stage should leave fewer unresolved questions.',
    sections: [
      {
        heading: 'Quick answer: qualification is a sequence, not a price list',
        body: [
          'Do not begin by ranking flaxseed quotes. Define the exact product, use, destination and acceptance decision first. Then test whether the legal seller, documents, sample, process evidence and commercial terms describe one purchase.',
          'That order prevents comparing a trader’s category quote with a manufacturer’s draft specification, or treating a certificate as an answer to lot, process and destination questions. Qualification exposes unresolved points before commitment.',
        ],
      },
      {
        heading: 'The five-stage qualification path',
        body: [
          'Use five gates. A supplier can be strong at one stage and weak at another; the weakest link should control the decision. The output of each stage is a written record, not a favourable impression.',
        ],
        table: {
          head: ['Stage', 'Decision to close', 'Minimum evidence', 'Output'],
          rows: [
            ['1. Need definition', 'Which identity, form, use and destination are being bought?', 'Buyer brief, application, importer question and draft acceptance criteria', 'Product and route brief'],
            ['2. Document pre-check', 'Does the seller describe one product across its documents?', 'Legal entity, TDS, specification, sample COA, packing proposal and claimed licence scope', 'Dated issue list'],
            ['3. Sample and specification alignment', 'Can a production-style sample meet a controlled specification?', 'Sample, methods and basis, packaging, trial plan and approval rule', 'Written sample decision'],
            ['4. Factory and process evidence', 'Do process control and traceability support repeat supply?', 'Records, observations, lot reconciliation and corrective actions', 'Findings and closure dates'],
            ['5. Commercial and shipment terms', 'Can both parties execute one set of obligations?', 'MOQ, pack, lead-time basis, Incoterms, payment, inspection and change control', 'Purchase terms and document list'],
          ],
        },
      },
      {
        heading: 'What “supplier” can mean',
        body: [
          'The seller in the quotation may not be the organisation that processes the flaxseed. That does not make a trader unsuitable, but it changes who can answer which question. Name the actual role in the purchase file before discussing manufacturing evidence.',
        ],
        bullets: [
          'A manufacturer operates the site and explains its line controls, lot coding and records.',
          'A processor cleans, dehulls, mills, presses or packs for another party. Ask whose specification, release decision and COA apply.',
          'A trader buys and resells material. It should name the producer and state who is accountable for a specification change or failed lot.',
          'A broker or agent may not take title. Treat an introduction or price indication differently from a seller’s offer.',
          'A group may combine roles. Ask which entity contracts, which site makes the product and which issues each document.',
        ],
      },
      {
        heading: 'Document consistency matrix',
        body: [
          'A document is useful when its issuer and scope are clear. The matrix shows which question each item can answer and where it stops. It is a cross-check, not a universal legal checklist: confirm the items actually needed for this product, route and destination.',
        ],
        table: {
          head: ['Document', 'Issuer', 'Question it can answer', 'What it does not prove'],
          rows: [
            ['Business licence and legal-entity record', 'Registration authority; verify the public record', 'Registered seller and stated business scope', 'Product, lot or export-route approval'],
            ['Product identity', 'Seller or producer', 'Product name and intended process form', 'Conformity of a delivered lot'],
            ['TDS', 'Seller or producer', 'Typical description and technical properties', 'A controlled limit or lot result'],
            ['Controlled specification', 'Buyer and seller, or supplier draft', 'Agreed values, methods, units, basis, limits and version', 'That a delivered lot conformed'],
            ['Lot COA', 'Laboratory or supplier named on the report', 'Results for a named lot or sample under stated methods', 'Whole-lot uniformity, future lots or market access'],
            ['Licence or registration scope', 'Authority named on the document', 'Site, activity or product scope, subject to verification', 'Coverage of every product or destination, or that every route needs it'],
            ['Origin certificate and packing list', 'Certificate issuer; seller or forwarder', 'Origin, package count, quantity, marks and shipment identity', 'Quality, process control or destination approval'],
            ['Destination documents', 'Competent authority, importer or inspector', 'Condition, declaration or clearance status within scope', 'Automatic entry because of a Chinese-side document'],
          ],
        },
      },
      {
        heading: 'Factory and process questions',
        body: [
          'Ask the supplier to walk through the quoted route: receiving, cleaning, dehulling when relevant, milling or pressing, extraction if used, sieving, metal detection, packing, lot coding, warehouse control and retained samples.',
        ],
        bullets: [
          'Receiving and cleaning: how seed is sampled and accepted, and how magnets, screens and sanitation are checked.',
          'Dehulling: which fractions are produced, how hull and kernel streams are separated, and how settings are verified.',
          'Milling or pressing: which line runs the product, what process controls apply and how changeover is recorded.',
          'Extraction: whether it occurs on site or through another party, and which entity controls the records.',
          'Sieving and metal detection: how screen integrity, test pieces, reject devices and failed checks are documented.',
          'Packing and lot coding: how liner, seal, weight, label, first and last pack, and lot code are reconciled.',
          'Retained samples: who keeps a sample, how it links to the lot and where it is stored.',
        ],
        table: {
          head: ['Question', 'Weaker evidence', 'Stronger evidence'],
          rows: [
            ['Which route made this product?', 'Generic video or sales description', 'Named flow and batch record with equipment, date and lot IDs'],
            ['Were controls performed?', 'Tour showing a magnet, screen or detector', 'Dated record with operator, result, correction and supervisor check'],
            ['Can one lot be traced?', 'Lot number printed on a bag', 'Reconciliation through processing, packing, warehouse and retained sample'],
            ['Is change controlled?', 'Verbal promise that nothing changes', 'Notice and revalidation records for a changed material, process, pack or site'],
          ],
        },
      },
      {
        heading: 'Sample and trial',
        body: [
          'A production-style sample should match the proposed identity, route and pack. A hand-mixed laboratory sample can start a discussion, but it does not show that the line will reproduce it. Record the sample ID, date, packaging and test. Match the specification word by word: product, process, values, units, basis, methods and limits.',
          'A buyer-side trial should leave a reviewable record: sample used, product made, settings, changes and observations. End with a written decision: approve, reject or approve conditionally with named actions. Keep the trial sample; do not approve on appearance alone.',
        ],
      },
      {
        heading: 'Commercial terms to agree',
        body: [
          'Commercial terms are questions, not default numbers. Put the answer beside its basis so that two quotations can be compared without guessing what the words mean.',
        ],
        bullets: [
          'MOQ: is it for a trial, production run, pack or container, and which increments apply?',
          'Packaging: what net weight, material, liner, closure, label, pallet pattern and dimensions are offered?',
          'Production lead time: when does the clock start, what pauses it and which milestones apply?',
          'Sample lead time: is the sample from stock or produced, and does it include testing or documents?',
          'Incoterms: which rule, version and named place apply, and where do cost, task and risk transfer?',
          'Payment: which milestones, currency, documents and bank charges apply?',
          'Inspection: who samples and tests, where, under which rule and who pays for a retest?',
          'Change control: what notice is required before a material, process, site, subcontractor, pack or specification change?',
        ],
      },
      {
        heading: 'Red flags',
        body: [
          'One inconsistency may have an innocent explanation. It should still raise the level of verification. Do not let a friendly call, a polished catalogue or a low price replace a written reconciliation.',
        ],
        bullets: [
          'Product names, process or grades differ across quotation, TDS, specification and COA.',
          'A certificate lacks issuer, scope, site or validity.',
          'A COA lacks a lot or sample ID and method, or presents typical values as test results.',
          'The supplier pressures the buyer to skip a sample or resolve document conflicts after payment.',
          'The seller makes a blanket “FDA approved” claim without naming the filing, listing, authorisation, product and scope.',
          'Price or terms change after the sample without written notice and a new comparison basis.',
          'The seller will not state whether it is manufacturer, processor, trader or broker, or which site is responsible.',
        ],
      },
      {
        heading: 'What this page does not claim',
        body: [
          'This page does not certify or endorse a supplier, replace legal or customs advice, or provide a universal MOQ, lead time, price, HS code or document requirement.',
          'A Chinese export licence, customs registration or certificate is not claimed as universally required. Confirm the requirement for this product, route and destination. A published standard does not prove lot conformity or market access.',
        ],
        bullets: [
          'No supplier approval and no DINWEYS customer reference.',
          'No certificate, inspection result or market approval.',
          'No fixed commercial value or shipment promise.',
          'No substitution for a buyer-approved specification and sampling plan.',
        ],
        links: [
          { label: 'See how DINWEYS presents its factory', href: '/en/factory/' },
          { label: 'Review DINWEYS certification scope', href: '/en/certifications/' },
          { label: 'Review the export-supply process', href: '/en/export-supply/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a Chinese business licence enough to approve a flaxseed supplier?',
        a: 'No. It identifies the legal seller but does not prove product, process, lot or route conformity. Match it to the specification, sample, COA and commercial documents.',
      },
      {
        q: 'Can a factory video replace an audit?',
        a: 'No. A video can show that equipment exists. Ask for records showing the named lot, control checks, corrective actions and traceability over time.',
      },
      {
        q: 'Should a trader be excluded automatically?',
        a: 'No. A trader can be useful if it names the producer and makes document accountability explicit. The buyer should know who contracts, produces, tests and issues each document.',
      },
    ],
    related: [
      'china-flaxseed-supplier-checklist',
      'flaxseed-supplier-document-pack',
      'flaxseed-factory-audit-questions',
      'flaxseed-moq-packaging-lead-time',
    ],
    relatedProducts: ['brown-flaxseed', 'flaxseed-powder-80-mesh', 'flaxseed-cake'],
    pillar: 'flaxseed-sourcing',
    order: 0,
    sources: [SOURCE_GSXT, SOURCE_MOFCOM, SOURCE_GACC, SOURCE_MOA, SOURCE_FLAXSEED, SOURCE_AAFCO],
  },

  'flaxseed-supplier-document-pack': {
    slug: 'flaxseed-supplier-document-pack',
    title: 'Flaxseed Supplier Document Pack',
    description:
      'Build a flaxseed supplier document pack: business licence, TDS, specification, lot COA, licence scope, origin, packing list and destination documents.',
    h1: 'Flaxseed supplier document pack',
    eyebrow: 'Sourcing chapter',
    intro:
      'A document pack is not a folder of whatever the supplier already has. It is a set of records arranged around the questions a buyer must answer: who is selling, what product is offered, which specification applies, what the lot result covers and which shipment is being described.',
    sections: [
      {
        heading: 'Quick answer: one index, one identity, one issue list',
        body: [
          'Ask for a document index before individual attachments. It should name each document, issuer, version or date, product and, where relevant, lot. Then compare the same fields across the pack rather than reading files in isolation.',
          'A missing item is not automatically a rejection. It becomes an open issue with an owner, due date and decision about whether a sample, order or shipment can proceed. An unreadable or contradictory item needs the same treatment.',
        ],
      },
      {
        heading: 'Document matrix: what each item proves',
        body: [
          'The matrix is a planning tool. The exact pack depends on the product, process, destination and buyer route; no row should be treated as universally mandatory.',
        ],
        table: {
          head: ['Document', 'Issuer', 'What it proves', 'What it does not prove', 'When to ask'],
          rows: [
            ['Business licence and legal-entity record', 'Registration authority; verify the public record', 'Registered seller identity, status and business scope', 'Product conformity, export eligibility or destination approval', 'Before quotation becomes an offer'],
            ['TDS', 'Seller or producer', 'Intended product description and typical properties', 'A controlled limit, lot result or future performance', 'Before sample selection'],
            ['Specification', 'Buyer and seller, or supplier draft', 'Identity, values, methods, units, basis, limits and version', 'That a delivered lot conformed', 'Before sample approval and order'],
            ['Lot COA', 'Laboratory or supplier', 'Results for a named lot or sample under stated methods', 'Whole-lot uniformity or market approval', 'For the sample and each release lot'],
            ['Licence or registration scope', 'Authority named on the document', 'Site, activity or product scope, subject to verification', 'Coverage of every product or destination, or that every route requires it', 'When claimed for this product and route'],
            ['Origin certificate', 'Certificate issuer', 'Origin declaration within the certificate’s scope', 'Quality, safety, ownership or importer acceptance', 'When the buyer or destination asks'],
            ['Packing list', 'Seller or forwarder', 'Package count, net and gross quantity, marks and shipment identity', 'Specification conformity or arrival condition', 'Before shipment and on arrival'],
            ['Destination documents', 'Competent authority, importer or inspector', 'Condition, declaration or clearance status within scope', 'Automatic entry from a Chinese-side document', 'After use and destination are known'],
          ],
        },
      },
      {
        heading: 'Same identity across quotation, specification, COA and packing list',
        body: [
          'Compare the four documents field by field. A product alias can be legitimate when explained in writing; an undocumented alias breaks the chain between what was quoted and what was tested or shipped.',
        ],
        table: {
          head: ['Identity field', 'Quotation', 'Specification', 'COA', 'Packing list'],
          rows: [
            ['Legal seller', 'Entity issuing the offer', 'Entity agreeing the limits', 'Entity or laboratory issuing results', 'Entity named as shipper or seller'],
            ['Product name and form', 'Exact trade name and physical form', 'Product identity and process route', 'Same identity as the tested sample', 'Same name printed on the pack and marks'],
            ['Process or grade', 'Declared route, grade and oil status', 'Defined route or grade basis', 'Method and sample context', 'Optional description consistent with the order'],
            ['Specification version', 'Version or date referenced', 'Controlled version and revision', 'Version, method or acceptance reference', 'Reference to order or specification where used'],
            ['Lot or sample ID', 'Not expected at quotation stage', 'Lot field defined, not assigned in advance', 'Unique lot or sample ID', 'Same lot ID on packs and list'],
            ['Quantity and pack', 'Pack basis and order increment', 'Net weight and basis of values', 'Sample or lot size', 'Package count and net/gross weight'],
            ['Date and destination', 'Offer date and named destination', 'Issue date and intended use', 'Sampling and report dates', 'Shipment date and final destination'],
          ],
        },
      },
      {
        heading: 'Document request email and checklist structure',
        body: [
          'Use a short written request with a numbered response. The aim is a traceable exchange, not a form. A plain email keeps the supplier’s answers connected to the request.',
        ],
        bullets: [
          'Subject: product identity, intended use, destination and “document pack request”.',
          'Opening: state the material, process route, application and any known quantity range. Do not ask for a price before the identity is clear.',
          'Numbered request: legal entity and business-licence record; TDS; controlled specification or draft with version; sample or lot COA; licence or registration scope if claimed; packing proposal; and destination documents required by the buyer’s route.',
          'For each file: ask for issuer, date, version, product, lot and validity, and whether it is final, draft or unavailable.',
          'Ask for a single document index and a named contact who can explain technical differences. Request the source of any product name used in more than one form.',
          'Close with the decision the documents support: sample selection, supplier approval, purchase order or shipment release. Ask which points remain open.',
        ],
      },
      {
        heading: 'What a document pack cannot settle',
        body: [
          'Documents can establish identity, stated scope and reported results. They do not replace a representative sample, a process review, a trial in the buyer’s application or a check of destination requirements. They also do not make a commercial offer: MOQ, packaging, lead time, Incoterms, payment and inspection still need to be agreed.',
          'Keep the index, the files and the issue log under the same version control as the specification. When a document is replaced, record why and which decision it changes. A pack that cannot show its own history is difficult to rely on later.',
        ],
        links: [
          { label: 'Check the certifications page', href: '/en/certifications/' },
          { label: 'Review the export-supply process', href: '/en/export-supply/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Should the supplier send a COA with the quotation?',
        a: 'Ask for a sample or recent lot COA to understand the reporting format, but do not treat it as a guarantee for the future order. The final COA should identify the actual lot and methods.',
      },
      {
        q: 'What if the product name differs between documents?',
        a: 'Ask for a written mapping to one controlled product identity. If the seller, process form, specification version or lot cannot be linked, keep the issue open.',
      },
      {
        q: 'Are origin and destination documents always required?',
        a: 'No universal rule applies. Confirm the requirement for the product, route and destination with the responsible commercial, customs or importing parties.',
      },
    ],
    related: [
      'china-flaxseed-sourcing-guide',
      'china-flaxseed-supplier-checklist',
      'flaxseed-moq-packaging-lead-time',
    ],
    relatedProducts: ['brown-flaxseed', 'flaxseed-powder-80-mesh'],
    pillar: 'flaxseed-sourcing',
    order: 2,
    sources: [SOURCE_GSXT, SOURCE_MOFCOM, SOURCE_GACC, SOURCE_FLAXSEED, SOURCE_AAFCO],
  },

  'flaxseed-factory-audit-questions': {
    slug: 'flaxseed-factory-audit-questions',
    title: 'Flaxseed Factory Audit Questions',
    description:
      'Audit a flaxseed factory through receiving, cleaning, dehulling, milling, sieving, metal detection, packing, warehouse records and retained samples.',
    h1: 'Flaxseed factory audit questions',
    eyebrow: 'Sourcing chapter',
    intro:
      'A useful flaxseed factory audit follows material and records through the plant. It does not stop at the equipment list. The goal is to test whether the supplier can explain the quoted identity, show how controls are performed and trace a lot from receiving to dispatch and retained sample.',
    sections: [
      {
        heading: 'Set the audit route before the questions',
        body: [
          'Agree the product identity, production route, sites involved and records to be sampled before the visit. Ask for the current process flow and the lot code convention. If dehulling, pressing, extraction, milling or packing is performed by another party, include that site or exclude the claim from scope.',
        ],
      },
      {
        heading: 'Walk-through sequence and questions',
        body: [
          'Use the route below as a prompt sheet. At each stop, ask to see the record that would still support the answer after the tour has ended.',
        ],
        table: {
          head: ['Stage', 'What to observe and ask', 'Record that supports the answer'],
          rows: [
            ['Receiving', 'How incoming seed is identified, sampled, accepted, held or rejected; how lots and status are separated', 'Receiving inspection, supplier lot, sampling record, rejection and storage status'],
            ['Cleaning', 'Which screens, magnets, aspiration and sanitation steps are used; how magnets and screens are checked and cleaned', 'Cleaning log, magnet inspection, screen check and nonconformance record'],
            ['Dehulling', 'Which hull and kernel fractions are produced; how separation is set and verified; where off-spec material goes', 'Line settings, fraction check, yield or balance record and changeover record'],
            ['Milling or pressing', 'Which line makes the quoted product; what temperature, residence or maintenance controls apply; how another product is cleared', 'Batch record, equipment ID, temperature record, line clearance and maintenance log'],
            ['Sieving', 'Which screens and aperture are declared; how integrity and oversize material are checked', 'Sieve inspection, screen identification, oversize disposition and batch linkage'],
            ['Metal detection', 'Which detector is used; how test pieces, reject mechanism and failed tests are handled', 'Detector test log, reject confirmation and corrective action'],
            ['Packing', 'Which liner, closure, net weight, label and lot code apply; how the first and last pack are checked', 'Packing record, weight check, label verification, seal check and lot reconciliation'],
            ['Warehouse', 'How status, pest control, temperature or humidity, stock rotation and damaged packs are controlled', 'Stock record, status label, pest log, environmental record and dispatch note'],
            ['Retained samples', 'Where samples are kept, how they link to a lot and what happens when the retention period ends', 'Sample register, lot cross-reference, storage condition and disposal record'],
          ],
        },
      },
      {
        heading: 'Record, tour or sales statement?',
        body: [
          'A sales statement is a lead to verify. A tour observation is stronger because it can show current practice, but it is still a point-in-time view. A record carries more weight when it is dated, attributable, linked to the same lot and supported by corrective action. None of these is self-authenticating; inconsistencies between them are the reason to keep asking.',
        ],
        table: {
          head: ['Question', 'Sales statement', 'Tour or video', 'Record to request'],
          rows: [
            ['Who controls this site and line?', '“This is our factory.”', 'Signage, equipment and staff presence', 'Legal-entity and site records; named process owner'],
            ['Was this lot made here?', '“Yes, all product is ours.”', 'A line running a similar material', 'Batch record linking product, date, line and lot code'],
            ['Was the metal detector tested?', '“It is checked every day.”', 'A detector installed on the line', 'Dated test record, test pieces, reject verification and failed-test response'],
            ['Was the screen intact?', '“We inspect it.”', 'A screen mounted in the equipment', 'Sieve inspection, line clearance and disposition of oversize material'],
            ['Where is the retained sample?', '“We keep samples.”', 'A sample shelf or room', 'Sample register, lot ID, storage log and custodian'],
          ],
        },
      },
      {
        heading: 'Do not over-read a photo or video',
        body: [
          'A photograph can show that a building, bag or machine exists. A short video can show a sequence, but it does not show how often a control is performed, whether the detector rejected a test pack, whether the screen was damaged or which lot was running. Edited clips and generic factory footage are illustrations, not audit evidence.',
          'If a remote review is necessary, ask for a live or unedited sequence tied to the named product, with equipment identifiers and dates in view. Then cross-check the visual material against batch, cleaning, detector and packing records. A supplier’s refusal to share proprietary detail should be handled as a scoped limitation, not filled by assumption.',
        ],
      },
      {
        heading: 'Turn observations into a close-out record',
        body: [
          'Record each finding against a clause, process step or lot. Separate a critical gap, such as an untraceable lot, from a documentation improvement. Agree who will close it, what evidence will close it and whether a sample, order or shipment must wait. Re-audit a change in site, line, process, packing or subcontractor when it affects the approved scope.',
        ],
        links: [
          { label: 'Review the DINWEYS factory page', href: '/en/factory/' },
          { label: 'Review manufacturing and quality', href: '/en/manufacturing-quality/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can a remote factory audit be useful?',
        a: 'Yes, if scope and evidence are agreed in advance. Live walk-through, document sharing and lot reconciliation can answer part of the question, but they do not show everything an on-site visit can show.',
      },
      {
        q: 'Should the buyer inspect every production step?',
        a: 'Focus on the steps that create the quoted identity and control its highest risks. The route should still connect receiving, processing, packing and traceability.',
      },
      {
        q: 'Does a certification replace a factory audit?',
        a: 'No. A certificate has an issuer, site, product and activity scope. Check that scope and still review the evidence for the product and lot being purchased.',
      },
    ],
    related: [
      'china-flaxseed-sourcing-guide',
      'china-flaxseed-supplier-checklist',
      'flaxseed-supplier-document-pack',
      'flaxseed-moq-packaging-lead-time',
    ],
    relatedProducts: ['flaxseed-powder-80-mesh', 'flaxseed-oil'],
    pillar: 'flaxseed-sourcing',
    order: 3,
    sources: [SOURCE_HACCP, SOURCE_FLAXSEED, SOURCE_MOA, SOURCE_GACC],
  },

  'flaxseed-moq-packaging-lead-time': {
    slug: 'flaxseed-moq-packaging-lead-time',
    title: 'Flaxseed MOQ, Packaging and Lead Time',
    description:
      'Compare flaxseed MOQ, packaging and lead time as commercial questions, including pack handling arithmetic, Incoterms, inspection and change control.',
    h1: 'Flaxseed MOQ, packaging and lead time',
    eyebrow: 'Sourcing chapter',
    intro:
      'MOQ, packaging and lead time are usually quoted as three short answers. In practice they are one commercial system. The order quantity constrains the pack, the pack changes handling and container fill, and both affect the schedule and the documents required for shipment.',
    sections: [
      {
        heading: 'Quick answer: write the basis beside every number',
        body: [
          'A useful quotation identifies the unit, the pack, the quantity increment, the lead-time trigger and the delivery rule. Without those fields, a quantity, a pack and a delivery period are not terms that two suppliers can be compared on. This article deliberately gives no fixed MOQ, price or lead time.',
        ],
      },
      {
        heading: 'Commercial terms to confirm',
        body: [
          'Use the table as a question set. The answer belongs in the quotation, contract or order acknowledgement, with any assumptions written down.',
        ],
        table: {
          head: ['Term', 'Question to confirm', 'What else changes'],
          rows: [
            ['MOQ', 'Is the minimum for a trial, a production batch, a pallet, a container or a recurring order? What increments are allowed?', 'Pack count, test cost, inventory and the buyer’s ability to trial the product'],
            ['Pack format', 'What net weight, material, liner, closure, label and pallet pattern are offered?', 'Handling, barrier, rework, packaging waste and who can safely lift a unit'],
            ['Pallet and container', 'How many packs per pallet, what dimensions and weight apply, and what is assumed about container fill?', 'Freight utilisation, loading time, damage risk and destination unloading'],
            ['Production lead time', 'When does the clock start: order, deposit, artwork approval, material release or another trigger?', 'Production scheduling, raw-material availability and the approvals that pause the clock'],
            ['Sample lead time', 'Is the sample from stock or produced? Does it include testing and document preparation?', 'Technical evaluation, approval sequence and the start of the production order'],
            ['Incoterms', 'Which rule, version and named place apply, and how are costs, tasks and risk transferred?', 'Freight, insurance, export tasks, import clearance and the point of delivery'],
            ['Payment', 'Which milestone, currency, document set and bank-charge basis apply?', 'Cash flow, document release and when the shipment can be arranged'],
            ['Inspection', 'Who samples, who tests, where, when, by which rule, and who pays for a retest?', 'Release timing, retained samples, dispute route and documentation'],
            ['Change control', 'What notice and revalidation are required before changing material, process, site, subcontractor, pack or specification?', 'Product identity, approval status, test plan, inventory and downstream documents'],
          ],
        },
      },
      {
        heading: 'Illustrative arithmetic for pack handling',
        body: [
          'The table below compares two hypothetical 1,000 kg order scenarios. It uses invented handling units to show arithmetic only. The units are not currency, DINWEYS prices, market rates, freight quotes or benchmarks. The purpose is to show why pack count belongs in a total-cost comparison.',
        ],
        table: {
          head: ['Illustrative line', '25 kg packs', '50 kg packs', 'Arithmetic', 'What to verify'],
          rows: [
            ['Primary packs', '40', '20', '1,000 kg ÷ pack size', 'Actual net weight and order tolerance'],
            ['Label applications', '40', '20', 'One label per pack', 'Whether labels are applied by supplier or buyer'],
            ['Pallet positions', '2', '1', '20 packs per pallet in this example', 'Pallet pattern, height, weight and stability'],
            ['Freight handling steps', '4', '2', 'Two moves per pallet position', 'Loading method, container fill and receiving equipment'],
            ['Illustrative handling total', '86 units', '43 units', '40 + 40 + 2 + 4 versus 20 + 20 + 1 + 2', 'Do not read the total as money or a full cost'],
          ],
        },
        links: [
          { label: 'Review packaging and logistics', href: '/en/packaging-logistics/' },
          { label: 'Review export supply', href: '/en/export-supply/' },
        ],
      },
      {
        heading: 'What changes the lead time',
        body: [
          'Lead time is a schedule narrative, not only a duration. Ask the supplier to identify the events that can move the completion or shipment date and the evidence the buyer will receive at each milestone.',
        ],
        bullets: [
          'Raw material: available stock, harvest or supplier delivery, specification fit and incoming release.',
          'Schedule: production queue, line changeover, maintenance, batch size and competing orders.',
          'Packaging: bag or liner availability, artwork approval, pallet pattern and first-article check.',
          'Testing: sampling point, laboratory queue, retest rule and release authority.',
          'Documents: specification approval, COA, origin or destination papers, inspection and shipping instructions.',
          'Port and route: booking, vessel or truck space, consolidation, customs process and destination clearance.',
          'Buyer approvals: sample sign-off, label approval, payment milestone and inspection acceptance.',
        ],
      },
      {
        heading: 'Make change control part of the commercial term',
        body: [
          'The specification should identify a version, and the purchase order should say which version it accepts. If the supplier changes a raw-material source, process, site, pack or testing method, the buyer needs notice and a documented decision before the next lot is released. Agree what counts as a material change and what evidence resets the approval.',
          'A low headline MOQ or a short quoted lead time is not useful if it hides a pack change, an unapproved substitute or an unstated inspection step. Put the total obligation into the comparison, including the work that moves to the buyer’s warehouse or production line.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Does a larger MOQ always reduce the unit price?',
        a: 'No universal answer exists. A larger order may spread setup or document work, but it can also increase inventory, handling, testing and obsolescence risk. Compare the full basis, not only a headline unit price.',
      },
      {
        q: 'Is the shortest sample lead time always best?',
        a: 'No. A fast sample may be stock material or lack the production route and documents the buyer needs. Sample relevance and traceability matter as much as speed.',
      },
      {
        q: 'Can a supplier guarantee a fixed lead time?',
        a: 'The parties can agree a schedule, trigger and remedies, but they should identify dependencies and exclusions. This page does not set a universal duration or promise.',
      },
    ],
    related: [
      'china-flaxseed-sourcing-guide',
      'flaxseed-supplier-document-pack',
      'flaxseed-factory-audit-questions',
    ],
    relatedProducts: ['brown-flaxseed', 'flaxseed-cake'],
    pillar: 'flaxseed-sourcing',
    order: 4,
    sources: [SOURCE_MOFCOM, SOURCE_GACC, SOURCE_MOA, SOURCE_FLAXSEED],
  },
};
