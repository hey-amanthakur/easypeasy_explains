import { SEED_EXPLAINERS, type ExplainerItem } from '@easypeasy/shared';

export const PUBLIC_API_BASE = (process.env.NEXT_PUBLIC_API_URL || '/backend-api').replace(
  /\/$/,
  ''
);

export function getServerApiBase(): string {
  return (
    process.env.API_SERVER_URL ||
    process.env.NEXT_PUBLIC_API_SERVER_URL ||
    ''
  ).replace(/\/$/, '');
}

export async function fetchExplainersServer(): Promise<ExplainerItem[]> {
  const apiBase = getServerApiBase();
  if (apiBase && !apiBase.includes('REPLACE_WITH_YOUR_ID')) {
    try {
      const res = await fetch(`${apiBase}/explainers`, {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) {
        const data = (await res.json()) as ExplainerItem[];
        if (Array.isArray(data) && data.length > 0) return data;
      }
    } catch {
      // Fallback to shared seed explainers
    }
  }
  return SEED_EXPLAINERS;
}

export async function fetchExplainerBySlugServer(
  slug: string
): Promise<ExplainerItem | undefined> {
  const all = await fetchExplainersServer();
  return all.find((item) => item.slug === slug);
}
