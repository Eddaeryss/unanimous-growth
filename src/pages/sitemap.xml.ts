// sitemap.xml — lista de páginas para Google y Bing. Se genera solo con cada build.
import { SITE, services, serviceUrl } from '../data/services';

export function GET() {
    const today = new Date().toISOString().slice(0, 10);
    const pages = [
        { path: '/', priority: '1.0' },
        { path: '/servicios', priority: '0.9' },
        ...services.map((s) => ({ path: serviceUrl(s), priority: '0.8' })),
    ];
    const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url>
    <loc>${SITE}${p.path}</loc>
    <lastmod>${today}</lastmod>
    <priority>${p.priority}</priority>
  </url>`).join('\n')}
</urlset>
`;
    return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
