# Source editions and integrity

The source archive contains 24 documents. The current **Installing the Missing Middle plan is Edition 2.0, dated 27 November 2026**, in Word and PDF. This source edition is distinct from the financing website's software revision.

Both published files were copied exactly from [Missing Middle Infrastructure](https://github.com/auraofintelligence/missing-middle-infrastructure) at [commit 925854729caa8ef70ec19b24b79d2450b0bfaea7](https://github.com/auraofintelligence/missing-middle-infrastructure/commit/925854729caa8ef70ec19b24b79d2450b0bfaea7). Their provenance is recorded in `public/data/document-editions.json` and carried into `public/data/documents.json`.

| Format | Pinned source | SHA-256 |
| --- | --- | --- |
| Word | [Installing-the-Missing-Middle-Plan.docx](https://github.com/auraofintelligence/missing-middle-infrastructure/blob/925854729caa8ef70ec19b24b79d2450b0bfaea7/downloads/Installing-the-Missing-Middle-Plan.docx) | `e6e46b4a5ba19e8059b1a1908b802b99307f8b776b96c0d9e6bc618f1a89ccab` |
| PDF | [Installing-the-Missing-Middle-Plan.pdf](https://github.com/auraofintelligence/missing-middle-infrastructure/blob/925854729caa8ef70ec19b24b79d2450b0bfaea7/downloads/Installing-the-Missing-Middle-Plan.pdf) | `56b2742b7ea1276f278df2d6d133cff0043afdf14affc175c018f504c96563da` |

The other source files retain their supplied editions. Git history preserves earlier committed source versions. An archived proposal records its own assumptions and context; the current adopted website model determines the live calculator's behaviour.

## What the checks establish

`npm run check` verifies that every original is registered once, its byte count and SHA-256 match the registry, and its extracted text has the recorded byte count and SHA-256. Published-edition records must match the file registry and point to their declared source repository commit.

Each retrieval chunk carries its source document ID, original-file SHA-256, source path, page or paragraph locator, character offset and text. The check recomputes its stable ID, verifies that its text appears in the extracted document, and rejects duplicate locations, current IDs or legacy aliases. Every document with extracted text must have retrieval chunks.

These checks establish file and reference integrity. A financial, legal or operational claim still needs assessment against its source edition and the actual project facts.

## Stable references

Document IDs use the first 12 hexadecimal characters of the original file's SHA-256. A chunk ID combines that document ID with a digest of the locator, character offset and chunk text. Adding an unrelated source document therefore does not renumber existing chunks.

Earlier chunk IDs are retained as `legacyIds` when the exact source, locator, offset where available and text still match. Aliases do not transfer between changed document editions. A new edition has its own original-file hash and document ID, so a reviewer can tell which text a citation used.

## Updating a source edition

1. Obtain the intended published files and identify the exact source commit, edition and date.
2. Record the repository URLs and each original-file SHA-256 in `public/data/document-editions.json`.
3. Replace only the selected source files. Retain other supplied editions unchanged.
4. Regenerate text and indexes with `python scripts/index-documents.py`. This extraction command requires a Python environment containing PyMuPDF, imported as `fitz`; it is separate from the normal npm website build.
5. Run the indexer again and verify that the second run makes no changes to the generated registry, text or chunk files.
6. Run `npm test` and `npm run check`, then inspect the source links, source-edition labels and any affected current-model statements.

The indexer rejects a published file that differs from its declared checksum. The deployment command runs the tests and integrity checks before building and publishing the website.
