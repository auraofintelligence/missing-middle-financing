# Verification record

Checked on 1 December 2026.

## Financial and agreement rules

`npm test` passes 40 tests: 23 financial/import tests and 17 agreement-workload tests. These cover finite returns, grace periods, settlement, lease purchase payments, cash and reserve reconciliation, capped payments, training eligibility, confirmed contract expiry, award and super evidence, local versus pooled agreements and structured agent briefs.

`npm run check` verifies the 24 original document hashes, distinct extracted-text files, 5,900 source chunks, 73 evidence identifiers, 18 instrument options and six scenarios. It also checks that the starter plan has no income, heat sales or verified wage rates.

## Spreadsheet reconciliation

The seven-sheet XLSX is generated with the spreadsheet artifact runtime from the same specification that produces the current-scenario XML export. Formula recalculation was compared with the JavaScript model for the baseline and non-zero scenarios across all 15 years, including signed contract terms, leases, grace periods and capped finance. The formula error scan found no errors. See [workbook.json](workbook.json).

Rendered workbook sheets were visually reviewed. An independent desktop Excel or LibreOffice session was not used.

## Browser behaviour

The live interface was checked for customer quantity and payment-frequency changes, planned versus confirmed income, staffing premiums, potential versus activated training funding, agreement scope changes, document and legal-source search, and fixed-return/lease payment updates.

The current XML spreadsheet was downloaded and imported back through the website; the original financial plan was restored. A full JSON plan was also downloaded, its agreement node count changed, and the saved plan imported to restore that count. Both operations produced the recalculation confirmation.

At a 390-pixel frame width the report and training calculator were visually inspected. The calculator body had no horizontal overflow.

## Build and hosting

`npm run build` succeeds. The pinned Cloudflare CLI accepts `cf deploy ./dist --dry-run`, prepares an assets-only deployment and reads the built assets. This check makes no production deployment or account-configuration claim.

Real installation procurement, monthly drawdown schedules, demand evidence, instrument approval and applicable professional review remain inputs to each actual project.
