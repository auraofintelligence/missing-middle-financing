# Project instructions

## Purpose and current direction

Maintain a clear, accessible financing website for Installing the Missing Middle and Ready SET Co-op. Community research, education, innovation and productive computing are design purposes. Preserve local co-operative ownership, finite investor-return options, public/private/subscription arrangements and the ability to customise each location.

The latest user directions and current web model govern new material. Archived proposals retain their supplied editions and are evidence of the developing project. Preserve the original uploaded documents and their hashes; update derived indexes separately. Keep new prose focused on the current design, organisations, functions and accountable roles.

Use concise Australian English and explain inputs by what they measure. Prefer clear visuals and familiar examples such as building a club shed, paying its bills and saving for its next roof. Keep financial details available through progressive disclosure.

## Financial rules

- Start new local plans with zero income and zero committed finance. Label any example quantities as illustrative and user-editable.
- Keep installation costs, starting cash, operating receipts, borrowing, repayments, tax and renewal savings distinguishable. Describe every allowance and expose its input.
- Leave unknown award rates as `null`. Determine award coverage and classification from actual duties. Pay policy is the verified award base plus an editable 0–15% premium. Account separately for applicable loadings, penalties, allowances, superannuation and employer costs. Preserve incomplete-staffing warnings until the inputs are complete.
- Recovered heat can be supplied free as a community benefit. Default heat-sale income to zero. Paid heat needs an explicit price, useful quantity and buyer evidence.
- Keep C-hours, learning outcomes, useful heat and released staff time separate from cash. Count monetary receipts once, under the paying agreement. Changing an automation input alone does not remove paid roster costs.
- Funded training depends on provider, qualification, learner, contract and payment conditions. Ready SET Co-op's RTO ambition remains a future goal until registration is confirmed. Preserve TAFE and existing RTO partnership routes, supervised XR/AI learning and responsibility for assessment and sign-off.
- Treat government finance, guarantees, grants and tax exemptions as conditional. Funding-route discovery establishes an option; a committed amount requires approval and its actual instrument. Preserve the distinction between planned and confirmed inputs.
- Preserve all existing instrument options when adding alternatives. Clearly define who contributes, what they receive, payment timing, security, maximum return, exit and the treatment of a shortfall.
- Administration estimates stay separate from the financial forecast until their cost treatment is explicitly chosen. Avoid counting work twice when it is already included in staffing or professional-service allowances.

## Shared calculations and scenarios

`public/js/model.js` owns financial calculations, validation and the spreadsheet specification. `public/js/agreements.js` owns agreement counts, scope rules, handling effort and agent briefs. The interface should call these modules and format their results. Keep spreadsheet formulas and browser results aligned; add meaningful tests for financial or scope changes.

Preserve JSON plan compatibility or supply an explicit migration. JSON carries the complete website scenario, including agreement inputs. Current Excel-compatible XML exports carry financial inputs and formulas; imports read the stable `Inputs` field identifiers. Preserve numeric validation, missing-value handling and the absence of automatic income assumptions.

A programme multiplier describes similar nodes. Different locations need separate plans and consolidation that removes internal programme charges. Agreement counts must distinguish per-node, per-co-operative, pooled, per-funder and per-participant work. User-adjustable handling hours are planning assumptions. Statutory requirements and signatory authority depend on the selected facts and source provisions.

## Evidence and agent work

Keep source identifiers stable across the catalogue, legal register, documents and task briefs. For new factual claims, supply the source URL, date and relevant provision or page. Use current primary sources for law, eligibility, pay and investment announcements. Distinguish money planned, committed, raised, spent and reported over different periods or currencies.

Frame future superintelligence and federated model development as the proposal's motivation and research direction. Present observed infrastructure investment as evidence of scale and activity. Make the local ownership and dependency argument clearly attributable to the project.

Legal RAG records are retrieval and review inputs. Preserve questions, applicability conditions, provenance and unresolved facts. Agent teams can prepare drafts, reconcile schedules and assemble evidence; required decisions remain with the authorised organisation or qualified person. Refresh source versions and funding status for a real application, offer, payroll implementation or signed instrument.

## Implementation and delivery

This is a static HTML/CSS/JavaScript app using ES modules. Use Node.js 22.18.0 or later. Install with `npm ci`; run `npm run dev`, `npm test`, `npm run check` and `npm run build` as appropriate. The development site is served from `public/` on port 3000 by default. The production build is `dist/`.

Cloudflare deployment uses the pinned `cf` CLI version `1.0.0-rc.7` and `cloudflare.config.ts`. `npm run deploy` builds and then runs `cf deploy ./dist`. Preserve that deployment path. Report a live deployment only after observing success in the intended account.

Publish no credentials, access tokens, private keys, private agreements or personal operating records. Keep authenticated deployment material in the intended secret store. Every file in `public/` becomes a public asset. Preserve `.gitignore` protections.

Retain `LICENCE.md` and the Strange But True Public Source Licence attribution. Do not replace the licence or broaden the granted rights. Respect third-party source and dependency terms.
