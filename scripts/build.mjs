import { readFile, writeFile, mkdir, cp } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../', import.meta.url));
const data = JSON.parse(await readFile(path.join(root, 'data/site.json'), 'utf8'));
const { profile, papers, news } = data;
const out = path.join(root, 'dist');
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function safeUrl(value) {
  if (!value || /^(?:https?:|mailto:)/i.test(value)) return value || '';
  if (/^[a-z][a-z0-9+.-]*:/i.test(value) || value.startsWith('//') || value.startsWith('/') || value.split(/[\\/]/).includes('..')) throw new Error(`Unsafe URL: ${value}`);
  return value;
}
const asset = (url, base) => /^(?:https?:|mailto:)/i.test(safeUrl(url)) ? url : base + url;
const ext = (url, label, extra='') => `<a href="${esc(safeUrl(url))}" target="_blank" rel="noopener noreferrer"${extra}>${label}</a>`;
const icon = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 3 1 9l11 6 9-4.9V17h2V9L12 3Zm-7 10v5c3.8 3.1 10.2 3.1 14 0v-5l-7 3.8L5 13Z"/></svg>';
function bibtex(p) {
  const type = p.id === 'psft' ? 'article' : 'inproceedings';
  const tex = value => String(value).replace(/[&%_#]/g, char => '\\' + char);
  return `@${type}{${p.id.replace(/-/g,'')}${p.year},\n  title = {{${tex(p.title)}}},\n  author = {${tex(p.authors.join(' and '))}},\n  ${type === 'article' ? 'journal' : 'booktitle'} = {${tex(p.venue)}},\n  year = {${p.year}},${p.pages ? `\n  pages = {${p.pages.replace('–','--')}},` : ''}\n  doi = {${p.doi}},\n  url = {${p.url}}\n}`;
}
function paper(p, base, citations=false) {
  return `<li data-paper data-search="${esc([p.title,...p.authors,p.venue,p.year].join(' ').toLowerCase())}"><article class="paper" id="${esc(p.id)}">
  <a class="paper-figure" href="${esc(asset(p.image,base))}" aria-label="Enlarge ${esc(p.imageAlt)}"><figure><img src="${esc(asset(p.image,base))}" alt="${esc(p.imageAlt)}" width="${p.imageWidth}" height="${p.imageHeight}" loading="lazy">${p.imageCaption ? `<figcaption>${esc(p.imageCaption)}</figcaption>` : ''}</figure></a>
  <div class="paper-text"><h3>${ext(p.url,esc(p.title))}</h3>
  <p class="paper-authors">${p.authors.map(a=>a===profile.name ? `<strong>${esc(a)}</strong>` : esc(a)).join(', ')}</p>
  <p class="paper-venue"><em title="${esc(p.venue)}">${esc(p.displayVenue)}</em>, ${p.year}${p.pages ? `, pp. ${esc(p.pages)}` : ''}</p>
  <div class="paper-links">${ext(p.url,'Paper')}${p.pdf ? ext(p.pdf,'PDF') : ''}${p.code ? ext(p.code,'Code') : ''}${ext('https://doi.org/'+p.doi,'DOI')}</div>
  <p class="paper-summary">${esc(p.summary)}</p>
  ${citations ? `<details class="citation"><summary>BibTeX</summary><pre><code>${esc(bibtex(p))}</code></pre></details>` : ''}</div></article></li>`;
}
function newsTable(items) {
  return `<div class="news"><div class="table-responsive"><table><tbody>${items.map(n=>`<tr><th scope="row"><time datetime="${esc(n.date)}">${esc(n.dateLabel)}</time></th><td>${esc(n.before || '')}${ext(n.url,esc(n.linkText))}${esc(n.after || '')}</td></tr>`).join('\n')}</tbody></table></div></div>`;
}
function page(current, content) {
  const base = current === 'About' ? './' : '../';
  const title = current === 'About' ? profile.name : `${current} | ${profile.name}`;
  const nav = [['About','index.html'],['Publications','publications/index.html'],['News','news/index.html']];
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light">
<title>${esc(title)}</title><meta name="author" content="${esc(profile.name)}"><meta name="description" content="${esc(profile.description)}"><meta name="theme-color" content="#ffffff">
<link rel="icon" href="${base}assets/img/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="${base}assets/css/academic.css"><script defer src="${base}assets/js/search.js"></script></head>
<body><a class="skip-link" href="#main">Skip to content</a><nav class="site-nav" aria-label="Main navigation">${current!=='About' ? `<a class="site-name" href="${base}index.html">${esc(profile.name)}</a>` : ''}<div class="site-nav-links">${nav.map(([label,url])=>`<a href="${base}${url}"${label===current ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</div></nav>
<main id="main" class="site-content${current==='About' ? '' : ' inner-page'}">${content(base)}</main>
<footer class="site-footer"><p>${ext(profile.scholar,'Google Scholar')} · ${esc(profile.affiliation)}</p><div class="footer-line"><span>© ${data.copyrightYear} ${esc(profile.name)}. Layout adapted from ${ext('https://dali936.github.io/','Da Li')} and ${ext('https://github.com/alshedivat/al-folio','al-folio')}.</span><a href="${base}credits.html">Credits</a></div></footer></body></html>\n`;
}
await mkdir(out,{recursive:true});
await cp(path.join(root,'assets'),path.join(out,'assets'),{recursive:true});
await writeFile(path.join(out,'.nojekyll'),'');
await writeFile(path.join(out,'index.html'),page('About',base=>{
  const contacts = [profile.email ? ext('mailto:'+profile.email,'Email') : '',ext(profile.scholar,icon+' Google Scholar'),profile.github ? ext(profile.github,'GitHub') : '',profile.cv ? `<a href="${esc(asset(profile.cv,base))}">CV</a>` : ''].join('');
  const portrait = profile.photo ? `<a class="portrait" href="${esc(asset(profile.photo,base))}" aria-label="View profile image"><figure><img src="${esc(asset(profile.photo,base))}" alt="${esc(profile.photoAlt)}" width="256" height="256" fetchpriority="high"></figure></a>` : '<div class="portrait portrait-placeholder" role="img" aria-label="Profile photo to be added">Photo to be added</div>';
  return `<header class="intro"><h1>${esc(profile.name)}</h1>${portrait}<div class="biography"><p>I am at ${ext(profile.affiliationUrl,esc(profile.affiliation))}. My research interests include ${esc(profile.researchInterest)}.</p>${profile.biography.map(p=>`<p>${esc(p)}</p>`).join('')}${profile.role ? `<p>${esc(profile.role)}</p>` : ''}<nav class="contact-links" aria-label="Contact and profiles">${contacts}</nav></div></header>
  <section class="news-panel" aria-labelledby="news-heading"><div class="section-heading"><h2 id="news-heading">Recent News</h2><a href="${base}news/index.html">All news</a></div>${newsTable(news.slice(0,3))}</section>
  <section class="research" aria-labelledby="research-heading"><div class="section-heading"><h2 id="research-heading">Research</h2><a href="${base}publications/index.html">All publications</a></div><ol class="bibliography">${papers.map(p=>paper(p,base)).join('\n')}</ol></section>`;
}));
await mkdir(path.join(out,'publications'),{recursive:true});
await writeFile(path.join(out,'publications/index.html'),page('Publications',base=>`<header class="page-heading"><h1>Publications</h1><div><label class="sr-only" for="bibsearch">Search publications</label><input id="bibsearch" type="search" placeholder="Search publications" aria-describedby="search-status"></div></header><p class="publication-note">${ext(profile.scholar,'Google Scholar')} · <a href="${base}publications.bib" download>Download BibTeX</a></p><p class="sr-only" id="search-status" role="status" aria-live="polite">${papers.length} publications</p><p id="no-results" hidden>No matching publications. Try another title, author, venue, or year.</p><div class="publications">${[...new Set(papers.map(p=>p.year))].sort((a,b)=>b-a).map(y=>`<section class="publication-year" data-year><h2 class="bibliography">${y}</h2><ol class="bibliography">${papers.filter(p=>p.year===y).map(p=>paper(p,base,true)).join('\n')}</ol></section>`).join('')}</div>`));
await mkdir(path.join(out,'news'),{recursive:true});
await writeFile(path.join(out,'news/index.html'),page('News',()=>`<header class="page-heading"><h1>News</h1></header>${newsTable(news)}`));
await writeFile(path.join(out,'publications.bib'),papers.map(bibtex).join('\n\n')+'\n');
const credits = page('About',()=>`<div class="inner-page"><header class="page-heading"><h1>Credits</h1></header><p>The layout and stylesheet are adapted from ${ext('https://github.com/Dali936/dali936.github.io','Da Li’s academic homepage')}, based on ${ext('https://github.com/alshedivat/al-folio','al-folio')}. This version uses static HTML rather than Jekyll.</p><p>Source code: <a href="./LICENSE">MIT license</a>. Lato typeface: <a href="./assets/fonts/lato/OFL.txt">SIL Open Font License</a>.</p><p>The profile avatar comes from the linked Google Scholar profile; it is not a photographic portrait. The PSFT thumbnail is from the ${ext('https://github.com/Dali936/dali936.github.io/blob/main/assets/img/publication_preview/psft.png','reference source repository')}. The PIT and ESD thumbnails are original topic illustrations, not figures or experimental results from the papers.</p><p>Publication metadata was checked against Google Scholar, arXiv, and publisher-deposited Crossref records on ${data.verifiedOn}. PSFT is listed as the current arXiv version. Da Li’s homepage separately reports PRCV 2026 acceptance.</p><p><a href="./index.html">Back to homepage</a></p></div>`);
await writeFile(path.join(out,'credits.html'),credits);
await cp(path.join(root,'LICENSE'),path.join(out,'LICENSE'));
console.log(`Built ${papers.length} publications and ${news.length} news entries in dist/.`);
