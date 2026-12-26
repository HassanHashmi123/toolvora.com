import { tools, SITE, UPDATED } from '../../lib/tools';
import { posts } from '../../lib/posts';
export const dynamic = 'force-static';
// Route handler instead of app/sitemap.js: Next 14 dev server 500s on sitemap.js with output: 'export'
export function GET() {
  const newest = posts.map((p) => p.updated || p.date).sort().pop();
  const pages = [
    ...['', 'tools/', 'about/', 'contact/', 'privacy-policy/', 'terms/', 'disclaimer/'].map((p) => [p, UPDATED]),
    ['blog/', newest],
    ...tools.map((t) => [`tools/${t.slug}/`, UPDATED]),
    ...posts.map((p) => [`blog/${p.slug}/`, p.updated || p.date]),
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map(([p, d]) => `<url><loc>${SITE}/${p}</loc><lastmod>${d}</lastmod></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
}
