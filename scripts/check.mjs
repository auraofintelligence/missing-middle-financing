import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {calculate,validateState,DEFAULT_STATE,makeWorkbookSpec} from '../public/js/model.js';
import {calculateAgreements,AGREEMENT_DEFAULTS} from '../public/js/agreements.js';

const readJson=async name=>JSON.parse(await fs.readFile(`public/data/${name}.json`,'utf8'));
const [documents,editions,legal,funding,awards,strategy,instruments,presets]=await Promise.all(['documents','document-editions','legal-sources','funding-programmes','award-guidance','strategy','instrument-catalogue','presets'].map(readJson));
const registries=[...legal.sources,...funding.options,...awards.sources,...strategy.sources];
const ids=new Set(registries.map(x=>x.id));
assert.equal(ids.size,registries.length,'Source identifiers must be unique.');
function refs(value){if(!value||typeof value!=='object')return;for(const [key,v]of Object.entries(value)){if(key==='sourceIds'||key==='candidateSourceIds')for(const id of v)assert(ids.has(id),`Unresolved reference ${id}`);else if(typeof v==='object')refs(v);}}
[funding,instruments,strategy,awards,calculateAgreements(AGREEMENT_DEFAULTS)].forEach(refs);
assert.equal(documents.documents.length,24,'The source archive contains 24 documents.');
const digest=bytes=>crypto.createHash('sha256').update(bytes).digest('hex');
const textNames=new Set(),docIds=new Set(),fileNames=new Set(),docTexts=new Map();
for(const doc of documents.documents){
  assert.equal(doc.filename,path.basename(doc.filename),'A source filename must stay inside the document archive.');
  assert.equal(doc.url,`documents/originals/${doc.filename}`);
  assert.equal(doc.textUrl,`documents/text/${doc.filename}.txt`);
  assert(!docIds.has(doc.id),`Duplicate source identifier: ${doc.id}`);docIds.add(doc.id);
  assert(!fileNames.has(doc.filename),`Duplicate source filename: ${doc.filename}`);fileNames.add(doc.filename);
  const bytes=await fs.readFile(path.join('public',doc.url));
  assert.equal(digest(bytes),doc.sha256,`Original changed: ${doc.filename}`);
  assert.equal(doc.id,`DOC-${doc.sha256.slice(0,12)}`);
  assert.equal(bytes.length,doc.bytes);
  assert(bytes.length<25*1024*1024,`Asset exceeds static hosting limit: ${doc.filename}`);
  assert(!textNames.has(doc.textUrl),`Duplicate extracted text: ${doc.textUrl}`);textNames.add(doc.textUrl);
  const textBytes=await fs.readFile(path.join('public',doc.textUrl));
  assert.equal(digest(textBytes),doc.textSha256,`Extracted text changed: ${doc.filename}`);
  assert.equal(textBytes.length,doc.textBytes);
  docTexts.set(doc.id,textBytes.toString('utf8'));
}
const originals=(await fs.readdir('public/documents/originals')).filter(name=>/\.(pdf|docx)$/i.test(name));
assert.deepEqual([...fileNames].sort(),originals.sort(),'Every original must appear exactly once in the source registry.');
for(const [filename,edition] of Object.entries(editions.editions)){
  const doc=documents.documents.find(item=>item.filename===filename);
  assert(doc,`Published source edition is missing: ${filename}`);
  assert.match(edition.sha256,/^[a-f0-9]{64}$/);
  assert.match(edition.sourceCommit,/^[a-f0-9]{40}$/);
  assert.match(edition.editionDate,/^\d{4}-\d{2}-\d{2}$/);
  assert(edition.edition,'The published source edition needs its edition number.');
  assert(edition.sourceRepository.startsWith('https://github.com/'));
  assert(edition.sourceUrl.startsWith(`${edition.sourceRepository}/blob/${edition.sourceCommit}/`),'Source URL must pin the declared repository commit.');
  assert.equal(decodeURIComponent(new URL(edition.sourceUrl).pathname.split('/').at(-1)),filename);
  assert.equal(new URL(edition.publicationUrl).protocol,'https:');
  for(const [key,value] of Object.entries(edition))assert.equal(doc[key],value,`Published edition provenance differs: ${filename}, ${key}`);
}
for(const extension of ['docx','pdf'])assert(editions.editions[`Installing-the-Missing-Middle-Plan.${extension}`],'Both published Missing Middle source formats need pinned provenance.');
const chunks=(await fs.readFile('public/data/document-chunks.jsonl','utf8')).trim().split('\n').map(JSON.parse);
const documentsById=new Map(documents.documents.map(doc=>[doc.id,doc])),chunkIds=new Set(),locations=new Set(),chunkDocuments=new Set();
let aliases=0;
for(const chunk of chunks){
  const doc=documentsById.get(chunk.documentId);
  assert(doc,`Unknown chunk source ${chunk.documentId}`);
  assert.equal(chunk.sourceSha256,doc.sha256,`Chunk points to an outdated source: ${chunk.id}`);
  assert.equal(chunk.sourcePath,doc.url,`Chunk source path differs: ${chunk.id}`);
  assert.equal(chunk.recordType,'project-source');
  assert.equal(typeof chunk.locator,'string');assert(chunk.locator.trim());
  assert(Number.isInteger(chunk.offset)&&chunk.offset>=0&&chunk.offset%2200===0,`Invalid source offset: ${chunk.id}`);
  assert.equal(typeof chunk.text,'string');assert(chunk.text.trim());
  assert(Array.from(chunk.text).length<=2200,`Oversized source chunk: ${chunk.id}`);
  assert(docTexts.get(doc.id).includes(chunk.text),`Chunk text is absent from its extracted document: ${chunk.id}`);
  assert.equal(chunk.id,`${doc.id}-${digest(`${chunk.locator}\0${chunk.offset}\0${chunk.text}`).slice(0,16)}`,`Unstable source chunk identifier: ${chunk.id}`);
  const location=JSON.stringify([doc.id,chunk.locator,chunk.offset]);
  assert(!locations.has(location),`Duplicate source location: ${chunk.id}`);locations.add(location);
  assert(Array.isArray(chunk.legacyIds),`Legacy alias list is missing: ${chunk.id}`);
  for(const id of [chunk.id,...chunk.legacyIds]){
    assert.equal(typeof id,'string');assert(id.startsWith(`${doc.id}-`),`Alias points outside its source document: ${id}`);
    assert(!chunkIds.has(id),`Duplicate chunk identifier or legacy alias: ${id}`);chunkIds.add(id);
  }
  aliases+=chunk.legacyIds.length;chunkDocuments.add(doc.id);
}
for(const doc of documents.documents)if(doc.extraction==='text available')assert(chunkDocuments.has(doc.id),`No retrieval chunks for ${doc.filename}`);
for(const option of funding.options)assert.equal(option.defaultCommittedAmountAUD,0);
for(const role of awards.roles){assert.equal(role.rateAUD,null);assert.equal(role.rateVerified,false);}
const base=calculate(DEFAULT_STATE);
assert.equal(base.revenue.total,0);assert.equal(base.heat.revenue,0);assert.equal(base.validation.complete,false);
for(const preset of presets){assert.equal(validateState(preset.state).valid,true,`Invalid preset ${preset.id}`);assert(preset.id==='local'||preset.illustrative,'Examples must identify their assumptions.');}
assert(makeWorkbookSpec(DEFAULT_STATE).sheets.length>=7);
for(const file of ['public/index.html','public/css/site.css','public/js/app.js','public/js/plan-state.js','public/downloads/Financing_Workbook.xlsx','LICENCE.md','README.md','docs/source-editions.md','docs/financial-method.md','docs/agent-workflows.md','docs/EXECUTIVE-SUMMARY.md','docs/legal-rag/README.md','docs/legal-rag/fetch-manifest.json'])await fs.access(file);
for(const name of ['sources','funding-options','award-sources']){const lines=(await fs.readFile(`docs/legal-rag/${name}.jsonl`,'utf8')).trim().split('\n');lines.forEach(JSON.parse);}
console.log(`Checked ${documents.documents.length} source documents, ${Object.keys(editions.editions).length} pinned published editions, ${chunks.length} stable source chunks with ${aliases} legacy aliases, ${ids.size} evidence records, ${instruments.instruments.length} instrument options and ${presets.length} scenarios.`);
