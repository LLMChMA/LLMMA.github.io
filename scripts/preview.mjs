import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = path.resolve(fileURLToPath(new URL('../dist/',import.meta.url)));
const port = Number(process.env.PORT || 4173);
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.bib':'text/plain; charset=utf-8','.txt':'text/plain; charset=utf-8'};
http.createServer(async (req,res)=>{
  try {
    let urlPath = decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    let target = path.resolve(root,'.'+urlPath);
    if (target!==root && !target.startsWith(root+path.sep)) {res.writeHead(403);res.end('Forbidden');return;}
    if ((await stat(target)).isDirectory()) target=path.join(target,'index.html');
    const body=await readFile(target);
    res.writeHead(200,{'Content-Type':types[path.extname(target)]||'application/octet-stream','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});
    res.end(body);
  } catch {res.writeHead(404,{'Content-Type':'text/plain; charset=utf-8'});res.end('Not found');}
}).listen(port,'127.0.0.1',()=>console.log(`Local: http://127.0.0.1:${port}/`));
