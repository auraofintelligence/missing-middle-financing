# Verification record

Checked on 1 December 2026 for software version 2.0.1.

## Financial, agreement and saved-plan rules

`npm test` passes 67 tests: 27 financial/import tests, 25 agreement-workload tests and 15 complete-plan tests. Coverage includes finite returns, grace periods, settlement, lease purchase payments, cash and reserve reconciliation, capped payments, training eligibility, confirmed contract expiry, award and super evidence, local versus pooled agreements and structured agent briefs.

The correction cases cover a roster with zero paid weeks, valid inactive roster rows, a three-year computing replacement with 50% renewal saving, short forecast horizons, removal of previously copied funding, all eight finance types and complete-plan replacement. Invalid full imports are rejected before replacement; local recovery retains valid parts and reports discarded damaged entries.

`npm run check` verifies 24 original document hashes and extracted-text hashes, two pinned published editions, 5,921 stable source chunks, 5,541 legacy chunk aliases, 73 evidence identifiers, 18 instrument options and six scenarios. It also checks that the starter plan has no income, heat sales or verified wage rates. Reindexing unchanged documents was run twice and produced identical generated outputs.

## Published source edition

The Word and PDF versions of Installing the Missing Middle use published Edition 2.0 dated 27 November 2026. The PDF has 22 pages. Both files match their pinned source-repository bytes; their extracted text, document manifest and retrieval chunks were regenerated together. Provenance and checksums are recorded in [source-editions.md](../source-editions.md).

## Spreadsheet reconciliation

The seven-sheet XLSX is generated with the spreadsheet artifact runtime from the same specification that produces the current-scenario XML export. Formula recalculation was compared with the JavaScript model for the baseline and non-zero scenarios across all 15 years, including signed contract terms, leases, grace periods and capped finance. The corrected zero-week roster, inactive rows, replacement spending and short-horizon cases were also checked. The formula error scan found no errors. See [workbook.json](workbook.json).

The changed Summary and People sheet ranges were visually reviewed. The earlier full-workbook render review remains applicable to unchanged sheets. An independent desktop Excel or LibreOffice session was not used.

## Browser behaviour

The version 2.0.1 local preview was checked through its visible controls:

- A three-year computing horizon with 50% renewal saving shows $1,880,425 of replacement spending from ordinary cash in the Year 3 breakdown and cash-flow table.
- Copying a $500,000 capital grant produces one provisional grant agreement. Removing that funding, then copying again, clears its count and instrument selection. The changed-input notice appears before recopying.
- Home and arrow keys move the selected calculator tab and its keyboard focus.
- A saved JSON plan restores its financial inputs, agreements and comparison. Opening a fresh example clears the previous comparison. Importing an exported XML spreadsheet retains the financial inputs, rebuilds agreements and clears comparisons.
- Temporary saving retains the current plan through a reload. The device-clear action resets the working plan, agreement inputs and comparisons. Direct initial navigation to `#main` renders the report.
- Document search shows both Edition 2.0 formats with the published date and source links.

No application console errors were observed during these checks. Seven isolated application-function checks also covered storage failures, independent deletion attempts, fallback data loading, summary export with unavailable supporting data and initial skip-link rendering.

The earlier interface review covered customer quantity and payment-frequency changes, planned versus confirmed income, staffing premiums, training funding conditions, agreement scopes, legal-source search and finance payments. At a 390-pixel frame width the report and training calculator had no calculator-body horizontal overflow.

## Build and hosting

`npm run build` succeeds and includes the source-edition record and a generated release manifest. The JavaScript import graph and supporting-data requests use the release version to avoid mixing files from different cached releases. HTML and release metadata require revalidation.

The production path is the existing GitHub `main` connection to the `missing-middle-financing` Cloudflare Worker. `npm run deploy` runs tests and integrity checks before building and invoking the pinned `cf` CLI. A live release is reported only after the production build and deployment have been observed to succeed.

Real installation procurement, monthly drawdown schedules, demand evidence, instrument approval and applicable professional review remain inputs to each actual project.
