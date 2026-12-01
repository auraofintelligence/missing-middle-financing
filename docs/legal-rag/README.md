# Legal and funding evidence for customised node financing

This pack gives the financial model and future agent teams a structured starting point for choosing and documenting a lawful funding arrangement. It covers Commonwealth rules and a Queensland pilot. Research date: **1 December 2026**.

The files identify official sources, relevant provisions, applicability questions and work products. They contain short paraphrases and source pointers. They do not contain downloaded, versioned full legislation or an operating legal approval engine.

## What is included

| File | Use |
| --- | --- |
| `public/data/legal-sources.json` | 45 official-source records for the website’s legal reference register. |
| `public/data/funding-programmes.json` | 12 funding routes, each with a status, decision questions and financial treatment. |
| `public/data/award-guidance.json` | Remuneration policy, employer-cost inputs and conditional award starting points. Every role’s rate remains unverified until its duties and classification are settled. |
| `docs/legal-rag/sources.jsonl` | One official-source summary per line, carrying the same stable `LEG-xx` ID as the website. |
| `docs/legal-rag/funding-options.jsonl` | One funding route per line for programme-specific retrieval. |
| `docs/legal-rag/award-sources.jsonl` | Award and employer-cost source records. |
| `docs/legal-rag/fetch-manifest.json` | Acquisition queue for official full texts, with empty version and hash fields ready for verified ingestion. |
| `docs/legal-rag/source-matrix.md` | Clickable source inventory. |
| `docs/legal-rag/build_catalogue.py` | Rebuilds these JSON, JSONL and matrix files from the researched records. |

Run `python docs/legal-rag/build_catalogue.py` from the repository root to regenerate the datasets after an intentional source update. Update the research date and source details together. Regeneration is not a live legal or programme availability check.

## How the records distinguish authority

`type` describes the source: law, regulation, binding standard, regulator guidance, programme guidance, public policy or historical evidence. `authorityLevel` makes the legal weight explicit, including the binding ministerial investment mandate. `isProposal` is false for the official-source records. The proposed national community compute facility is separately marked `policy-proposal` and `proposedNotExisting: true` in FUND-08.

`sections` provides provision or topic identifiers for retrieval. `appliesWhen` defines the factual trigger. `modelImplications` connects that issue to a financial input or contractual decision. `agentTasks` identifies concrete work that an agent can prepare for the responsible person’s review. `tags` connects this register to the instrument catalogue and workload simulator.

`checkedAt` records when the official source was researched. `effectiveDate` is populated only where a relevant commencement or observed compilation date was identified; `dateMeaning` explains it. A null date means the record does not assert one. A source’s existence and a particular project’s eligibility are separate findings.

## An agent workflow that produces reviewable instruments

Each transaction should have a factual brief before a drafting agent starts. Use the legal entity names and ABNs, jurisdiction, ownership, purpose, counterparties, project budget, asset schedule, proposed cash flows and required dates. The scenario ID and calculation version should accompany the brief so the term sheet and spreadsheet describe the same arrangement.

1. **Identify the transaction.** Classify each contribution as a share, CCU, loan, grant, gift, sponsorship, service contract or prepaid subscription. A contribution can have several related documents, but its accounting and legal substance must be clear.
2. **Resolve the source text.** Fetch the official text and relevant subordinate instruments. Record the version, commencement, retrieval time, content hash and specific provision. Keep law, official guidance, contract terms and the co-operative’s own policies in separate retrieval collections.
3. **Determine applicability.** Record the facts that satisfy each test, unresolved questions and the relevant exception, if any. A search result or generated answer cannot substitute for missing applicant or counterparty evidence.
4. **Prepare the instrument pack.** Draft the agreement and schedules, an obligations table, evidence checklist, approval record and financial reconciliation. Include the selected scenario inputs and cash-flow dates.
5. **Complete the required decision.** Route the pack to the actual authorised decision-maker: for example the board, members, Registrar, funder, licensed contractor, RTO or relevant adviser. Record the decision and executed version.
6. **Administer performance.** Track drawdown conditions, claims, payments, certificates, completion, renewals, covenants and acquittals. Feed actual commitments and payments back into the model.

The workload simulator estimates the work implied by a selected configuration. Its document counts are planning assumptions. The applicable law, funder terms and project facts decide which instruments and approvals are actually required.

## Suggested specialist skill packets

| Agent work packet | Inputs to collect | Reviewable output | Source anchors |
| --- | --- | --- | --- |
| Co-operative ownership | Rules, member classes, active membership, intended benefits and exit terms | Rules comparison, member-capital register and decision schedule | LEG-01–02 |
| Fixed or capped return finance | Principal, total return cap, repayment trigger, term, security, priority, investor category and default terms | Instrument classification, term sheet, repayment schedule, offer route and draft financing pack | LEG-01–04 |
| Public investment | Actual programme, eligible entity, eligible activities, project costs, public authority and contribution terms | Eligibility memo, funding application, capital-control schedule and milestone evidence plan | LEG-27–38 |
| Grant delivery | Current guidelines, approved budget, match, outputs, dates and recoverable amounts | Agreement obligations, claim schedule, evidence index and acquittal template | LEG-14, LEG-20, LEG-35, LEG-39–42 |
| Tax and entity structure | Recipient entity, purposes, distribution rights, endorsement, receipts and related-party transactions | Separate entity tax assessment and treatment of each receipt/payment | LEG-05–09, LEG-14, LEG-40 |
| RTO partnership | RTO scope, supplier status, course codes, learner tests, trainer competence and payment allocation | Responsibility matrix, third-party agreement, evidence and claims register | LEG-15–21, LEG-45 |
| Paid work and participation | Duties, employer industry, agreement/award, classification, roster, employment type and C-hour arrangements | Verified pay inputs, employment cost schedule and participation-status assessment | LEG-10–13, LEG-44; AWARD-01–07 |
| Installation and commissioning | Site, power, batteries, cooling, work scope, licences, contractors and learners | Duty allocation, supervision plan, installation records and acceptance pack | LEG-22–23 |
| Data and operational security | Services, data types, customers, access, hosting locations and critical-infrastructure status | Data contract schedules, control evidence, incident responsibilities and service acceptance | LEG-24–26, LEG-43 |

For each packet, retain a short conclusion, source provision, facts relied on, unresolved issues, draft version, reviewer and decision. An agent may prepare the pack and maintain the register; required statutory or contractual decisions stay with the authorised party.

## Current funding facts that affect the model

- **NRFC:** debt, equity and guarantees are possible instruments within its mandate. The individual investment must qualify. An AI label alone does not establish approval. See LEG-27–30 and FUND-01.
- **Zero-interest finance:** the Economic Resilience Program is an existing sector-specific route. The published six-month bank window from 20 April 2026 has elapsed at this review date, while the programme directory still describes the broader programme as open. Confirm the applicable bank or direct channel in writing. See LEG-31 and FUND-03.
- **Clean-energy finance:** assess eligible power, cooling and heat-recovery components with the financier. Heat can be a free community benefit; the financial model starts heat sales at zero. See LEG-32–33 and FUND-02.
- **Training:** the 2026 SAS standard round and the second 2026–27 SQW round are closed. Fee-Free TAFE has limited remaining 2026 places; confirm the 2027 offer. A provider contract must identify the node’s actual share of payments. See LEG-18–21 and FUND-04–06.
- **Shared Security:** the current round closes at 5 pm Queensland time on 29 January 2027. It has commercial shared-benefit conditions and exclusions for projects primarily serving community or member-only purposes. See LEG-42 and FUND-12.
- **National public infrastructure:** FUND-08 models a proposed public/private/subscription facility. The NBN history establishes a precedent for public equity and debt. It does not provide an existing community compute allocation. See LEG-34–37.

All funding routes start with zero committed dollars. The opportunity case can explore an amount, but the committed case needs an actual authorised approval and the required executed instrument. Keep grant cash timing, grant income recognition and grant tax treatment as separate questions.

## Pay inputs and cash timing

The remuneration policy uses a **verified award base plus a chosen 0–15% premium**. Applicable overtime, penalties, allowances, casual loading, leave loading and employer costs are separately identified. The premium is a policy choice, not a statutory maximum.

Permanent full-year ordinary pay already includes paid annual leave within those paid weeks. Add applicable loading and separately model replacement cover or productive capacity; do not automatically add the same leave wages twice. Use the actual award and roster to resolve interactions between casual loading and penalties.

For payments from 1 July 2026, the superannuation basis is qualifying earnings, with a 12% minimum rate and generally a seven-business-day fund-receipt deadline after payday, subject to exceptions. The annual calculator is a planning estimate; payroll needs earnings-component and payment-timing controls. See LEG-10–13 and the award guidance file.

## Versioning and retrieval fields

Before full-text ingestion, extend each manifest item with:

```json
{
  "sourceId": "LEG-01",
  "officialVersion": "resolved official compilation identifier",
  "operativeFrom": "YYYY-MM-DD",
  "operativeTo": null,
  "retrievedAt": "ISO-8601 timestamp",
  "sha256": "hash of the acquired official file",
  "localFullTextPath": "path to the versioned source",
  "sectionId": "specific provision",
  "jurisdiction": "Queensland",
  "recordKind": "official-law-text",
  "reviewStatus": "awaiting-applicability-review"
}
```

Chunk by provision and preserve headings, definitions and cross-references. Keep source text and generated interpretation distinguishable. Retrieve amendments, transitional provisions and relevant regulations with the parent law. Save accepted instrument drafts and signed documents in separate collections with access controls appropriate to their contents.

Refresh funding status before an application or finance decision. Refresh award and super sources before payroll implementation and at relevant rate or law changes. Resolve the Corporations Act compilation transition flagged in LEG-03 before selecting an offer route.

## Expansion queue for a specific site or investor

The next legal research pack should follow the chosen configuration. Typical additions include state-specific co-operative application law outside Queensland; land, planning, building, fire and environmental approvals; ACMA radio, cabling or telecommunications obligations; health and children's data or service rules; security-provider licensing; GST and financial-reporting standards; institutional fund mandates and superannuation trustee duties; foreign-investment screening; and any AML/CTF obligations attached to the selected services or instruments.

Record these as scoped follow-up tasks when the relevant facts are known. This first register does not assert that every possible site, service or investor has the same requirements.
