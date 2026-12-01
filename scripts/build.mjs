import fs from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {MODEL_VERSION} from '../public/js/model.js';
await fs.rm('dist',{recursive:true,force:true});
await fs.cp('public','dist',{recursive:true});
await fs.copyFile('LICENCE.md','dist/LICENCE.md');
await fs.mkdir('dist/rag',{recursive:true});
try {await fs.cp('docs/legal-rag','dist/rag',{recursive:true});} catch(e){if(e.code!=='ENOENT')throw e;}
for(const name of ['financial-method.md','agent-workflows.md','EXECUTIVE-SUMMARY.md','source-editions.md']){
  try {await fs.copyFile(path.join('docs',name),path.join('dist',name));} catch(e){if(e.code!=='ENOENT')throw e;}
}
console.log('Built static website in dist');
const pkg=JSON.parse(await fs.readFile('package.json','utf8'));
let sourceCommit=null;
try{sourceCommit=execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim();}catch{}
await fs.writeFile('dist/release.json',JSON.stringify({version:pkg.version,modelVersion:MODEL_VERSION,sourceCommit,evidenceDate:'2026-12-01'},null,2)+'\n');
