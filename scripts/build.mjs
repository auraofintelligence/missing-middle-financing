import fs from 'node:fs/promises';
import path from 'node:path';
await fs.rm('dist',{recursive:true,force:true});
await fs.cp('public','dist',{recursive:true});
await fs.copyFile('LICENCE.md','dist/LICENCE.md');
await fs.mkdir('dist/rag',{recursive:true});
try {await fs.cp('docs/legal-rag','dist/rag',{recursive:true});} catch(e){if(e.code!=='ENOENT')throw e;}
for(const name of ['financial-method.md','agent-workflows.md','EXECUTIVE-SUMMARY.md']){
  try {await fs.copyFile(path.join('docs',name),path.join('dist',name));} catch(e){if(e.code!=='ENOENT')throw e;}
}
console.log('Built static website in dist');
