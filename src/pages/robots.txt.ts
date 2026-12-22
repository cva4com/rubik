/** robots.txt (T30): cho phép mọi trang trừ trang thử nghiệm /dev/, trỏ tới sitemap. */
import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  const root = new URL(base, site);
  return new Response(
    [
      'User-agent: *',
      'Allow: /',
      `Disallow: ${base}dev/`,
      '',
      `Sitemap: ${new URL('sitemap-index.xml', root).href}`,
      '',
    ].join('\n'),
    { headers: { 'content-type': 'text/plain; charset=utf-8' } },
  );
};
