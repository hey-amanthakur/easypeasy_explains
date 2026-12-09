import { SITE } from '@easypeasy/shared';
import { fetchExplainersServer } from '@/lib/api';
import { HomeInteractive } from '@/components/HomeInteractive';

export const revalidate = 60;

export default async function HomePage() {
  const explainers = await fetchExplainersServer();

  return (
    <>
      <section className="pb-6 pt-9">
        <div className="epe-container grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[1.45fr_1fr]">
          <div className="epe-card flex flex-col justify-center p-6 md:p-8">
            <span className="epe-pill epe-pill-yellow mb-4 w-fit">
              ⚡ 60-SECOND FINANCE &amp; TECH EXPLAINERS
            </span>
            <h1 className="mb-4 text-3xl font-extrabold leading-[1.1] tracking-tight md:text-5xl">
              Complex Finance &amp; Tech,{' '}
              <mark className="rounded-md bg-[#facc15] px-2">Explained Like You&apos;re Five.</mark>
            </h1>
            <p className="mb-6 max-w-[52ch] text-base text-[#4b5563]">
              No jargon, no 20-minute fluff. Bite-sized analogies for credit cards, CPUs, AI, and
              smart money—built for YouTube Shorts, Instagram Reels &amp; instant answers.
            </p>

            <div className="mb-4 flex flex-wrap gap-3">
              <a
                href={SITE.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="epe-btn epe-btn-dark"
              >
                ▶ Watch on YouTube
              </a>
              <a
                href={SITE.instagramProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="epe-btn epe-btn-white"
              >
                ◎ Follow on Instagram
              </a>
            </div>

            <a
              href="#glossary"
              className="mono w-fit text-xs font-semibold text-[#4f46e5] hover:underline"
            >
              ↓ Browse AEO Explainers
            </a>
          </div>

          <div className="grid gap-5">
            <div className="epe-card epe-card-yellow flex flex-col justify-between gap-4 p-[22px]">
              <div className="flex items-start gap-3.5">
                <img
                  src="/images/mascot.jpg"
                  alt="Easy Peasy Explains mascot"
                  width={52}
                  height={52}
                  className="h-[52px] w-[52px] shrink-0 rounded-full border-[1.5px] border-[#14171f] object-cover"
                />
                <p className="text-[0.95rem] font-bold leading-snug">
                  &quot;{SITE.description}&quot;
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="epe-pill">Personal Finance</span>
                <span className="epe-pill">Tech &amp; AI</span>
              </div>
            </div>

            <div className="epe-card p-[22px]">
              <div className="epe-eyebrow mb-3">CREATOR SNAPSHOT</div>
              <div className="grid grid-cols-2 gap-3">
                {SITE.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-[10px] border border-[#e2ddd0] bg-[#faf8f2] px-3.5 py-3"
                  >
                    <div className="text-[1.35rem] font-extrabold leading-tight">
                      {metric.value}
                    </div>
                    <div className="mt-0.5 text-xs text-[#6b7280]">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <HomeInteractive initialExplainers={explainers} />
    </>
  );
}
