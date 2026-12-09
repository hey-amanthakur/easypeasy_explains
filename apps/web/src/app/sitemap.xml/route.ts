import { fetchExplainersServer } from '@/lib/api';

export const revalidate = 60;

export async function GET() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://easypeasyexplains.com').replace(
    /\/$/,
    ''
  );
  const explainers = await fetchExplainersServer();

  const urls = [
    `<url><loc>${baseUrl}/</loc><changefreq>weekly</changefreq><priority>1.0</priority></url>`,
    ...explainers.map(
      (entry) =>
        `<url><loc>${baseUrl}/explainers/${entry.slug}</loc><lastmod>${entry.updatedAt}</lastmod><changefreq>monthly</changefreq><priority>0.8</priority></url>`
    ),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
}
