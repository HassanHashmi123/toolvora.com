// Runs after "next build": checks every exported page. Exits with an error so a broken page is never deployed
const fs = require('fs');
const path = require('path');
const out = path.join(__dirname, '..', 'out');
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(d, e.name);
  if (e.isDirectory()) return e.name === '_next' ? [] : walk(p);
  return e.name === 'index.html' ? [p] : [];
});
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;/g, "'").replace(/&quot;/g, '"');

const pages = new Map(walk(out)
  .map((f) => ['/' + path.relative(out, f).replace(/\\/g, '/').replace(/index\.html$/, ''), fs.readFileSync(f, 'utf8')])
  .filter(([url]) => url !== '/404/'));
const sitemap = fs.readFileSync(path.join(out, 'sitemap.xml'), 'utf8');
const errors = [];
const linked = new Set();
const seen = { title: new Map(), description: new Map() };

for (const [url, html] of pages) {
  const fail = (m) => errors.push(url + ': ' + m);
  const title = decode((html.match(/<title>([^<]*)<\/title>/) || [])[1] || '');
  const description = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  if (!title || title.length > 60) fail('title has ' + title.length + ' characters (1 to 60)');
  if (description.length < 120 || description.length > 155) fail('description has ' + description.length + ' characters (120 to 155)');
  for (const [kind, value] of [['title', title], ['description', description]]) {
    if (seen[kind].has(value)) fail('same ' + kind + ' as ' + seen[kind].get(value));
    seen[kind].set(value, url);
  }
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) fail('needs exactly one h1');
  if (!html.includes('rel="canonical"')) fail('no canonical tag');
  if (/name="robots" content="[^"]*noindex/.test(html)) fail('is noindex');
  if (!sitemap.includes(url + '</loc>')) fail('missing from sitemap.xml');
  for (const [, href] of html.matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) {
    if (/\.\w+$/.test(href)) continue;
    const target = href.endsWith('/') ? href : href + '/';
    if (!pages.has(target)) fail('broken link ' + href);
    else if (target !== url) linked.add(target);
  }
}
for (const url of pages.keys()) if (url !== '/' && !linked.has(url)) errors.push(url + ': no other page links to it');

if (errors.length) {
  console.error('SEO check failed:\n' + errors.join('\n'));
  process.exit(1);
}
console.log('SEO check passed for ' + pages.size + ' pages');
