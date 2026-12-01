import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import {calculate,validateState,DEFAULT_STATE,makeWorkbookSpec} from '../public/js/model.js';
import {calculateAgreements,AGREEMENT_DEFAULTS} from '../public/js/agreements.js';

const readJson=async name=>JSON.parse(await fs.readFile(`public/data/${name}.json`,'utf8'));
const [documents,legal,funding,awards,strategy,instruments,presets]=await Promise.all(['documents','legal-sources','funding-programmes','award-guidance','strategy','instrument-catalogue','presets'].map(readJson));
const registries=[...legal.sources,...funding.options,...awards.sources,...strategy.sources];
const ids=new Set(registries.map(x=>x.id));
assert.equal(ids.size,registries.length,'Source identifiers must be unique.');
function refs(value){if(!value||typeof value!=='object')return;for(const [key,v]of Object.entries(value)){if(key==='sourceIds'||key==='candidateSourceIds')for(const id of v)assert(ids.has(id),`Unresolved reference ${id}`);else if(typeof v==='object')refs(v);}}
[funding,instruments,strategy,awards,calculateAgreements(AGREEMENT_DEFAULTS)].forEach(refs);
assert.equal(documents.documents.length,24,'The supplied source archive contains 24 original documents.');
const textNames=new Set();
for(const doc of documents.documents){
  const bytes=await fs.readFile(path.join('public',doc.url));
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),doc.sha256,`Original changed: ${doc.filename}`);
  assert.equal(bytes.length,doc.bytes);
  assert(bytes.length<25*1024*1024,`Asset exceeds static hosting limit: ${doc.filename}`);
  assert(!textNames.has(doc.textUrl),`Duplicate extracted text: ${doc.textUrl}`);textNames.add(doc.textUrl);
  await fs.access(path.join('public',doc.textUrl));
}
const docIds=new Set(documents.documents.map(d=>d.id));
const chunks=(await fs.readFile('public/data/document-chunks.jsonl','utf8')).trim().split('\n').map(JSON.parse);
for(const chunk of chunks)assert(docIds.has(chunk.documentId),`Unknown chunk source ${chunk.documentId}`);
for(const option of funding.options)assert.equal(option.defaultCommittedAmountAUD,0);
for(const role of awards.roles){assert.equal(role.rateAUD,null);assert.equal(role.rateVerified,false);}
const base=calculate(DEFAULT_STATE);
assert.equal(base.revenue.total,0);assert.equal(base.heat.revenue,0);assert.equal(base.validation.complete,false);
for(const preset of presets){assert.equal(validateState(preset.state).valid,true,`Invalid preset ${preset.id}`);assert(preset.id==='local'||preset.illustrative,'Examples must identify their assumptions.');}
assert(makeWorkbookSpec(DEFAULT_STATE).sheets.length>=7);
for(const file of ['public/index.html','public/css/site.css','public/js/app.js','public/downloads/Financing_Workbook.xlsx','LICENCE.md','README.md','docs/financial-method.md','docs/agent-workflows.md','docs/EXECUTIVE-SUMMARY.md','docs/legal-rag/README.md','docs/legal-rag/fetch-manifest.json'])await fs.access(file);
for(const name of ['sources','funding-options','award-sources']){const lines=(await fs.readFile(`docs/legal-rag/${name}.jsonl`,'utf8')).trim().split('\n');lines.forEach(JSON.parse);}
console.log(`Checked ${documents.documents.length} preserved originals, ${chunks.length} source chunks, ${ids.size} evidence records, ${instruments.instruments.length} instrument options and ${presets.length} scenarios.`);
