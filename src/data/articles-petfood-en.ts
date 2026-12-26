import type { ArticleContent } from './types';

const SOURCE_AAFCO = {
  label: 'AAFCO — Ingredient definitions',
  href: 'https://www.aafco.org/',
};
const SOURCE_FDA = {
  label: 'FDA — Animal food and pet food',
  href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds',
};
const SOURCE_FDA_LABEL = {
  label: 'FDA — Animal food labeling and pet food claims',
  href: 'https://www.fda.gov/animal-veterinary/animal-foods-feeds/animal-food-labeling-and-pet-food-claims',
};
const SOURCE_FEDIAF = {
  label: 'FEDIAF — Nutritional guidelines',
  href: 'https://europeanpetfood.org/self-regulation/nutritional-guidelines/',
};
const SOURCE_MOA = {
  label: 'MOA — Feed ingredient catalogue',
  href: 'https://www.moa.gov.cn/ztzl/sqxzjcgs/xzjcbz/202506/t20250630_6475262.htm',
};
const SOURCE_GB13078 = {
  label: 'SAMR/openstd — GB 13078-2017 Feed hygiene (verify current version)',
  href: 'https://openstd.samr.gov.cn/bzgk/std/newGbInfo?hcno=9E5467EA1922E8342AF5F180319F34A0',
};

export const PETFOOD_ARTICLES_EN: Record<string, ArticleContent> = {
  'flaxseed-for-pet-food-guide': {
    slug: 'flaxseed-for-pet-food-guide',
    title: 'Flaxseed for Pet Food: A Formulation Guide',
    description:
      'Choose ground, defatted, oil or fiber-rich flaxseed for pet food by nutritional role, process stage, stability, label and measured trial response.',
    h1: 'Flaxseed for pet food: a formulation guide',
    eyebrow: 'Pillar guide',
    intro:
      'Flaxseed enters pet food in several forms, and each form changes the formula for a different reason. A useful decision connects the nutrient role to the process, the package, the ingredient declaration and a measured trial, rather than starting from the statement that flaxseed is a healthy ingredient.',
    sections: [
      {
        heading: 'Quick answer: choose the form by function',
        body: [
          'Ground full-fat flaxseed brings oil, protein, fiber and bulk in one ingredient. Defatted meal concentrates the non-oil fraction and reduces the oil load. Flaxseed oil is a concentrated oil carrier with little fiber or protein, while hulls or fiber-rich fractions provide a different physical and analytical contribution.',
          'The same word “flaxseed” on two formulas can therefore mean different nutrient inputs, different dust and flow behavior, and different label consequences. Define the form, process route and specification before the nutrition team fixes a target.',
          'The final choice belongs inside the complete diet. No single ingredient decision proves nutritional adequacy, palatability or animal response.',
        ],
      },
      {
        heading: 'Forms and what they contribute to a formula',
        body: [
          'The following table is a formulation map, not a ranking. Actual protein, fat, fiber and moisture values depend on the seed, process and analytical basis, and must come from the supplier specification and lot data.',
        ],
        table: {
          head: ['Form', 'Potential formulation role', 'Process and handling questions', 'Label and specification questions'],
          rows: [
            ['Ground full-fat flaxseed', 'Combines seed oil, protein, fiber and bulk in a single ingredient', 'Particle size, dust, flow, mixing, oxidation exposure and heat history', 'Is the ingredient name consistent with the ground whole seed and its treatment?'],
            ['Defatted flaxseed meal', 'Adds a more concentrated protein and fiber fraction with less residual oil', 'Dust, water absorption, segregation, residual-oil target and extraction route', 'Does the declared identity distinguish mechanical pressing from additional defatting?'],
            ['Flaxseed oil', 'Adds an oil stream with a defined fatty-acid profile, including ALA', 'Dosing, coating uniformity, oxygen and light exposure, package and storage', 'Is the oil grade and treatment described consistently in the formula and label?'],
            ['Hulls or fiber-rich fractions', 'Adds a fiber-rich physical fraction with a different particle profile', 'Water holding, bulk density, texture, color and effect on extrusion', 'Is the fraction separated, milled or blended, and what fiber basis is declared?'],
            ['Blends or premixes', 'Combines forms for dosing or handling convenience', 'Segregation, homogeneity, carrier identity and storage of the blend', 'Does the label declare each flaxseed-derived ingredient correctly?'],
          ],
        },
      },
      {
        heading: 'ALA and formulation: context, not a benefit claim',
        body: [
          'Alpha-linolenic acid (ALA) is an 18-carbon omega-3 fatty acid present in flaxseed oil. It is chemically distinct from eicosapentaenoic acid (EPA) and docosahexaenoic acid (DHA). Adding an ALA-rich ingredient does not make the formula an EPA or DHA source, and this page does not treat ALA as a direct replacement for either.',
          'The nutrient target belongs to the nutrition team, which must account for the complete diet, species, life stage, energy density, other ingredients and the applicable nutrient profile or regulatory framework. The supplier’s role is to state the fatty-acid result, method, basis and lot identity clearly enough for that review.',
          'Do not translate an ALA contribution into a therapeutic claim, a skin or coat promise, a joint claim or a statement about disease. Formulation decisions should remain nutrient- and evidence-based, not built from a single marketing sentence.',
        ],
      },
      {
        heading: 'Process effects across dry, baked and wet systems',
        body: [
          'The same ingredient can behave differently in a dry blend, an extruded kibble, a coated kibble, a baked treat or a wet system. Heat, moisture, shear, residence time, mixing order and oxygen exposure all form part of the process history. The practical task is to measure the effect in the actual line rather than assume that a bench result will transfer.',
        ],
        table: {
          head: ['Process route', 'Form considerations', 'What to record'],
          rows: [
            ['Dry blending', 'Dust, flow, segregation, mixing time and uniform distribution', 'Addition point, mixing time, sample locations and blend uniformity'],
            ['Extrusion', 'Moisture uptake, bulk, color, texture, heat and residence time', 'Feed rate, moisture, temperature, screw or throughput settings and finished-product response'],
            ['Coating', 'Oil distribution, coverage, stickiness, oxidation exposure and package contact', 'Oil or ingredient rate, coating stage, temperature, mixing and sampling point'],
            ['Baking', 'Heat distribution, surface color, moisture loss and possible loss of volatile material', 'Recipe order, temperature, time, cooling and finished-product measurements'],
            ['Wet systems', 'Dispersion, emulsion or suspension, water activity, retort heat and texture', 'Mixing sequence, particle behavior, thermal process and measured finished texture'],
          ],
        },
      },
      {
        heading: 'Inclusion and trial design: no universal dose',
        body: [
          'There is no universal flaxseed inclusion rate for pet food. The planned rate depends on the form, nutrient contribution, space in the formula, process capability and the nutrition team’s target. A trial should test that planned rate in a representative base formula and compare it with an appropriate control.',
          'Record palatability, stool quality and process response only as measured outcomes. “Measured” means a defined method, observation period, scoring scale or intake record, not a promise that the ingredient will improve those outcomes. If a result is inconclusive or negative, keep it with the trial record.',
        ],
        table: {
          head: ['Trial field', 'What to record', 'Why it matters'],
          rows: [
            ['Form and specification', 'Ingredient identity, supplier lot, analytical values and method basis', 'Makes the test traceable to a purchasable material'],
            ['Planned addition', 'Target rate, actual weighed rate and formula stage', 'Separates formulation intent from what the line actually ran'],
            ['Process setting', 'Line, temperature, moisture, mixing, pressure and residence time', 'Links ingredient behavior to the process history'],
            ['Palatability', 'Protocol, consumption or preference measure, duration and sample group', 'Records what was observed without implying a guaranteed response'],
            ['Stool observations', 'Defined consistency or quality scale, timing, group and handling of missing data', 'Produces a comparable observation rather than an anecdote'],
            ['Finished-product checks', 'Appearance, texture, moisture, oxidation indicators and package condition as applicable', 'Shows whether the trial material met the product specification'],
          ],
        },
      },
      {
        heading: 'Label and regulatory context',
        body: [
          'AAFCO publishes model ingredient definitions and nutrient profiles that are adopted or adapted through state and national systems; AAFCO itself is not a product approval agency. The U.S. Food and Drug Administration regulates animal food and pet food within its scope, while state feed control authorities may also apply requirements. FEDIAF nutritional guidelines provide European context, and national rules still control the actual product.',
          'For China, the Ministry of Agriculture and Rural Affairs feed ingredient catalogue and GB 13078 feed hygiene standard are relevant references for the intended feed use. None of these links is a substitute for checking the destination, ingredient name, product form, species, label wording and current legal text.',
          'A source reference is not an agency endorsement or product approval. The formulator and brand owner still need to confirm the allowed ingredient identity (including any required processing statement), the label declaration and the destination requirements before launch.',
        ],
        bullets: [
          'Does the destination recognize the specific flaxseed form and any required treatment or naming convention?',
          'Does the label name match the actual ingredient and its process route?',
          'Are species and life-stage claims supported by the complete diet and applicable rules?',
          'Have translation, ingredient order and any front-of-pack statement been reviewed together?',
        ],
      },
      {
        heading: 'Supplier questions',
        body: ['Ask for answers that can be attached to the sample, specification and lot record.'],
        bullets: [
          'What is the exact form and process route: ground full-fat, expeller-pressed meal, defatted meal, oil, hulls or a blend?',
          'Which analytical values are typical, which are specified and which belong to the lot COA?',
          'What methods and as-is or dry-matter bases are used for fat, protein, fiber and moisture?',
          'What particle-size, bulk-density or flow data are available for the proposed process?',
          'How are oxygen, light, heat and moisture controlled from processing to packing?',
          'Which allergens, contaminants, process residues and destination rules apply to the intended use?',
          'What production-style sample and lot-linked documents can support a trial?',
          'What changes would require a new specification or customer approval?',
        ],
      },
      {
        heading: 'What this page does not claim',
        body: [
          'This page does not provide veterinary advice, diagnose or treat disease, recommend a universal inclusion rate, guarantee palatability or stool results, or promise a health outcome. It does not establish nutritional adequacy for a species or life stage.',
          'A formulation trial can show what happened under defined conditions. It cannot prove that every future batch, process line or animal group will respond in the same way. Product-specific nutrition, regulatory and quality review remains necessary.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Which flaxseed form is best for pet food?',
        a: 'The form should follow the nutritional role and process. Ground full-fat, defatted meal, oil and fiber-rich fractions contribute differently and need separate specifications.',
      },
      {
        q: 'Can ALA replace EPA or DHA?',
        a: 'They are different fatty acids. This page does not treat ALA as a direct replacement for EPA or DHA; the complete diet and nutrient targets belong to the nutrition team.',
      },
      {
        q: 'Is AAFCO approval required?',
        a: 'AAFCO is not a product approval agency. It publishes model definitions and nutrient profiles that jurisdictions may adopt or adapt; the destination rules still control.',
      },
    ],
    related: ['flaxseed-in-dog-food-formulation', 'flaxseed-in-cat-food-formulation', 'flaxseed-oil-vs-ground-flaxseed-in-pet-food', 'flaxseed-fiber-in-pet-food'],
    relatedProducts: ['flaxseed-powder-80-mesh', 'flaxseed-oil', 'full-fat-flaxseed-powder'],
    pillar: 'flaxseed-pet-food',
    order: 0,
    sources: [SOURCE_AAFCO, SOURCE_FDA, SOURCE_FDA_LABEL, SOURCE_FEDIAF, SOURCE_MOA, SOURCE_GB13078],
  },

  'flaxseed-in-dog-food-formulation': {
    slug: 'flaxseed-in-dog-food-formulation',
    title: 'Flaxseed in Dog Food Formulation',
    description:
      'Compare flaxseed forms for dog food, review ALA and nutrient context, extrusion or coating effects, and keep a measured formulation trial record.',
    h1: 'Flaxseed in dog food formulation',
    eyebrow: 'Dog food',
    intro:
      'Dog food formulas may use flaxseed for oil, protein, fiber or handling reasons, but those are not the same purchase. The useful choice starts with the role in the complete diet and ends with a trial record from the actual process.',
    sections: [
      {
        heading: 'Start with the role in the formula',
        body: [
          'Ground full-fat flaxseed can supply oil, protein, fiber and bulk together. Defatted meal increases the non-oil fraction, oil supplies a concentrated lipid stream, and hulls or fiber-rich fractions change the physical fiber contribution. None is a drop-in substitute for another at the same rate.',
          'The nutrition team should set the target before procurement. The supplier then needs to describe the form, analytical basis, process history and lot evidence for that target.',
        ],
      },
      {
        heading: 'Form-choice table',
        body: ['This table is a comparison framework. Actual nutrient values and allowable claims depend on the product, complete diet and destination.'],
        table: {
          head: ['Form', 'Role in the formula', 'Process considerations', 'Label questions'],
          rows: [
            ['Ground full-fat flaxseed', 'Oil, protein, fiber and bulk from one ingredient', 'Dust, flow, segregation, oxidation exposure and heat history', 'Does the declared ingredient name reflect ground whole seed and its treatment?'],
            ['Defatted meal', 'More concentrated protein and fiber with less residual oil', 'Dust, water absorption, mixing and extraction route', 'Is the difference between pressing and additional defatting clear?'],
            ['Flaxseed oil', 'Concentrated oil stream for a formula fat target', 'Dosing accuracy, coating coverage, oxygen and light protection', 'Is the oil grade, treatment and declaration consistent with use?'],
            ['Hulls or fiber-rich fraction', 'fiber-rich bulk and texture contribution', 'Water holding, color, bulk density and extrusion behavior', 'Is the separated fraction clearly named and specified?'],
          ],
        },
        links: [
          { label: 'Full-fat flaxseed powder for combined oil, protein and fiber', href: '/en/products/full-fat-flaxseed-powder/' },
          { label: '80 mesh full-fat flaxseed powder for dry blends', href: '/en/products/flaxseed-powder-80-mesh/' },
          { label: 'Flaxseed oil for coating and liquid dosing', href: '/en/products/flaxseed-oil/' },
          { label: 'Defatted flaxseed powder for a lower-residual-oil brief', href: '/en/products/defatted-flaxseed-powder/' },
        ],
      },
      {
        heading: 'ALA and nutrient context',
        body: [
          'Flaxseed oil contains alpha-linolenic acid (ALA), an omega-3 fatty acid that is distinct from EPA and DHA. The presence of ALA in a formula does not automatically establish the total omega-3 contribution, the adequacy of the diet or a health benefit. Those questions belong to the complete nutrient review.',
          'Use the supplier’s fatty-acid result, method and basis when calculating the formula. The nutrition team should decide whether the target and the rest of the diet fit the intended species, life stage and applicable nutrient profile.',
          'Ask whether the reported ALA value is a specification limit or one lot result, and how the oil was protected before sampling. A formula calculation built on a typical value still needs a release rule for incoming lots, so the declared nutrient contribution does not drift between deliveries.',
        ],
      },
      {
        heading: 'Extrusion, dry blending and coating',
        body: [
          'In dry blending, the main concerns are dust, flow, segregation and obtaining a representative sample. In extrusion, moisture uptake, bulk, color, texture and residence time may change the finished product. In coating, oil distribution and oxygen exposure become central, especially for oil-bearing forms.',
          'Run the chosen form at the intended addition point and record the settings. A bench mix cannot answer whether the powder bridges in a feeder or whether the oil coats evenly in the actual drum. Compare a control and test formula made from the same base where possible.',
          'If the ingredient is added before extrusion, check how feeder variability and water addition affect the final dose. If it is coated after extrusion, measure coating uniformity across the batch rather than assuming that a calculated oil addition reached every kibble.',
        ],
      },
      {
        heading: 'Trial record: measured, not promised',
        body: [
          'There is no universal dog-food inclusion rate. Use the nutrition team’s planned rate, record what was actually added and define how palatability, stool and process response will be observed. A trial report should distinguish measured observations from interpretation.',
          'Interpret the record against the control rather than against a desired story. A difference in intake, stool score or texture may be too small to distinguish from normal batch variation, and a single trial cannot establish a guaranteed response. Record the uncertainty and decide whether another run is needed.',
        ],
        table: {
          head: ['Trial record', 'Entry'],
          rows: [
            ['Form and lot', 'Ingredient identity, supplier, lot code and specification version'],
            ['Addition rate', 'Planned rate, weighed actual rate and formula stage'],
            ['Process stage', 'Dry blend, extrusion, coating or other stage; temperature, moisture and time as applicable'],
            ['Palatability observation', 'Protocol, consumption or preference measure, duration and group'],
            ['Stool observation', 'Defined scoring method, timing, group and missing-data handling'],
            ['Finished product', 'Appearance, texture, moisture, oxidation indicators and package checks as applicable'],
          ],
        },
      },
      {
        heading: 'Label and destination checks',
        body: [
          'Ingredient naming and permitted claims depend on the destination. Check the applicable AAFCO model definition as adopted locally, FDA labelling material for the United States, FEDIAF guidance for the European context, or the Chinese feed catalogue where that is the intended route. A general source is a starting point, not a destination approval.',
          'Keep the actual ingredient form, species, life-stage statement, translation and complete diet review aligned. A formula change from ground seed to oil, or from full-fat to defatted meal, is a label and specification change even if the short ingredient name looks similar.',
        ],
      },
      {
        heading: 'Possible situation: two dog-food quotes, two different ingredients',
        body: [
          'Illustrative situation, not a real customer case. A dry dog-food team is developing a new adult kibble and receives two offers both labelled “flaxseed”. One supplier offers an unnamed ground seed with no declared particle size or process route; the other offers a full-fat 80 mesh powder with a written process route, internal control specification and lot records. A third supplier proposes flaxseed oil for coating.',
          'The team has not fixed the role of flaxseed in the formula. Operations likes the powder because the line already has a dry-dosing point. Sales wants an “omega-3” message. Procurement compares price per kilogram. If the team tests all three offers at once, a change in intake, stool or texture cannot be attributed to a form, a supplier or a process stage.',
          'The useful first move is to separate identity from performance. The nutrition team defines whether the formula needs oil, protein, fiber and bulk together, a concentrated oil stream, a lower-residual-oil powder or a fiber-rich fraction. Procurement then asks each supplier to name the form and route, state analytical bases and attach a lot record. Only forms that fit the role go to a trial.',
          'A practical trial would keep the base formula fixed, compare the current ingredient with one declared test form, and record the planned rate, weighed rate, addition point, temperature and moisture where relevant. Palatability, stool observations and finished-product texture should use defined methods. A single favorable photograph or an informal comment is not a result.',
          'In this situation, our recommendation is to start with the full-fat 80 mesh powder when the formula needs the combined seed contribution and the line can control dust and flow; test oil only when the role is a concentrated fat stream and dosing or coating is under control; ask for a defatted powder only when the brief explicitly requires lower residual oil. If a supplier cannot name the form, process route, analytical basis and lot, we would pause rather than “test anyway”.',
        ],
        table: {
          head: ['Decision point', 'What we would do', 'What it does not prove'],
          rows: [
            ['Formula role', 'Ask nutrition to define oil-only, combined oil/protein/fiber/bulk, lower residual oil or fiber/texture role before sampling', 'A defined role is a trial target, not proof that the complete diet is adequate'],
            ['Supplier identity', 'Require form, process route, mesh or fraction, analytical basis and lot code in writing', 'A name such as “flaxseed meal” does not distinguish full-fat from cake-derived or defatted powder'],
            ['Trial design', 'Hold the base formula and process settings fixed; compare control and one test form at the nutrition team’s planned rate', 'One trial cannot predict every lot, line or dog group'],
            ['Observation', 'Use a stated intake/palatability protocol and a defined stool scale; keep refusals, missing data and process problems', 'A palatability or stool observation is not a health outcome or a label claim'],
            ['Scale-up', 'Confirm repeatable specification, packaging protection, lot COA and destination label wording before the next order', 'A successful small trial does not create a certificate, market approval or guaranteed performance'],
          ],
        },
        links: [
          { label: 'Read the pet-food formulation pillar', href: '/en/resources/flaxseed-for-pet-food-guide/' },
          { label: 'Continue with flaxseed fiber in pet food', href: '/en/resources/flaxseed-fiber-in-pet-food/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'How much flaxseed should a dog food contain?',
        a: 'This page does not set a universal rate. The nutrition team should determine the target from the complete diet, form, process and destination requirements, then test the planned rate.',
      },
      {
        q: 'Is flaxseed oil the same as whole ground flaxseed?',
        a: 'No. Oil contributes a concentrated lipid stream, while ground seed also brings protein, fiber, bulk and different handling exposure. Their label declarations and specifications differ.',
      },
      {
        q: 'Does extrusion remove every concern about oxidation?',
        a: 'No. Heat, moisture and oxygen exposure during extrusion and later coating or storage still require control and measurement.',
      },
    ],
    related: ['flaxseed-for-pet-food-guide', 'flaxseed-in-cat-food-formulation', 'flaxseed-oil-vs-ground-flaxseed-in-pet-food', 'flaxseed-fiber-in-pet-food'],
    relatedProducts: ['full-fat-flaxseed-powder', 'flaxseed-powder-80-mesh', 'flaxseed-oil', 'defatted-flaxseed-powder'],
    pillar: 'flaxseed-pet-food',
    order: 1,
    sources: [SOURCE_AAFCO, SOURCE_FDA, SOURCE_FEDIAF, SOURCE_MOA],
  },

  'flaxseed-in-cat-food-formulation': {
    slug: 'flaxseed-in-cat-food-formulation',
    title: 'Flaxseed in Cat Food Formulation',
    description:
      'Review flaxseed forms for cat food, species-specific nutrition, palatability and texture, dry or wet processing, and a measured trial record.',
    h1: 'Flaxseed in cat food formulation',
    eyebrow: 'Cat food',
    intro:
      'A cat-food formula cannot be treated as a dog formula with a different picture on the pack. Nutrient targets, accepted ingredients, texture, aroma and regulatory names can differ by species, life stage and market, so the flaxseed decision needs its own review.',
    sections: [
      {
        heading: 'Why cat formulation is not a copy of dog formulation',
        body: [
          'Cats have species-specific nutrient requirements and food preferences. The nutrition team must evaluate the complete diet, not isolate one ingredient as adequate or inadequate. A form that works well in a dog kibble may behave differently in a cat pate, mousse, gravy or small kibble.',
          'Palatability and texture can be especially important because a cat may reject a product that is nutritionally complete. That makes the process stage and the form part of the formulation question, not only a purchasing detail.',
        ],
      },
      {
        heading: 'Form-choice table',
        body: ['The form should follow a defined role. Nutrient values and statements must come from the actual specification, complete-diet calculation and destination rules.'],
        table: {
          head: ['Form', 'Potential role', 'Cat-food process considerations', 'Label questions'],
          rows: [
            ['Ground full-fat flaxseed', 'Combined oil, protein, fiber and bulk', 'Fine dust, dispersion, aroma, texture and oxidation exposure', 'Does the ingredient name and treatment match the declared form?'],
            ['Defatted meal', 'Less residual oil with a more concentrated non-oil fraction', 'Powderiness, water uptake, mouthfeel and mixing uniformity', 'Is the route clear enough to distinguish pressed from additionally defatted meal?'],
            ['Flaxseed oil', 'Concentrated oil stream for a formula fat target', 'Dosing, emulsion or coating, aroma, oxygen and light control', 'Is the oil grade and processing stated consistently?'],
            ['Hulls or fiber-rich fraction', 'fiber-rich bulk and texture modification', 'Water holding, grittiness, color and effect on loaf or kibble structure', 'Is the fraction separated and named distinctly from whole powder?'],
          ],
        },
        links: [
          { label: 'Full-fat flaxseed powder for oil, protein, fiber and bulk', href: '/en/products/full-fat-flaxseed-powder/' },
          { label: '80 mesh full-fat flaxseed powder for dry cat-food blends', href: '/en/products/flaxseed-powder-80-mesh/' },
          { label: 'Flaxseed oil for gravy, emulsion or coating routes', href: '/en/products/flaxseed-oil/' },
          { label: 'Milled hull powder for fiber and texture evaluation', href: '/en/products/flaxseed-hull-powder/' },
          { label: 'Defatted flaxseed powder for a lower-oil brief', href: '/en/products/defatted-flaxseed-powder/' },
        ],
      },
      {
        heading: 'Palatability, texture and dry or wet processes',
        body: [
          'In dry food, powder dust and uneven coating can change appearance and aroma before the cat eats. In wet food, water absorption, particle size, mixing order and retort exposure can change texture, syneresis or visible specks. Oil may disperse differently in a pate than in a gravy or a coated kibble.',
          'Assess the actual system. A small bench mix can screen compatibility, but it cannot predict filling, retort or pouch behavior. Use the planned process and compare the test with a control made from the same base formula.',
          'For a wet product, check whether the chosen form remains evenly dispersed through filling and heat treatment, and whether it changes the intended loaf, pate or shred structure. For dry food, inspect several positions in the batch for dust and coating variation before relying on a single grab sample.',
        ],
      },
      {
        heading: 'Claims to keep out of the formula',
        body: [
          'Do not convert an ingredient choice into a urinary, renal, digestive, skin, coat or other therapeutic claim. This page does not provide veterinary advice and does not state that flaxseed prevents or treats disease. A cat with a diagnosed condition needs professional veterinary management, not a general ingredient claim.',
          'Nutrient adequacy, feeding directions and any label statement require the complete diet, intended species and life stage, and the destination rules. A flaxseed specification cannot carry those conclusions by itself.',
        ],
      },
      {
        heading: 'Trial record for cats',
        body: [
          'There is no universal inclusion rate. The nutrition team should define the planned rate and the observations that matter. Palatability should be measured under a stated protocol, and stool or texture observations should use defined scales rather than informal descriptions.',
          'A refusal or a texture change is a valid trial result, not a failure to be explained away. Keep the actual addition rate, process stage and observation method with the outcome so the nutrition and operations teams can decide whether to change the form, the rate or the process.',
        ],
        table: {
          head: ['Trial record', 'Entry'],
          rows: [
            ['Form and lot', 'Ingredient identity, supplier lot, analytical basis and specification version'],
            ['Planned and actual rate', 'Target addition, weighed amount and formula stage'],
            ['Process', 'Dry, wet, coating, retort or other route; temperature, moisture, time and mixing'],
            ['Palatability', 'Protocol, intake or preference measure, duration, group and any refusal data'],
            ['Stool or texture', 'Defined observation method, timing, group and handling of missing data'],
            ['Finished product', 'Appearance, aroma, texture, moisture and package checks as applicable'],
          ],
        },
      },
      {
        heading: 'Supplier and specification questions',
        body: ['A cat-food trial needs a material that can be repeated, not only a sample that looked acceptable once.'],
        bullets: [
          'Which form and process route is actually supplied, and where is it made?',
          'Which analytical values, methods and bases are controlled for fat, protein, fiber and moisture?',
          'What particle size, bulk density and water-holding information are available?',
          'How are oxygen, light, heat and moisture controlled before packing?',
          'Which destination ingredient name and treatment statement apply to cat food?',
          'What lot documents and retained sample can accompany the trial?',
        ],
      },
      {
        heading: 'Possible situation: testing oil and powder in a wet cat-food system',
        body: [
          'Illustrative situation, not a real customer case. A wet cat-food team is reformulating a pate and a gravy and receives three samples: flaxseed oil, a full-fat ground powder and a milled hull powder. The team wants to compare them quickly in one bench mix before a plant trial.',
          'The first bench mix does not answer the real question. Oil can separate or coat unevenly in a gravy; powder can absorb water and alter loaf or pate texture; hull powder can add visible specks and grittiness. A cat’s refusal in a small panel is a signal about the test product, not proof that the ingredient is unsuitable in every formula.',
          'The team should name the role before testing again. If the formula needs a concentrated fat stream and the line can dose and disperse oil accurately, oil is the cleaner route to evaluate. If the formula needs the combined oil, protein, fiber and bulk of ground seed, the full-fat powder belongs in the trial. If the goal is texture or fiber modification, the hull fraction should be tested as its own identity. A defatted powder is relevant only when the brief calls for less residual oil.',
          'Test one form at a time against the same base formula and run the actual pate, gravy or retort process. Record the planned and weighed amount, mixing order, water addition, thermal process and finished texture. Measure palatability under a stated protocol and keep refusal, separation and missing data in the record. Do not copy a dog-food rate or turn the result into a urinary, kidney, digestive or coat claim.',
          'Our recommendation for this situation is to stop the three-way bench comparison and run a single-variable plant trial. Start with the form that matches the formula role, keep the nutrition team responsible for the complete diet, and treat a refusal or a texture drift as a valid reason to change the process or the form. If the supplier cannot provide a repeatable specification and lot records, the trial is not ready.',
        ],
        table: {
          head: ['Decision point', 'What we would do', 'What it does not prove'],
          rows: [
            ['Species brief', 'Have the nutrition team define the cat’s life stage, complete-diet target and flaxseed role before choosing a form', 'A form choice is not a nutritional adequacy review or a veterinary opinion'],
            ['Process route', 'Run the chosen form in the real pate, gravy, coating or retort system with a control from the same base', 'A bench mix cannot predict filling, retort or pouch behavior'],
            ['Palatability', 'Use a stated intake/preference protocol and record refusals, texture and missing data for the whole test period', 'One panel result does not establish acceptance across cats or batches'],
            ['Label and claims', 'Check the destination ingredient name, treatment statement and complete-diet support before writing any claim', 'An ingredient specification or an AAFCO/FEDIAF/FDA reference is not a market approval or therapeutic claim'],
            ['Next order', 'Confirm repeatable form, analytical basis, packaging protection and lot COA before scaling', 'A successful trial does not guarantee future lots'],
          ],
        },
        links: [
          { label: 'Read the pet-food formulation pillar', href: '/en/resources/flaxseed-for-pet-food-guide/' },
          { label: 'See why fiber source matters in pet food', href: '/en/resources/flaxseed-fiber-in-pet-food/' },
          { label: 'Compare flaxseed oil with ground flaxseed', href: '/en/resources/flaxseed-oil-vs-ground-flaxseed-in-pet-food/' },
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I use the same flaxseed rate as a dog formula?',
        a: 'No universal cross-species rate applies. Species, life stage, complete diet, form and process differ; the nutrition team should set and test the target.',
      },
      {
        q: 'Does flaxseed help with urinary or kidney health?',
        a: 'This page makes no urinary, renal or disease claim and provides no veterinary advice. Those issues require professional diagnosis and diet management.',
      },
      {
        q: 'Which form works best in wet cat food?',
        a: 'It depends on the intended role and process. Oil, ground powder and fiber-rich fractions disperse and hold water differently; test in the actual pate, gravy or retort system.',
      },
    ],
    related: ['flaxseed-for-pet-food-guide', 'flaxseed-in-dog-food-formulation', 'flaxseed-oil-vs-ground-flaxseed-in-pet-food', 'flaxseed-fiber-in-pet-food'],
    relatedProducts: ['flaxseed-oil', 'full-fat-flaxseed-powder', 'flaxseed-powder-80-mesh', 'flaxseed-hull-powder'],
    pillar: 'flaxseed-pet-food',
    order: 2,
    sources: [SOURCE_AAFCO, SOURCE_FDA, SOURCE_FEDIAF, SOURCE_MOA],
  },

  'flaxseed-oil-vs-ground-flaxseed-in-pet-food': {
    slug: 'flaxseed-oil-vs-ground-flaxseed-in-pet-food',
    title: 'Flaxseed Oil vs. Ground Flaxseed in Pet Food',
    description:
      'Compare flaxseed oil and ground flaxseed in pet food by ALA form, fiber, bulk, oxidation exposure, handling, label declaration and process stage.',
    h1: 'Flaxseed oil vs. ground flaxseed in pet food',
    eyebrow: 'Form comparison',
    intro:
      'Oil and ground flaxseed come from the same seed, but they are not equivalent ingredients. One is a concentrated liquid; the other is a particle blend of oil, protein, fiber and other seed material. The right choice follows the formula role and the process.',
    sections: [
      {
        heading: 'Quick answer: compare the whole ingredient',
        body: [
          'Flaxseed oil can deliver ALA and other fatty acids in a concentrated stream without the fiber and bulk of ground seed. Ground flaxseed can contribute oil, protein, fiber and physical structure together, but it also carries a different dust, mixing and oxidation profile.',
          'Neither form is universally stronger or more natural in a useful specification sense. “Stronger” depends on the target and dose; “natural” does not define a controlled analytical identity.',
        ],
      },
      {
        heading: 'Comparison table',
        body: ['Use the table to expose the differences that belong in a formulation and purchase decision.'],
        table: {
          head: ['Dimension', 'Flaxseed oil', 'Ground flaxseed'],
          rows: [
            ['ALA form', 'Concentrated oil with a stated fatty-acid profile', 'Oil distributed through seed particles; profile depends on fat content and basis'],
            ['fiber', 'Little or none from the seed solids', 'Contributions fiber and other non-oil seed material'],
            ['Bulk', 'Low bulk for a given oil contribution; requires dosing control', 'Adds mass and can change formula density and texture'],
            ['Oxidation exposure', 'Oxygen contact through headspace, transfer and coating', 'Oxygen exposure at particle surfaces plus any oil released during milling'],
            ['Handling', 'Pumping, weighing, spraying and coating can be efficient if equipment exists', 'Dust, bridging, segregation and mixer clean-down require attention'],
            ['Label declaration', 'Depends on oil identity, grade and processing', 'Depends on ground-seed identity and treatment'],
            ['Process stage', 'Often added by coating or at a liquid-addition point', 'Often dry blended or added before extrusion, depending on the process'],
          ],
        },
      },
      {
        heading: 'Why the slogans are incomplete',
        body: [
          '“Oil is stronger” may be true only if the target is an oil contribution and the oil is dosed correctly. An oil-rich formula still needs a complete nutrient review, and over- or under-dosing changes the outcome. Oil also requires controls for oxygen, light, package and transfer.',
          '“Ground is natural” does not tell the buyer the particle size, fat basis, fiber content, process route or oxidation history. A ground product can be full-fat or partially defatted, coarse or fine, fresh or held warm before packing. A natural-sounding description is not a specification.',
          'The same distinction appears in the cost calculation. Oil may reduce the mass needed for a fat target but require dosing and coating equipment; ground seed may add fiber and bulk that the formula did not need. Compare the delivered formula contribution and handling burden, not only the ingredient price per kilogram.',
          'Oxidation control also differs by route. Oil has a single liquid phase and a package headspace to manage. Ground seed has particle surfaces, interstitial air and oil that may be exposed during milling. Neither route is automatically safer; each needs a sampling point and a storage plan that match its physical form.',
        ],
      },
      {
        heading: 'Trial and specification questions',
        body: [
          'Define the formula role first, then compare samples at the intended addition stage. Record what was measured and keep the control formula aligned. A trial that switches both the flaxseed form and another major ingredient cannot attribute the result to flaxseed.',
          'Before running the trial, agree the comparison rule. Will success be a direction of change, a difference from the control, or simply acceptable operation at the planned rate? Writing that rule in advance prevents a favorable anecdote from replacing a measured result.',
        ],
        bullets: [
          'What nutritional or physical role is the ingredient meant to fill in the complete diet?',
          'Which analytical values and methods are reported, and on what basis?',
          'Which process stage can dose or disperse the form uniformly?',
          'What additional oxygen, light, temperature and holding controls are needed?',
          'What label identity and treatment statement apply in the destination?',
          'What measured palatability, stool or finished-product observations define success for the trial?',
        ],
      },
      {
        heading: 'A specification that makes the choice repeatable',
        body: [
          'For oil, define the grade, fatty-acid profile, quality parameters, package and storage condition. For ground seed, define the seed form, fat status, particle size, moisture, fiber and process route. Both need lot coding, sampling and a COA with methods and bases.',
          'The point is not to make the two products look alike in a table. It is to make the chosen product repeatable from lot to lot so the formula and label remain under control.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is flaxseed oil more concentrated than ground flaxseed?',
        a: 'Oil is a concentrated fat stream, while ground seed also contains protein, fiber and other solids. The practical contribution depends on the dose, analytical values and formula.',
      },
      {
        q: 'Is ground flaxseed better because it has fiber?',
        a: 'fiber may be useful for some formulas, but it also changes bulk, water absorption and process behavior. The complete diet and process decide whether that contribution fits.',
      },
      {
        q: 'Can I swap one for the other at the same weight?',
        a: 'No. Their oil, fiber, bulk and handling contributions differ. A direct swap can change the formula, process and label without an equivalent analytical result.',
      },
    ],
    related: ['flaxseed-for-pet-food-guide', 'flaxseed-in-dog-food-formulation', 'flaxseed-fiber-in-pet-food', 'flaxseed-in-cat-food-formulation'],
    relatedProducts: ['flaxseed-oil', 'full-fat-flaxseed-powder'],
    pillar: 'flaxseed-pet-food',
    order: 3,
    sources: [SOURCE_AAFCO, SOURCE_FDA, SOURCE_FEDIAF, SOURCE_MOA],
  },

  'flaxseed-fiber-in-pet-food': {
    slug: 'flaxseed-fiber-in-pet-food',
    title: 'Flaxseed Fiber in Pet Food',
    description:
      'Compare flaxseed hulls, whole powder and other fibers by fiber basis, purity, particle size, water holding and process effects, without therapeutic claims.',
    h1: 'Flaxseed fiber in pet food',
    eyebrow: 'fiber guide',
    intro:
      'Flaxseed fiber can come from hulls, whole ground seed or a blended fraction. Those materials also bring different amounts of oil, protein, color and particle structure, so “flaxseed fiber” is not one interchangeable ingredient.',
    sections: [
      {
        heading: 'Fiber sources and what differs',
        body: [
          'Flaxseed hulls are a separated seed-coat fraction with a fiber-rich composition. Whole ground flaxseed contains fiber together with oil, protein and other seed solids. Other commercial fibers may be based on different raw materials, or a blend may combine flaxseed with another carrier.',
          'The differences matter beyond a single fiber percentage: water holding, particle size, color, taste, oil content and the analytical method used all affect how the material behaves in pet food.',
        ],
      },
      {
        heading: 'Fiber basis, purity, particle size and water holding',
        body: [
          'Ask which fiber measure is reported: crude fiber, total dietary fiber or another defined method. These are not interchangeable, and a value on an as-is basis cannot be compared directly with a dry-matter value. Purity also needs a definition—what the fraction contains besides fiber, and how that is measured.',
          'A supplier should also state whether the fraction is milled after separation, because that step can change the particle distribution without changing the declared fiber method.',
          'Particle size affects dust, mouthfeel, water uptake and mixing. Water-holding information is useful only with the test method, concentration, time, temperature and preparation described. A larger number is not automatically better; it predicts a different behavior, not a universal benefit.',
          'This page does not set an inclusion rate. The planned level must come from the complete diet, the fiber target and the process trial.',
        ],
      },
      {
        heading: 'Process effects: water, texture, extrusion and shelf life',
        body: [
          'fiber-rich fractions can absorb water, change dough or meat-batter consistency, alter kibble expansion, and affect the visual appearance of a wet product. In dry blends, fine particles may dust or segregate; in extrusion, they can change barrel load, water demand and texture.',
          'Higher water holding is not always desirable. It may affect drying energy, package weight or product firmness. Assess the actual process and finished product, and do not treat a storage or shelf-life effect as established without product-specific evidence.',
          'The fiber source also changes what else enters the formula. A hull fraction brings its own oil, protein and color, while a whole powder contributes more oil and bulk. A blend may be useful for dosing, but its carrier and homogeneity become part of the specification.',
          'Check the material at the real addition point: feeder flow, dust, mixing time, water addition and the appearance of the finished surface. Those observations may be more useful than a single water-holding number when two suppliers offer different particle distributions.',
        ],
      },
      {
        heading: 'Formulation trial record',
        body: [
          'A fiber trial should compare the planned fraction at the planned addition point against a control made from the same base. Record both measured and missing data; do not fill gaps with an expected result.',
        ],
        table: {
          head: ['Trial record', 'Entry'],
          rows: [
            ['fiber identity', 'Hulls, whole powder, blend or other source; lot and specification version'],
            ['Fiber basis', 'Method, value, as-is or dry-matter basis and any purity definition'],
            ['Particle and water holding', 'Particle-size method, water-holding method and test conditions'],
            ['Addition', 'Planned rate, actual rate and formula stage'],
            ['Process response', 'Mixing, water demand, extrusion settings, texture, color and drying as applicable'],
            ['Finished observations', 'Appearance, texture, moisture and package checks under a defined protocol'],
          ],
        },
      },
      {
        heading: 'Claims this page does not make',
        body: [
          'This page does not claim to prevent, treat or manage digestive disease, constipation, obesity or any other condition. It does not provide veterinary advice and does not promise a stool, satiety or health outcome.',
          'A fiber contribution is not automatically a benefit. The nutrition team must review the complete diet, species, life stage and destination rules, and any health statement belongs to an appropriate professional and regulatory review.',
        ],
      },
      {
        heading: 'Buyer questions for a fiber specification',
        body: ['Use these questions to keep fiber claims measurable and comparable across suppliers.'],
        bullets: [
          'Which seed fraction is supplied: hulls, whole powder, a blend or a different fiber source?',
          'Which fiber method, value and basis are declared, and how is purity defined?',
          'What particle-size distribution and water-holding test conditions are available?',
          'What oil, protein, moisture and color values accompany the fiber fraction?',
          'How is the material milled, blended, stored and protected from moisture?',
          'Which destination ingredient name and claims are permitted for the intended pet food?',
        ],
      },
    ],
    faqs: [
      {
        q: 'Are flaxseed hulls the same as flaxseed fiber?',
        a: 'Hulls are a separated seed fraction that contributes fiber, but they also contain other material. “Flaxseed fiber” could describe hulls, whole powder or a blend, so the identity must be specified.',
      },
      {
        q: 'Does higher water holding make a fiber better?',
        a: 'Not by itself. It describes process behavior, which may help or hurt depending on the product. The target and actual process must be evaluated.',
      },
      {
        q: 'Can flaxseed fiber treat constipation?',
        a: 'This page makes no digestive-disease claim and does not provide veterinary advice. Any health issue needs professional assessment and appropriate diet management.',
      },
    ],
    related: ['flaxseed-for-pet-food-guide', 'flaxseed-in-dog-food-formulation', 'flaxseed-oil-vs-ground-flaxseed-in-pet-food'],
    relatedProducts: ['flaxseed-hulls', 'flaxseed-hull-powder'],
    pillar: 'flaxseed-pet-food',
    order: 4,
    sources: [SOURCE_AAFCO, SOURCE_FDA, SOURCE_FEDIAF, SOURCE_MOA],
  },
};
