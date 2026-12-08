import { readFile, readdir, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=fileURLToPath(new URL('../',import.meta.url));
const dist=path.join(root,'dist');
const data=JSON.parse(await readFile(path.join(root,'data/site.json'),'utf8'));
assert(data.profile.name && data.profile.scholar);
assert(data.papers.length>0);
assert.equal(new Set(data.papers.map(p=>p.id)).size,data.papers.length,'Duplicate paper IDs');
for(const p of data.papers){
  assert(p.authors.includes(data.profile.name),`Owner missing from ${p.id}`);
  for(const key of ['title','venue','year','doi','url','summary','image','imageAlt']) assert(p[key],`${p.id}: missing ${key}`);
  for(const key of ['url','pdf','code']) if(p[key]) assert.equal(new URL(p[key]).protocol,'https:',`Invalid ${key}`);
}
async function files(dir){return (await Promise.all((await readdir(dir,{withFileTypes:true})).map(e=>e.isDirectory()?files(path.join(dir,e.name)):path.join(dir,e.name)))).flat();}
let checked=0;
for(const file of (await files(dist)).filter(f=>f.endsWith('.html'))){
  const html=await readFile(file,'utf8');
  assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,`One h1 required: ${file}`);
  const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
  assert.equal(new Set(ids).size,ids.length,`Duplicate IDs: ${file}`);
  for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    const url=m[1].replaceAll('&amp;','&');
    if(/^(?:https?:|mailto:)/.test(url)) continue;
    if(url.startsWith('#')){assert(ids.includes(url.slice(1)),`Broken anchor ${url}`);continue;}
    assert(!url.startsWith('/'),`Root absolute URL breaks project Pages: ${url}`);
    const target=path.resolve(path.dirname(file),decodeURIComponent(url.split('#')[0]));
    assert(target.startsWith(dist+path.sep),`Path escapes dist: ${url}`);
    assert((await stat(target)).isFile(),`Missing local link: ${url}`);
    checked++;
  }
  for(const img of html.matchAll(/<img\b[^>]*>/g)) assert(/alt="[^"]+"/.test(img[0]),'Image alt missing');
}
const home=await readFile(path.join(dist,'index.html'),'utf8');
assert.equal((home.match(/data-paper /g)||[]).length,data.papers.length);
assert(!/Da Li's CV|Da_Li_pic|li944104439/.test(home),'Reference personal content leaked');
const css=await readFile(path.join(dist,'assets/css/academic.css'),'utf8');
assert(css.includes('--page: #fff;'));
assert(!css.includes('data-theme="dark"'),'White theme must stay fixed');
for(const m of css.matchAll(/url\("?([^"\)]+)"?\)/g)) assert((await stat(path.resolve(dist,'assets/css',m[1]))).isFile(),'Missing CSS asset');
console.log(`PASS: ${data.papers.length} publications; ${checked} local links/assets; IDs, alt text, fixed white theme, and project-relative paths.`);
