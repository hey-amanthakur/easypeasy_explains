import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SITE } from '@easypeasy/shared';
import { fetchExplainerBySlugServer, fetchExplainersServer } from '@/lib/api';

export const revalidate = 60;

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const entry = await fetchExplainerBySlugServer(params.slug);
  if (!entry) return { title: `Not Found | ${SITE.brandName}` };
  return {
    title: `${entry.question} | ${SITE.brandName}`,
    description: entry.tldr,
  };
}

export default async function ExplainerDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const all = await fetchExplainersServer();
  const entry = all.find((item) => item.slug === params.slug);
  if (!entry) notFound();

  const related = all.filter((item) => item.slug !== entry.slug).slice(0, 3);
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://easypeasyexplains.com').replace(
    /\/$/,
    ''
  );
  const pageUrl = `${siteUrl}/explainers/${entry.slug}`;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: entry.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `${entry.tldr} ${entry.analogyText}`,
          },
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: entry.question,
      description: entry.tldr,
      dateModified: entry.updatedAt,
      author: { '@type': 'Organization', name: SITE.brandName },
      mainEntityOfPage: pageUrl,
    },
  ];

  return (
    <article className="pb-3 pt-9">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="epe-container max-w-[780px]">
        <Link href="/#glossary" className="text-sm font-semibold text-[#4f46e5] hover:underline">
          ← Back to all explainers
        </Link>

        <div className="mt-5">
          <span className="epe-pill epe-pill-yellow">{entry.category}</span>
        </div>

        <h1 className="mb-2 mt-3.5 text-3xl font-extrabold leading-tight tracking-tight md:text-[2.55rem]">
          {entry.question}
        </h1>
        <p className="mono mb-6 text-xs text-[#6b7280]">
          By {SITE.brandName} ({SITE.handle}) · Updated {entry.updatedAt}
        </p>

        <div className="grid gap-[18px]">
          <section className="epe-card p-6">
            <div className="epe-eyebrow mb-2.5">EASY PEASY TL;DR ANSWER</div>
            <p className="text-base leading-relaxed">{entry.tldr}</p>
          </section>

          <section className="epe-card epe-card-yellow-pale p-6">
            <h2 className="mb-2 text-[1.05rem] font-extrabold">💡 {entry.analogyTitle}</h2>
            <p className="text-[0.96rem] leading-relaxed">{entry.analogyText}</p>
          </section>

          <section className="epe-card epe-card-cream p-6">
            <h2 className="mb-3 text-[1.05rem] font-extrabold">Key Takeaways</h2>
            <ul className="grid gap-2.5 text-[0.94rem]">
              {entry.takeaways.map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <span
                    className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-[1.5px] border-[#4f46e5] text-xs font-extrabold text-[#4f46e5]"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="epe-card epe-card-dark flex flex-wrap items-center justify-between gap-4 px-6 py-5">
            <div>
              <div className="mono mb-1 text-xs font-bold tracking-wider text-[#facc15]">
                WATCH THE VIDEO VERSION ({entry.videoDuration})
              </div>
              <div className="text-[1.05rem] font-extrabold">{entry.videoTitle}</div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={entry.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="epe-btn epe-btn-yellow"
              >
                ▶ Watch on YouTube ↗
              </a>
              <a
                href={entry.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="epe-btn epe-btn-white"
              >
                ◎ Watch on Instagram ↗
              </a>
            </div>
          </section>

          {entry.details.length > 0 && (
            <section className="mt-2 space-y-3 text-[0.95rem] leading-relaxed text-[#4b5563]">
              {entry.details.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          )}
        </div>

        {related.length > 0 && (
          <section className="mt-10">
            <h2 className="mb-4 text-lg font-extrabold">More Easy Peasy Explainers</h2>
            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.slug}
                  href={`/explainers/${item.slug}`}
                  className="epe-card p-4 transition hover:-translate-x-0.5 hover:-translate-y-0.5"
                >
                  <div className="epe-eyebrow mb-1.5 text-[0.68rem]">{item.category}</div>
                  <div className="text-sm font-extrabold leading-snug">{item.question}</div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
