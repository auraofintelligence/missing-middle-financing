import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
const root = path.resolve('public');
const mime = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.json':'application/json; charset=utf-8','.jsonl':'application/x-ndjson','.svg':'image/svg+xml','.pdf':'application/pdf','.docx':'application/vnd.openxmlformats-officedocument.wordprocessingml.document','.xlsx':'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','.xml':'application/xml','.md':'text/plain; charset=utf-8'};
const server = http.createServer(async (req,res) => {
  try {
    const url = new URL(req.url,'http://localhost');
    if(url.pathname==='/release.json'){const pkg=JSON.parse(await fs.readFile('package.json','utf8'));res.writeHead(200,{'Content-Type':'application/json','Cache-Control':'no-store'});res.end(JSON.stringify({version:pkg.version,sourceCommit:null,environment:'local preview'}));return;}
    const name = decodeURIComponent(url.pathname)==='/'?'index.html':decodeURIComponent(url.pathname).slice(1);
    const extra=name==='LICENCE.md'?path.resolve('LICENCE.md'):name.startsWith('rag/')?path.resolve('docs/legal-rag',name.slice(4)):['financial-method.md','agent-workflows.md','EXECUTIVE-SUMMARY.md','source-editions.md'].includes(name)?path.resolve('docs',name):null;
    const target=extra||path.resolve(root,name);
    if(extra&&name.startsWith('rag/')&&!target.startsWith(path.resolve('docs/legal-rag')+path.sep))throw new Error('Invalid path');
    if(!extra&&!target.startsWith(root+path.sep))throw new Error('Invalid path');
    const data=await fs.readFile(target);
    res.writeHead(200,{'Content-Type':mime[path.extname(target)]||'application/octet-stream','Cache-Control':'no-store'});res.end(data);
  } catch {res.writeHead(404,{'Content-Type':'text/plain'});res.end('File not found');}
});
const portFlag=process.argv.indexOf('--port');
const port=Number(portFlag>=0?process.argv[portFlag+1]:process.env.PORT)||3000;
server.listen(port,'0.0.0.0',()=>console.log(`Missing Middle preview ready on ${port}`));
