# How the financial calculators work

## One local plan

All costs, services and staffing inputs describe one local node. The number of similar nodes multiplies the portfolio totals. Each location can keep its own scenario file, with its own suppliers, roster, customers, training partners and financing. A portfolio of different locations is built by adding their separately prepared plans.

The starting installation allocation is the A$6 million allowance from *Do Not Put All Our Eggs in One Basket* (21 August 2026). The seven components remain editable. The opening-cash target, operating inputs, renewal horizons and tax periods are planning settings. Local quotations, employment classifications and signed agreements supply the next evidence.

The default plan starts with local service quantities and prices at zero. Each active staff role awaits its applicable award rate and classification. The result identifies those unfinished inputs beside the cash calculation. The A, B and C examples preserve the earlier financing choices and explicitly illustrative customer quantities. The public infrastructure examples add possible public, private and member contributions.

## Money available to spend

The initial funding target is installation cost plus the requested opening bank balance. Funds entered are member capital, private risk capital, public capital support, gifts and the advances from selected financing instruments. Opening available cash is those entered funds less installation cost.

The planned view uses the entered customer quantities and assumes their continuation with the selected price inflation. The signed-commitment view uses signed quantities, the years covered by each agreement and any agreed indexation. A one-year customer commitment therefore supplies one year of signed receipts. This makes the work of securing renewals visible.

For each operating year:

1. Customer units times their price produce service income. Monthly prices have twelve payments each year.
2. Training receipts and any separately confirmed heat sales are added.
3. Paid staffing, energy, operating bills, delivery costs and extra training costs are paid.
4. The tax and payment-timing calculations show the cash effect of those obligations.
5. Loan, lease and other financing payments are paid on their own schedules.
6. The renewal contribution moves money into a separately tracked reserve.
7. An approved available-cash participation is paid from the defined remaining amount.

Closing available cash equals opening available cash plus the year's cash added or used. A shortfall below the chosen cash floor is the amount of additional unrestricted capital that would have been needed within this annual scenario. Any proposed new loan or restricted funding needs its own cash obligations added before the plan is adopted.

The condensed cash bridge uses the same annual result as the forecast. Its separate lines include operating income, running costs, tax, invoice timing, financing payments, renewal savings and any replacement cost paid from ordinary cash above the reserve. Those signed lines add to the reported change in available cash. The example year is Year 3, or the last forecast year when a plan covers only one or two years; its label follows the actual selected year.

Like a local club planning a roof replacement, the renewal reserve gives future members money with which to maintain useful capability. Each component has a saving horizon. Cost inflation increases its target. The full annual saving target and the selected actual deposit are separate outputs. The scenario can make replacement purchases at those horizons, or retain equipment while the community revises its plan. If a replacement exceeds the available reserve, the remaining purchase cost is paid from available cash and appears as a separate line.

## Paid work

The roster starts with people, ordinary paid hours per week and paid weeks per year. An applicable award classification supplies the ordinary hourly rate. The co-operative's ordinary-pay policy adds between zero and fifteen per cent to that rate.

Casual loading, leave loading, extra penalties and allowances, superannuation and other employer costs are separate inputs. Permanent paid weeks already include the ordinary pay for leave within those weeks. A separate leave-loading calculation applies only to the entered leave weeks and loading rate. Cover for staff on leave can be included as an additional roster entry.

The super calculation applies the entered rate to the nominated qualifying earnings share. Current payroll guidance, award coverage, duties, engagement type and actual earnings components belong in the employment evidence. The annual planning model can be expanded into a payday cash schedule for deployment.

An active role with an empty rate, unverified award or missing classification keeps the staffing plan marked incomplete. A super rate below 12%, or an earnings allocation below 100%, also requires a recorded and reviewed basis for that payroll treatment. Its known entered costs remain visible so a planner can continue working on the other parts.

A role is active when people multiplied by weekly hours and paid weeks produces paid hours for the year. Inactive rows can remain in a plan without award evidence. The operating roster needs at least one active, fully costed role before its completeness status can be satisfied. A roster containing only zero-hour or zero-week roles remains incomplete even if other entered funds cover the cash forecast. The website and workbook show the same roster status.

Official references and effective-date guidance are in `public/data/award-guidance.json` and the legal source register.

## Learning, training and voluntary participation

Training has four delivery routes: a partner RTO, a planned own RTO, a registered own RTO and non-accredited learning. Potential funded-place receipts are places times subsidy per place times the local provider share times the expected subsidy milestone payment share.

Government-funded receipts activate only after the funding, provider, learner, course and provider-agreement checks are confirmed. The registered-own-RTO route also requires verified registration. A planned-own-RTO scenario continues to show potential funding while the registration work proceeds. The partner's local revenue share comes from its agreement.

Student and employer contributions are shown separately. The signed-commitment view counts the fee bundle only for places with payer commitments, for their entered term. A provider delivery agreement establishes the delivery relationship; individual fee commitments establish these receipts. Subsidies stop after the entered funding term, with indexation only when agreed. The planned view has an explicit future-funding-renewal assumption that can extend subsidy receipts after that term. The signed view retains the actual commitment end point.

Additional materials, external assessment and similar per-place delivery costs are entered once. Training staff already in the paid roster remain in payroll. Entered training activity and its delivery costs can continue after a funding commitment expires, so the scenario exposes the need to renew funding, find another payer or revise the delivery plan.

One verified voluntary elapsed hour is one C-hour. Annual C-hours, paid supervision hours, XR-supported places and task hours released by automation have their own outputs. The paid roster sets wage costs. Changing an automation-hours estimate therefore leaves wages intact until the planner changes the required roster.

## Useful waste heat

IT electricity equals entered kW times average load times 8,760 hours. The facility multiplier includes cooling and other electricity. The recoverable-heat share and recipient-use share give useful delivered heat in kWh.

Useful heat is available as a community benefit from the start. An optional avoided-heating-cost estimate is displayed with community benefits. Heat cash receipts activate only when a planner selects sales, enters a price and confirms the buyer agreement. Receipts end with the entered agreement term and increase only when price indexation is agreed.

Actual heat use depends on engineering, temperature, distance, hours and recipient demand. Those inputs can be refined as site evidence develops.

## Financing instruments

| Instrument | Calculation and completion |
| --- | --- |
| Fixed total return loan | Principal plus the agreed total percentage charge, paid evenly after the grace period and completed within the total term. An effective annual return is calculated from the payment dates. |
| Fixed annual rate loan | Interest on the remaining balance, with equal amortising payments after any principal grace period. Interest is paid during that grace period. |
| Interest-free loan | Principal divided across repayment years after grace. |
| Public low-interest loan | The same amortising calculation, with its public programme, approval and conditions recorded in the agreement register. |
| Capped revenue participation | The entered share of operating income, limited by the remaining total cap and term. A reduced final payment completes the cap. |
| Capped available-cash participation | A share of positive annual cash after operating obligations, tax, payment timing, other finance and renewal, also limited by the cash floor and remaining cap. Multiple instruments are paid in their entered order. |
| Lease and agreed purchase | A financing illustration with an annual rate, term and explicit final purchase payment. The final purchase payment reduces the regular amortising instalments and is paid once at maturity. |
| Co-operative capital unit | Entered annual distributions and a final redemption only when its redemption arrangement is explicitly approved. Statutory conditions and retained capital requirements remain part of the legal design. |

The early-settlement illustration uses the remaining effective-interest balance immediately after the selected scheduled payment. The difference from the remaining scheduled payments is shown as a rebate of future financing charges. The parties can use that method in their agreement or specify another lawful settlement rule.

Endowments, guarantees, first-loss protection, prepaid services and revolving working-capital facilities are described in the instrument and agreement catalogue. Their actual cash transfers, retained capital, delivery obligations and repayment terms are added to the relevant schedules when a specific arrangement is selected.

## Tax, grants and payment timing

The cash model uses an editable income-tax rate. A selected entity exemption activates only after its confirmed-status field is set. Capital grant and gift assessability have separate percentage settings. The base setting is 100% for each, ready to replace with the actual recipient's treatment. Capital receipts arrive at commissioning; any assessable amount enters the first operating year's simplified tax calculation.

Taxable results include the entered operating costs, an illustrative finance-charge allowance and the entered straight-line asset deduction periods. Losses are carried forward arithmetically. Finance charges for fixed loans and financing leases use the effective-interest allocation. Capped participation and CCU cash payments have no automatically assumed deduction. An accountant can replace these conventions with the instrument's actual tax treatment.

Receivables are annual income times debtor days divided by 365. Non-payroll payables are relevant operating bills times creditor days divided by 365. The yearly change is the payment-timing cash adjustment. Payroll is costed as paid within the year. Transaction GST, construction-stage finance, actual tax instalments, separate-entity accounts, disposal tax adjustments and withdrawal commitments belong in the later site-specific cash schedules.

## Website and spreadsheet connection

`public/js/model.js` owns the canonical scenario, calculation functions and workbook cell specification. Every exported workbook has the same input keys. The current website scenario can be saved as JSON or as an Excel-compatible XML Spreadsheet with formulas and cached results. The downloadable XLSX template is built from that same specification using the artifact-tool authoring runtime.

To take a plan through Excel or LibreOffice, export the current XML Spreadsheet, edit its blue Inputs cells, recalculate and save in XML Spreadsheet format, then import that XML file into the website. JSON is the most direct way to save and reopen the complete scenario. The website recalculates imported inputs itself.

The XLSX template is an editable starting copy. It contains the same local-plan defaults and live formulas. Saving it in XML Spreadsheet format makes its Inputs sheet available to the website importer. Rows can be changed in the website and then exported as a fresh workbook, which rebuilds the matching formulas for the selected instruments.

## Implementation contract

The module exports `DEFAULT_STATE`, `MODEL_VERSION`, `FIELD_HELP`, `FINANCE_TYPES`, `cloneState`, `normaliseState`, `validateState`, `calculate`, `cashBridge`, `fixedSchedule`, `settlementQuote`, `annualReturn`, `makeWorkbookSpec`, `exportScenario`, `importScenario`, `exportExcelXml` and `importExcelXml`.

`calculate` returns the normalised `state`, input `validation`, and the `capital`, `staffing`, `revenue`, `training`, `heat`, `participation`, `operations`, `finance`, `renewal`, `years` and `summary` outputs. `years` supplies the annual result rows. `cashBridge(yearRow)` returns the labelled signed components, their total and their reconciliation to that year's `netCash`. `summary.forecastYears` and `summary.reportYear` identify the actual horizon and example year. Existing `year3*` summary names are retained for compatibility and use that example year's values. The summary's `financiallyCovered` field requires complete model inputs, a complete paid roster and the cash floor to be met. Engineering capacity, customer evidence and legal approval are assessed through their own evidence and agreement processes.

Meaningful tests cover finite returns, principal grace, early settlement, lease residuals, free heat, funded-place eligibility, award premiums, paid leave, casual loading, payroll evidence, signed receipt terms and indexation, fee-payer commitments, initial funding gaps, renewal shortfalls, tax status, capped payments and annual cash reconciliation. Supplied numeric fields retain their types, invalid values are rejected, row counts are bounded, and an omitted newer field receives its documented default during migration.
