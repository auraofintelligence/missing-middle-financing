# Missing Middle Financing

A practical planning website for community-owned compute, learning and local services. It connects an editable financial model with staffing, funded training, voluntary contribution, useful heat and the work required to agree and deliver each funding arrangement.

The project is part of **Installing the Missing Middle** and **Ready SET Co-op**. Its starting point is a community research laboratory, educational environment, innovation workshop and productive computing utility, with local co-operative ownership and room for different arrangements in different places.

Read the [executive summary](docs/EXECUTIVE-SUMMARY.md), [financial method](docs/financial-method.md), [agreement workflow guide](docs/agent-workflows.md) and [legal evidence guide](docs/legal-rag/README.md).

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

Calculations run in the browser. The app saves the current plan on that browser using local storage. Download a JSON plan when you want a portable copy; clearing browser data can remove the local copy.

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
| `public/data/` | Instrument catalogue, strategy, presets, legal and funding records, document registry and chunks |
| `public/documents/originals/` | All 24 supplied PDF and Word documents, preserved as source editions |
| `public/documents/text/` | Extracted text for reading and retrieval |
| `public/data/documents.json` | File metadata, SHA-256 hashes, source links and extraction status |
| `public/data/document-chunks.jsonl` | Source-linked text chunks with document and location identifiers |
| `docs/legal-rag/` | Legal-source summaries, funding records, ingestion manifest and review tasks |
| `tests/` | Financial and agreement verification |

The current website model implements the latest planning directions. It supersedes historical financial assumptions in the archived proposals. The original files preserve their supplied editions; their inclusion does not turn every earlier assumption into a current commitment.

The legal pack contains official-source pointers, short summaries and applicability questions. Building a legal retrieval service requires acquiring the applicable full official texts, recording versions and reviewing the selected facts. The [legal evidence guide](docs/legal-rag/README.md) describes that next stage.

## Cloudflare deployment

Deployment uses the **Cloudflare `cf` CLI, pinned to `1.0.0-rc.7`** in `package-lock.json`. The configuration is `cloudflare.config.ts`, with the Worker name `missing-middle-financing` and static assets from the build output.

After configuring the intended Cloudflare account and its authorised authentication, run:

```sh
npm run deploy
```

The package command runs `npm run build` followed by `cf deploy ./dist`. The deploy command publishes to the selected Cloudflare account. Keep account credentials in the appropriate local or deployment secret store. The repository contains the deployment configuration; a live deployment URL must be confirmed from an actual successful deployment.

All files in `public/` are public website assets. Keep private agreements, personal records and credentials outside this directory and the public repository. The supplied document archive is included in the site build.

## Licence

This project uses the [Strange But True Public Source Licence](LICENCE.md). Read its permission and attribution terms before using or adapting the work. Commercial, corporate, institutional and government uses require the permission described in the licence. Third-party materials retain their own terms. See [licence provenance](docs/licence-provenance.md).
