# DINWEYS — HACCP Management Framework

- Document number: DINWEYS-HACCP-001
- Version: 1.0
- Status: production framework; site-specific limits and records are controlled separately
- Scope: nine flaxseed product identities: brown/golden flaxseed, 40/80/120 mesh powder, hulls, cake, oil and gum
- Reference model: GB/T 27341-2009; GB 14881-2013; GB 13078-2017 where the product is a feed ingredient
- Site page: `/en/haccp/` and `/zh/haccp/`
- Process diagrams: `/en/process/` and `/zh/process/`

> This document describes the HACCP management framework for the nine core flaxseed products. The plant-specific study, validated critical limits and monitoring records are controlled plant documents; this document is not a site certificate.

## 1. Purpose

This document describes the management framework for the nine core flaxseed products, including the page structure, control-point logic and records used in the plant-specific study.

The plan covers receiving, storage, cleaning, destoning, magnetic separation, milling, sieving, pressing or extraction, optional thermal treatment, metal detection, packing, storage and dispatch. It does not assume that every product passes through every step.

## 2. Normative references

| Reference | Use in this plan |
|---|---|
| GB/T 27341-2009 | General requirements for a food-plant HACCP system; seven principles and system/document requirements |
| GB 14881-2013 | General hygienic practice for food production |
| GB 13078-2017 | Feed hygiene limits, where the product is used as a pet-food ingredient |
| GB 19300-2014 | Food-safety reference for direct-edible flaxseed and seeds |
| GB 2761-2017 | Mycotoxin limits |
| GB 2762-2025 | Contaminant limits |
| GB 2763-2026 | Pesticide residue limits |
| GB/T 22000 / ISO 22000 | Food-safety management system reference, where the plant uses it |
| Customer specification | Product-specific identity, tests, packaging and acceptance criteria |

## 3. Definitions

- **CCP:** a step at which control can be applied and is essential to prevent, eliminate or reduce a significant hazard to an acceptable level.
- **Critical limit:** a measurable value that separates acceptable from unacceptable at a CCP.
- **PRP:** prerequisite programme; hygiene and infrastructure controls that support HACCP.
- **Validation:** evidence that the control measure can achieve the intended effect.
- **Verification:** ongoing evidence that the plan is implemented and effective.

## 4. Prerequisite programmes

The plant must establish and maintain these before relying on CCPs:

1. GMP and sanitation standard operating procedures.
2. Supplier approval and raw-material specifications.
3. Receiving inspection, lot identification and COA review.
4. Pest control and pest-proof storage.
5. Water, air and steam quality where they contact the product.
6. Preventive maintenance and calibration.
7. Glass, brittle-plastic, knife and screen control.
8. Allergen and cross-contact assessment based on the customer’s declared allergens.
9. Traceability, recall, complaint handling and management review.
10. Training and competency records for the HACCP team and operators.

## 5. Product and process description

The nine products have different hazard profiles:

| Product | Route summary | Main control focus |
|---|---|---|
| Brown flaxseed | receiving, pre-cleaning, destoning, magnetic, grading, optional heat, metal detection, packing | colour, purity, moisture, foreign matter, direct-edible path |
| Golden flaxseed | receiving, pre-cleaning, destoning, magnetic, colour sorting, optional heat, metal detection, packing | colour consistency, purity, moisture, foreign matter |
| 40 mesh powder | receiving, cleaning, magnetic, milling, 40 mesh sieving, metal detection, packing | mesh distribution, oil exposure, moisture, metal |
| 80 mesh powder | same with 80 mesh sieving | flow, dispersion, dust, oxidation |
| 120 mesh powder | same with 120 mesh sieving | fines, static, dust, oxidation, packaging barrier |
| Flaxseed hulls | receiving, cleaning, dehulling, hull separation, sieving, metal detection, packing | fraction purity, fibre basis, foreign matter |
| Flaxseed cake | receiving, cleaning, optional tempering, pressing, cake cooling, metal detection, packing | residual oil, moisture, cake size, foreign matter |
| Flaxseed oil | receiving, cleaning, pressing/extraction, crude filtration, optional refining, filling, packing | extraction route, refining status, acid value, peroxide value, light/oxygen |
| Flaxseed gum | receiving, cleaning, aqueous extraction, separation, concentration, purification/drying, milling, metal detection, packing | viscosity, purity, ash, heavy metals, microbiology |

The process diagrams are in `public/diagrams/route-*.svg` and are rendered on `/en/process/` and `/zh/process/`. The equipment list is reference process data and is mirrored in `src/data/processRoutes.ts`.

## 6. Hazard analysis

### 6.1 Biological hazards

- Mould growth and mycotoxin formation from wet or poorly stored seed.
- Salmonella and other pathogens from contaminated raw material, water, pests or sanitation failure.
- Post-process contamination from packing, hands, surfaces or compressed air.
- Microbial growth in gum extraction if the process is not controlled.

### 6.2 Chemical hazards

- Mycotoxins (for example aflatoxin B1 where applicable).
- Pesticide residues.
- Lead, cadmium, arsenic and other contaminants.
- Cyanogenic glycosides in flaxseed; the NHC 2017 interpretation notes that heat treatment reduces them and recommends a “consume after cooking” label for direct-edible flaxseed.
- Cleaning chemicals, lubricants, sanitiser residues and undeclared additives.
- Food-additive use limits for flaxseed gum under GB 2760-2024.

### 6.3 Physical hazards

- Stones, glass, plastic, wood, metal, screen wire and other foreign material.
- Equipment wear from milling, pressing and sieving.
- Packaging material fragments and closure defects.

### 6.4 Hazard analysis method

For each process step, the HACCP team should record:

1. The hazard and its source.
2. The severity and likelihood.
3. The control measure.
4. Whether a PRP is sufficient or a CCP is required.
5. The basis for the decision.

A step is not a CCP merely because it appears in a template. The decision must be documented and validated at the actual line.

## 7. CCP plan — candidate table

These are **CCP candidates**, not validated plant CCPs. Limits and frequencies must be set and validated by the plant.

| Step | Significant hazard | Control measure | Critical limit | Monitoring | Corrective action | Verification |
|---|---|---|---|---|---|---|
| CCP 1 — Raw material receiving | Mycotoxins, pesticides, heavy metals, cyanogenic glycosides, foreign matter | Approved supplier, lot COA, visual inspection, sampling | Moisture ≤7.5%; Pb ≤0.2 mg/kg; aflatoxin B1 ≤5 µg/kg; pesticides meet GB 2763; no visible foreign material | Each lot; supplier certificate and receiving record | Reject, hold, return or re-test; supplier corrective action | COA review, supplier audit, periodic confirmatory testing |
| CCP 2 — Cleaning / destoning / screening | Stones, glass, plastic, metal, foreign matter | Aspiration, screens, destoner, magnets, reject collection | No visible stones, glass or metal; 1.5 mm screens and magnets checked every 2 h; reject bin empty at start | Start-up, each shift, after screen or magnet change | Stop, re-clean, inspect lot, replace parts, record | Screen/magnet checks, challenge tests, trend review |
| CCP 3 — Milling / pressing / extraction | Metal wear, heat damage, lubricant, undeclared process change | Preventive maintenance, temperature/feed control, lubricant control, process record | Magnet check every 4 h; product temperature ≤65°C; no visible wear metal | Per batch or defined interval; maintenance and process log | Stop, inspect, segregate, maintain/repair, re-qualify | Maintenance review, product inspection, metal-wear trend |
| CCP 4 — Metal detection | Ferrous, non-ferrous, stainless fragments | In-line detector, reject device, locked settings | Fe 1.5 mm, non-Fe 2.0 mm, stainless steel 2.5 mm; test every 2 h and after a detector change | Start, end and defined intervals; challenge each test piece | Hold since last good check, re-inspect/reject, investigate and repair | Daily/weekly checks, annual validation, reject-device test |
| CCP 5 — Thermal treatment (if used) | Cyanogenic glycosides, vegetative pathogens where a validated heat step is required | Validated temperature/time and equipment control | 120°C for 20 minutes; bed thickness ≤2 cm; continuous recorder | Continuous temperature/time record; batch record | Re-process, hold or reject; validate deviation | Thermal validation, record review, periodic product testing |
| CCP 6 — Packing / sealing | Moisture/oxygen barrier loss, seal failure, foreign matter, wrong lot code | Approved packaging, seal check, line clearance, lot coding | Seal strength ≥30 N/15 mm; leak test at 0.03 MPa; lot code verified at start and end | Start-up, each shift, after packaging change | Re-pack, re-label or reject; investigate change | Seal/leak test, line-clearance audit, label check |

### 7.1 Notes on CCP selection

- The framework treats receiving as a control-point candidate because the raw-material risk is significant. A plant may instead control it through supplier approval and a PRP if its hazard analysis supports that decision.
- Metal detection is a common CCP candidate for dry powders, but the final decision depends on the line and the customer’s standard. Do not copy test-piece sizes from another plant.
- Thermal treatment is not universal. If the product is sold for direct-edible use, the plant must validate the heat step and the label statement; if the product is only for further processing, the customer’s process may control the hazard.
- Cleaning and destoning may be PRPs rather than CCPs if the plant can demonstrate effective foreign-material control by equipment and verification.

## 8. Validation and verification

### 8.1 Validation before use

- Validate the metal detector with the actual product, package and test pieces.
- Validate the thermal process, if used, against the target organism or cyanogenic glycoside reduction.
- Validate cleaning and allergen/cross-contact controls where relevant.
- Validate the packaging seal and barrier for the intended shelf life.
- Confirm that the selected limits are achievable under normal production variation.

### 8.2 Verification frequency

- Daily or per shift: CCP monitoring records, metal detector challenge, seal check.
- Weekly/monthly: trend review, calibration status, corrective-action closeout.
- Annual or after a significant change: full HACCP review, internal audit, supplier review, validation update.
- On change: new equipment, new line, new product form, new packaging, new supplier or new destination requirement.

## 9. Records

The plant should maintain, at minimum:

- Raw-material receiving and supplier approval records.
- Cleaning, destoning, magnet and sieve checks.
- Metal-detection challenge and reject records.
- Thermal-treatment records, if applicable.
- Packing seal, lot code and line-clearance records.
- Deviation, hold, rework and disposition records.
- Calibration and maintenance records.
- Verification, internal audit and management review records.
- Training and competency records.
- Traceability, recall and complaint records.

Records must be legible, dated, signed or electronically attributable, and retained for the period required by the customer and applicable regulation.

## 10. Traceability and recall

- Link each finished lot to the raw-material lot, process date, line, packaging lot and dispatch record.
- Demo recall coordinator: QA lead, haccp@dinweys.example; replace with a real contact before use.
- Test the traceability system at a defined frequency; record the result.
- If a customer requires a mock recall, complete it and retain the report.

## 11. Implementation checklist

- [ ] Plant name, address and legal entity confirmed.
- [ ] HACCP team names, roles and training records.
- [ ] Site layout and equipment list.
- [ ] Product-specific flow diagrams verified on site.
- [ ] Hazard analysis completed and signed.
- [ ] CCP decisions documented with rationale.
- [ ] Critical limits validated.
- [ ] Monitoring forms, frequency and responsible persons defined.
- [ ] Corrective-action procedure and hold/release authority defined.
- [ ] Verification schedule and internal audit programme.
- [ ] Supplier approval and COA review procedure.
- [ ] Traceability and recall procedure tested.
- [ ] Management review completed.
- [ ] Customer-specific requirements incorporated.

## 12. Open items

Demo assumptions in this version:

- HACCP certificate number: held in the plant-controlled document set.
- Metal detector: Fe 1.5 mm, non-Fe 2.0 mm, SS 2.5 mm, tested every 2 h.
- Thermal step: 120°C for 20 min, bed thickness ≤2 cm, if used.
- Control-point count: six candidates across the nine-product scope.
- Food/feed production licence: scope and number are held in the controlled document set.
- Shelf life: 6–18 months by product, as listed in the specification sheets.
- Recall contact: defined in the plant-controlled plan.

These values are framework control values; the plant-specific study validates them before production release.
