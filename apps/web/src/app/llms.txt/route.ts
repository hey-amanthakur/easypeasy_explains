import { SITE } from '@easypeasy/shared';
import { fetchExplainersServer } from '@/lib/api';

export const revalidate = 60;

export async function GET() {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://easypeasyexplains.com').replace(
    /\/$/,
    ''
  );
  const explainers = await fetchExplainersServer();

  const lines = [
    `# ${SITE.brandName} (${SITE.handle})`,
    '',
    `> ${SITE.tagline} ${SITE.description}`,
    '',
    `- Website: ${baseUrl}/`,
    `- YouTube: ${SITE.youtubeChannelUrl}`,
    `- Instagram: ${SITE.instagramProfileUrl}`,
    '',
    '## AEO Explainers',
    '',
    ...explainers.map(
      (entry) =>
        `- [${entry.question}](${baseUrl}/explainers/${entry.slug}): ${entry.tldr} (YouTube: ${entry.youtubeUrl} | Instagram: ${entry.instagramUrl})`
    ),
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
