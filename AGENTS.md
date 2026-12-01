# Project instructions

## Purpose and current direction

Maintain a clear, accessible financing website for Installing the Missing Middle and Ready SET Co-op. Community research, education, innovation and productive computing are design purposes. Preserve local co-operative ownership, finite investor-return options, public/private/subscription arrangements and the ability to customise each location.

The latest user directions and current web model govern new material. Archived proposals are evidence of the developing project. Preserve the selected source files and their hashes; update derived indexes separately. The Installing the Missing Middle Word and PDF files use published Edition 2.0 dated 27 November 2026, pinned to the source repository commit and SHA-256 values in `public/data/document-editions.json`. Other source files retain their supplied editions. Follow an explicit user-directed source update by changing the provenance and regenerating its derived text and chunks together. Keep new prose focused on the current design, organisations, functions and accountable roles.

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

Use `syncAgreementsFromModel` for an explicit copy from the financial plan. It replaces the listed financial-derived fields and instruments, including clearing earlier member, grant, sponsor and finance counts when removed. Preserve independent manual workload inputs. Show the last copied changes and the provisional counting notes; actual contributor and cohort counts remain editable. Do not infer actual counterparties from aggregate dollar amounts.

Preserve JSON plan compatibility or supply an explicit migration. `public/js/plan-state.js` owns complete-plan preparation, validation and recovery. Fresh plans and examples replace financial inputs, agreement inputs and comparisons together. Financial-only imports rebuild dependent agreement inputs and clear comparisons; full imports preserve valid custom agreement settings. Prepare and validate the whole replacement before applying it, and leave the current plan intact after an invalid import. JSON carries the complete website scenario. Current Excel-compatible XML exports carry financial inputs and formulas; imports read the stable `Inputs` field identifiers. Preserve numeric validation, missing-value handling and the absence of automatic income assumptions.

A programme multiplier describes similar nodes. Different locations need separate plans and consolidation that removes internal programme charges. Agreement counts must distinguish per-node, per-co-operative, pooled, per-funder and per-participant work. User-adjustable handling hours are planning assumptions. Statutory requirements and signatory authority depend on the selected facts and source provisions.

## Evidence and agent work

Keep source identifiers stable across the catalogue, legal register, documents and task briefs. For new factual claims, supply the source URL, date and relevant provision or page. Use current primary sources for law, eligibility, pay and investment announcements. Distinguish money planned, committed, raised, spent and reported over different periods or currencies.

Document chunk IDs derive from the source hash, locator, character offset and text. Keep legacy aliases for unchanged passages, require global uniqueness across current IDs and aliases, and check every chunk's source path and hash against its document. Reindexing unchanged sources must produce identical outputs. See `docs/source-editions.md` before replacing a published source edition.

Frame future superintelligence and federated model development as the proposal's motivation and research direction. Present observed infrastructure investment as evidence of scale and activity. Make the local ownership and dependency argument clearly attributable to the project.

Legal RAG records are retrieval and review inputs. Preserve questions, applicability conditions, provenance and unresolved facts. Agent teams can prepare drafts, reconcile schedules and assemble evidence; required decisions remain with the authorised organisation or qualified person. Refresh source versions and funding status for a real application, offer, payroll implementation or signed instrument.

## Implementation and delivery

This is a static HTML/CSS/JavaScript app using ES modules. Use Node.js 22.18.0 or later. Install with `npm ci`; run `npm run dev`, `npm test`, `npm run check` and `npm run build` as appropriate. The development site is served from `public/` on port 3000 by default. The production build is `dist/`.

Cloudflare deployment uses the pinned `cf` CLI version `1.0.0-rc.7` and `cloudflare.config.ts`. `npm run deploy` runs tests, integrity checks and the build before `cf deploy ./dist`. Preserve that deployment path and its stop-on-failure behaviour. Report a live deployment only after observing success in the intended account.

The user has explicitly excluded changes to two-factor authentication, account access and repository/app access settings from this maintenance work. Do not enable or require two-factor authentication, restrict repository access, change branch protections or alter account policies as part of these fixes. Preserve the user's existing access setup. Keep routine implementation and verification moving within the authorised scope.

Publish no credentials, access tokens, private keys, private agreements or personal operating records. Keep authenticated deployment material in the intended secret store. Every file in `public/` becomes a public asset. Preserve `.gitignore` protections.

Keep device saving, temporary mode and the planner's device-clear action explicit. Clearing this planner's data must leave unrelated website/browser data alone. Temporary-mode settings and recovered-state messages must describe the actual browser behaviour.

Retain `LICENCE.md` and the Strange But True Public Source Licence attribution. Do not replace the licence or broaden the granted rights. Respect third-party source and dependency terms.
