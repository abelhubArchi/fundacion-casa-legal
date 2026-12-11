import { areas } from '#lib/areas.ts';
import { absUrl } from '#lib/seo.ts';

export const prerender = true;
export const trailingSlash = 'never';

export function GET() {
	const pages = ['/', '/derecho-propietario/', '/areas/', '/orientador/', '/derechos/', '/nosotros/', '/sumate/', '/contacto/', ...areas.map((a) => `/areas/${a.slug}/`)];
	const today = new Date().toISOString().slice(0, 10);
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url><loc>${absUrl(p)}</loc><lastmod>${today}</lastmod><priority>${p === '/' ? '1.0' : p.startsWith('/areas/') && p !== '/areas/' ? '0.7' : '0.8'}</priority></url>`).join('\n')}
</urlset>`;
	return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
