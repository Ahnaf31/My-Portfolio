import type { APIRoute } from 'astro';
import { articles } from '../data/content';
import { links } from '../data/site';

/** Home page, blog and the four posts (handoff doc, SEO). Needs SITE_URL at build time. */
export const GET: APIRoute = ({ site }) => {
  if (!site) {
    return new Response('<!-- Set SITE_URL to generate the sitemap -->', {
      headers: { 'Content-Type': 'application/xml' },
    });
  }

  const paths = ['/', links.blog, ...articles.map((a) => a.href)];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site).href}</loc></url>`).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml' } });
};
