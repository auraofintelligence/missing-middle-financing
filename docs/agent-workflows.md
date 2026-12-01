# Instrument and delivery work packages

This guide connects a selected financing plan with the work needed to agree, install, operate and eventually settle it. The website's agreement calculator produces an inventory, a handling-time estimate and source-linked tasks. Its JSON and Markdown exports are starting briefs for specialist agent teams and the responsible human reviewers.

## Shared records

Keep the following identifiers stable across the financial model, documents and workflow:

| Record | Identifies |
|---|---|
| Scenario | The exact input set and financial model version used for a decision |
| Place and node | The physical installation and its host |
| Organisation | The owner, operator, employer, customer, funder or provider |
| Instrument | One specific loan, grant, share issue, service contract or other arrangement |
| Asset | The equipment or works covered by title, security, acceptance and renewal |
| Milestone | The work and evidence supporting a contractual payment |
| Decision | The authorised person's approval, date, scope and reasons |
| Source | The governing law, programme rule, project document or evidence |
| Revision | The version reviewed, changed, signed or superseded |

A local co-operative can own several nodes. A pooled financing vehicle can make agreements covering several co-operatives. The ownership map should record those relationships before a team generates contract instances.

## What the calculator counts

The defaults are editable workload examples. Each row exposes its multiplication, scope, handling hours and trigger. Actual contractual and statutory requirements are determined from the selected arrangement and current sources.

| Scope | Calculation |
|---|---|
| Local capital | Entered capital count × number of co-operatives |
| Pooled capital | Entered capital count once across the programme |
| Local service contracts | Entered service count × physical nodes |
| Pooled service contracts | Entered service count once across the programme |
| Member capital records | Member subscriptions × co-operatives |
| Supplier contracts | Physical nodes × supplier packages per node |
| Milestone certificates | Supplier contracts × agreed milestones per package |
| Completion sign-offs | Physical nodes × selected technical sign-offs per node |
| Annual co-operative reports | Co-operatives × reporting years |
| Funder reports | Included finance agreements × reports per year × reporting years |
| Training schedules | Annual cohorts × service scope multiplier × reporting years |
| Learner records | Training schedules × learner enrolments per cohort |
| C-hour verification | Participants per node × nodes × checks per year × reporting years |
| Eventual settlement | One closeout for each included financing claim or capital-unit issue |

The results separate agreement documents, certificates, decisions, recurring reports and participant records. A certificate and a payment decision perform different work. A certificate records accepted delivery; the payment decision authorises the associated cash release.

Initial employment and participant induction counts cover the entered starting team. Staff turnover and later enrolments should be added when planned. Training records count enrolments, so a learner returning for another course can appear more than once. Contribution checks can verify several elapsed hours at once.

The reporting window covers the selected number of operating years. Finance settlement and security release are eventual closure work and may fall after that window. Extending the reporting period increases recurring work while leaving those eventual closeout counts unchanged.

## Handling time and the financial budget

Each category has an editable time per item. For example, the model multiplies the number of milestone certificates by the time required to inspect and record each one. The user can then apply a full employment cost from the staffing calculator or a professional provider quote.

The result is a workload and cost estimate. It remains separate from the main cash model until a user identifies which part belongs in the budget. Administration already covered by the staff roster or a professional-service allowance is counted once. A procurement contract can share an approved template while still requiring review of its own site, supplier, scope, price and signatures.

AI and automation can reduce parts of the handling effort. Record observed reductions in the relevant handling-time input. Keep the review, qualification and authority required for the actual task in the work package.

## Agent skill families

| Skill | Work to prepare | Evidence for the responsible reviewer |
|---|---|---|
| Entity and authority mapping | Identify parties, roles, governing rules and signatory powers | Organisation register, ownership map and authority records |
| Source retrieval | Retrieve the applicable current law, standards, programme terms and project instructions | Source URL, instrument, provision, jurisdiction, commencement and retrieval date |
| Instrument classification | Determine the legal and financial questions raised by the proposed arrangement | Classification questions, competing interpretations and reviewer decision |
| Financial reconciliation | Match terms to the cash schedule, capital sources, reserves and exit | Versioned inputs, payment schedule, effective return and downside case |
| Instrument customisation | Populate a reviewed drafting pattern with the actual parties and negotiated terms | Draft, change comparison, clause-to-decision map and unresolved facts |
| Award and employment assessment | Map actual duties to coverage and classification, then cost the full conditions | Award source, classification, ordinary rate, hours, premium, loadings and employer costs |
| Training partnership | Define the responsible RTO and delivery, assessment, records and learner protections | Provider scope, partnership terms and allocation of responsibility |
| Funded-place eligibility | Assess provider, qualification, learner and payment conditions | Programme rules, eligibility evidence and milestone-based claim calculation |
| Milestone verification | Assemble evidence that a supplier has delivered the agreed scope | Contract criterion, dated evidence, qualified sign-off and exceptions |
| Capital control | Route a proposed payment through the correct authority and funding restrictions | Budget authority, available funds, restrictions, certificate and decision record |
| Safety and cyber evidence | Record the site's agreed checks, responsibilities, access and recovery arrangements | Applicable requirements, tests, qualified acceptance and actions |
| Contribution verification | Record voluntary elapsed contribution, agreed recognition and supervision | Participant consent, activity record and verified elapsed time |
| Reporting and acquittal | Reconcile delivery and expenditure to each agreement | Source transactions, outcome evidence, report and exceptions |
| Settlement and ownership | Complete repayment, redemption, title and registration actions | Settlement calculation, authorisation, discharge and updated asset or capital records |

These skill families describe work to develop and assess. The exported brief does not assert that an agent has already been trained, that an RTO has been registered, or that an automated legal approval exists.

## Sequence and decision points

1. **Scope the arrangement.** Identify the place, parties, intended uses, ownership route and selected instruments.
2. **Retrieve and check the sources.** Resolve jurisdiction, current provisions, programme rules and the particular entity's powers.
3. **Reconcile money and terms.** Match each payment, condition, reserve and exit to the selected financial scenario.
4. **Prepare the contracts.** Populate the agreed terms, identify unresolved facts and obtain the required reviews and authority.
5. **Install and accept.** Verify milestone evidence, record qualified sign-offs and authorise each capital release.
6. **Operate and record.** Deliver services, support people, maintain equipment and retain required financial and programme evidence.
7. **Report and adapt.** Review actual performance, update the model and agree any contractual changes through the proper authority.
8. **Finish the finance.** Complete the agreed settlement and update title, capital and security records.

The dependency list in `calculateAgreements()` expresses these relationships. It gives an agent team the work that must be available before another task can be completed. Each task begins with the status `to prepare`.

## A reusable instrument packet

Each populated instrument should retain a structured packet alongside the human-readable draft:

```json
{
  "instrumentId": "local-assigned-id",
  "scenarioVersion": "version-used-for-the-approved-calculation",
  "parties": [],
  "roles": [],
  "jurisdictions": [],
  "financialTerms": {},
  "ownershipAndSecurity": {},
  "deliveryAndMilestones": [],
  "sourceReferences": [],
  "decisions": [],
  "unresolvedFacts": [],
  "reviewers": [],
  "signatures": [],
  "reportingCalendar": [],
  "exitActions": [],
  "revisionHistory": []
}
```

Use the financial model's actual terms. A capped revenue participation, a capital unit, an ordinary loan and a recoverable grant have different payment and legal conditions. A change of label alone does not customise the instrument.

## Legal RAG retrieval

The instrument catalogue provides `sourceIds`, `legalQuestions`, `decisions`, `documents` and `evidence` for each option. The task export repeats the relevant source IDs beside the task. Resolve those IDs through `public/data/legal-sources.json` and the structured records in `docs/legal-rag/`.

For each material conclusion, retain:

- The exact legal or programme instrument and relevant provision.
- Jurisdiction, version, commencement or applicability date, and retrieval date.
- The URL or preserved source and its relationship to the project record.
- The facts used to determine applicability.
- The conclusion, unresolved question and required review.

The programme's own source documents describe its purposes and design. Official sources establish the rules and programme conditions. A proposed national public-finance facility has its own proposal status until the required legislation, mandate, programme or approval exists.

## Integration contract

`public/js/agreements.js` exports:

```js
AGREEMENT_DEFAULTS
AGREEMENT_FIELDS
INSTRUMENT_IDS
validateAgreements(config)
calculateAgreements(config)
buildAgentBrief(config, result, { scenarioName, createdAt })
briefToMarkdown(brief)
```

`AGREEMENT_FIELDS` supplies the visible label, explanation, type, bounds, group and default for each control. `calculateAgreements()` validates the configuration. Valid results contain totals, a row inventory, tasks, assumptions and input warnings. Invalid results contain explicit errors and `totals: null`.

The application can seed the counts from its financial scenario, then let the user edit local or pooled scopes. For example, one financial loan row may represent a programme loan or a separate loan at each node. That organisational choice belongs in the agreement configuration.

| Financial model type | Instrument catalogue ID |
|---|---|
| `fixedMarkup` | `fixed-markup-loan` |
| `fixedRate` | `fixed-rate-loan` |
| `zeroInterest` | `patient-loan` |
| `publicLoan` | `public-loan` |
| `revenueCap` | `revenue-cap` |
| `surplusCap` | `surplus-share` |
| `lease` | `lease-purchase` |
| `ccu` | `capital-unit` |

Member capital, grants, service contracts, guarantees, first-loss support and endowments have their own catalogue entries and counting controls. A guarantee creates a contingent obligation. Actual committed cash for a reserve or endowment needs its own funding entry in the financial plan.

The JSON export keeps the complete count configuration, inventory, task dependencies and review requirements. The Markdown export gives the same plan a readable form for team allocation. Neither export triggers signatures, messages, payments or external commitments.
