# Missing Middle Financing

A practical planning website for community-owned compute, learning and local services. It connects an editable financial model with staffing, funded training, voluntary contribution, useful heat and the work required to agree and deliver each funding arrangement.

The project is part of **Installing the Missing Middle** and **Ready SET Co-op**. Its starting point is a community research laboratory, educational environment, innovation workshop and productive computing utility, with local co-operative ownership and room for different arrangements in different places.

Read the [executive summary](docs/EXECUTIVE-SUMMARY.md), [financial method](docs/financial-method.md), [agreement workflow guide](docs/agent-workflows.md) and [legal evidence guide](docs/legal-rag/README.md).

The public website is [Missing Middle Financing](https://missing-middle-financing.auraofintelligence.workers.dev/). This software revision is **2.0.1**. The current Installing the Missing Middle source plan is **Edition 2.0, dated 27 November 2026**; the source edition and software revision describe different things.

## Role in Aura of Intelligence

This is the finance and agreement-planning component of **[Aura of Intelligence](https://auraofintelligence.github.io/)**, Luke Nathan Hayes's single master system for Joyful Responsible Abundance. It helps prospective community operators, hosts and funders compare community-owned AI computing, co-operative capital, staffing, funded training, heat reuse and hardware renewal within the same local plan. Its agreement tools turn financial choices into document, approval, reporting and administration work.

[Open the website](https://missing-middle-financing.auraofintelligence.workers.dev/) · [Explore the master system's project map](https://auraofintelligence.github.io/project-atlas/)

## Use the planner

| View | What it helps you decide |
| --- | --- |
| The report | The purpose, national infrastructure proposal and practical feasibility conditions |
| Your node | Installation, capital, finance terms, paid services and the resulting cash forecast |
| People & learning | Award-based staffing, training agreements, C-hours and useful recovered heat |
| Agreements | Document counts, milestones, sign-offs, reporting, capital controls and administration effort |
| Evidence | Funding routes, governing sources and questions for the selected arrangement |
| Documents | The supplied source archive, extracted text and provenance |

The local starter plan has **zero service and training income**, **zero heat sales**, **unfilled award rates** and an editable **A$6 million installation allowance**. It makes outstanding inputs visible. Example plans contain labelled trial assumptions. Amounts are in Australian dollars, excluding recoverable GST.

Calculations run in the browser. Device saving keeps the working plan in that browser's local storage. Download a JSON plan for a portable copy. Temporary mode clears the persistent device copy and keeps the working plan for the current tab session. Use the device-clear control to remove this planner's saved copy. These controls apply to this website's storage, and downloaded files remain wherever you saved them.

Starting a fresh plan or choosing an example replaces the financial and agreement state together and clears saved comparisons. Opening financial-only JSON or XML rebuilds agreement inputs from those financial inputs. A full JSON plan restores its validated agreement choices and comparisons together. An invalid import leaves the current plan intact; recovery from an invalid stored copy explains which parts were rebuilt.

### Copy financial choices into agreement work

**Use this financial plan** copies the current figures into the agreement calculator. **Last copied changes** shows what changed and the counting assumptions. The copy replaces finance counts and categories, member capital, grants, sponsors, staffing, participation, useful heat and training inputs. Removing a grant, sponsor or finance row clears its earlier copied count. Independent choices such as financing scope, grant applications, supplier packages, reporting and handling time remain in place.

An aggregate dollar amount does not identify its actual contributors. Positive member capital and grant capital therefore start as one provisional subscription and one provisional grant. Training places start as one annual planning cohort, with one partner for a partner-delivery route. Edit those provisional counts for the actual parties, awards and cohorts. A funding-contract count is copied for training only when its funded receipts are activated. The copy follows the planned or confirmed view selected in the financial model.

## Run locally

Use **Node.js 22.18.0 or later** and npm.

```sh
npm ci
npm run dev
```

Open `http://localhost:3000`. The development server serves `public/`; the `PORT` environment variable can select another port.

```sh
npm test
npm run check
npm run build
```

Tests exercise the financial calculations and agreement counts. The project check verifies the published structure and references. The build copies static assets into `dist/`, including the licence and supporting documentation. The built site has no application server or database requirement.

## Plans and spreadsheets

| Format | Contents and use |
| --- | --- |
| JSON plan | The complete website scenario, including financial inputs and agreement settings. Use **Save plan** and **Open a plan** to move it between browsers. |
| Current spreadsheet, `.xml` | An Excel-compatible XML Spreadsheet generated from the current financial inputs, with calculation formulas. Edit input cells and save in XML Spreadsheet format for import through **Open a plan**. |
| [Baseline workbook, `.xlsx`](public/downloads/Financing_Workbook.xlsx) | A conventional Excel workbook containing the starter financial model and formulas. |
| Agreement brief | The selected administration inventory, dependencies, evidence and legal-source questions for agent teams and reviewers. |

The spreadsheet and browser share `public/js/model.js` as the source for their model structure and formulas. Spreadsheet import reads the workbook's `Inputs` sheet; keep its field identifiers intact. JSON is the full-plan interchange format, including agreement settings. A current spreadsheet export covers the financial model. Excel's `.xlsx` format is available as the supplied baseline workbook; browser spreadsheet import uses `.xml`.

## Project structure

| Path | Purpose |
| --- | --- |
| `public/index.html`, `public/css/`, `public/js/app.js` | Static interface, charts, controls, local saving and exports |
| `public/js/model.js` | Financial calculation, validation and spreadsheet specification |
| `public/js/agreements.js` | Configurable administration counts, handling effort and agent briefs |
| `public/js/plan-state.js` | Validated full-plan imports, fresh starts and browser-state recovery |
| `public/data/` | Instrument catalogue, strategy, presets, legal and funding records, document registry and chunks |
| `public/documents/originals/` | 24 PDF and Word source documents, including the published Missing Middle plan in both formats |
| `public/documents/text/` | Extracted text for reading and retrieval |
| `public/data/documents.json` | File metadata, original/text SHA-256 hashes, source links and extraction status |
| `public/data/document-editions.json` | Pinned published-edition provenance for the current Missing Middle plan |
| `public/data/document-chunks.jsonl` | Stable source-linked text chunks, location identifiers and retained legacy aliases |
| `docs/legal-rag/` | Legal-source summaries, funding records, ingestion manifest and review tasks |
| `tests/` | Financial and agreement verification |

The current website model implements the latest planning directions. It supersedes historical financial assumptions in archived proposals. The Word and PDF Installing the Missing Middle plan files match the published Edition 2.0 exactly. Other source files retain their supplied editions. Inclusion in the archive does not turn an earlier assumption into a current commitment. [Source editions and checksums](docs/source-editions.md) records the pinned provenance and maintenance process.

Source chunk identifiers use their document hash, page or paragraph, character offset and text. Adding another document leaves existing identifiers intact. Legacy aliases retain earlier references for unchanged source passages. `npm run check` verifies original and extracted-text hashes, published-edition metadata, chunk identities and unique aliases.

The legal pack contains official-source pointers, short summaries and applicability questions. Building a legal retrieval service requires acquiring the applicable full official texts, recording versions and reviewing the selected facts. The [legal evidence guide](docs/legal-rag/README.md) describes that next stage.

## Cloudflare deployment

Deployment uses the **Cloudflare `cf` CLI, pinned to `1.0.0-rc.7`** in `package-lock.json`. The configuration is `cloudflare.config.ts`, with the Worker name `missing-middle-financing` and static assets from the build output.

After configuring the intended Cloudflare account and its authorised authentication, run:

```sh
npm run deploy
```

The package command runs tests, integrity checks and the static build before `cf deploy ./dist`. A failed check stops this deployment path. The deploy command publishes to the selected Cloudflare account. Keep account credentials in the appropriate local or deployment secret store. This command uses the existing account and repository access configuration.

All files in `public/` are public website assets. Keep private agreements, personal records and credentials outside this directory and the public repository. The supplied document archive is included in the site build.

## Licence

This project uses the [Strange But True Public Source Licence](LICENCE.md). Read its permission and attribution terms before using or adapting the work. Commercial, corporate, institutional and government uses require the permission described in the licence. Third-party materials retain their own terms. See [licence provenance](docs/licence-provenance.md).
