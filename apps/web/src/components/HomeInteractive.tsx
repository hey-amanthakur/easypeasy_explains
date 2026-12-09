'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { SITE, type ExplainerItem } from '@easypeasy/shared';
import { PUBLIC_API_BASE } from '@/lib/api';

interface HomeInteractiveProps {
  initialExplainers: ExplainerItem[];
}

export function HomeInteractive({ initialExplainers }: HomeInteractiveProps) {
  const [explainers, setExplainers] = useState<ExplainerItem[]>(initialExplainers);
  const [videoFilter, setVideoFilter] = useState<string>('All');
  const [glossaryFilter, setGlossaryFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [partnerStatus, setPartnerStatus] = useState<string>('');
  const [suggestStatus, setSuggestStatus] = useState<string>('');
  const [newsletterStatus, setNewsletterStatus] = useState<string>('');

  // Live sync AEO Explainer Hub from NestJS backend via Netlify /backend-api proxy
  useEffect(() => {
    let active = true;
    fetch(`${PUBLIC_API_BASE}/explainers`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setExplainers(data as ExplainerItem[]);
        }
      })
      .catch(() => {
        // Keep SSR/seed explainers if API is unreachable
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredVideos = useMemo(() => {
    const featured = explainers.filter((item) => item.featuredVideo);
    if (videoFilter === 'All' || videoFilter === 'Shorts & Reels') return featured;
    return featured.filter((item) => item.category === videoFilter);
  }, [explainers, videoFilter]);

  const filteredGlossary = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return explainers.filter((entry) => {
      const matchesCat = glossaryFilter === 'All' || entry.category === glossaryFilter;
      const matchesSearch =
        !q ||
        `${entry.question} ${entry.tldr} ${entry.analogyText}`.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [explainers, glossaryFilter, searchQuery]);

  async function submitFirstPartyForm(
    endpoint: 'partner' | 'suggest' | 'newsletter',
    form: HTMLFormElement,
    setStatus: (msg: string) => void
  ) {
    setStatus('Sending...');
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const res = await fetch(`${PUBLIC_API_BASE}/forms/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = (await res.json()) as { message?: string };
      if (res.ok) {
        form.reset();
        setStatus(data.message || 'Submitted successfully!');
      } else {
        setStatus(data.message || 'Submission failed. Please check your inputs.');
      }
    } catch {
      setStatus('Could not reach backend API. Please try again.');
    }
  }

  return (
    <>
      {/* Featured Shorts, Reels & Explainers */}
      <section id="videos" className="py-9">
        <div className="epe-container">
          <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
            <div>
              <div className="epe-eyebrow">VIDEO LIBRARY</div>
              <h2 className="my-1.5 text-2xl font-extrabold tracking-tight md:text-3xl">
                Featured Shorts, Reels &amp; Explainers
              </h2>
              <p className="max-w-[58ch] text-[0.95rem] text-[#4b5563]">
                Tap any card to jump straight to the exact YouTube Short or Instagram Reel—zero
                heavy embeds, instant load.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter videos">
              {['All', 'Personal Finance', 'Tech & Hardware', 'Shorts & Reels'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setVideoFilter(tab)}
                  className={`rounded-lg border-[1.5px] border-[#14171f] px-3.5 py-1.5 text-xs font-semibold shadow-[1px_1px_0px_#14171f] transition ${
                    videoFilter === tab
                      ? 'bg-[#14171f] text-white'
                      : 'bg-white text-[#14171f]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-3">
            {filteredVideos.map((video) => (
              <article
                key={video.slug}
                className="epe-card flex flex-col justify-between overflow-hidden"
              >
                <div className="flex items-center justify-between gap-2 border-b-[1.5px] border-[#14171f] bg-[#fef9c3] px-4 py-3">
                  <span className="epe-pill">{video.category}</span>
                  <span className="epe-pill mono">{video.videoDuration}</span>
                </div>

                <div className="flex-1 px-[18px] pb-3 pt-[18px]">
                  <h3 className="mb-2 text-[1.02rem] font-extrabold leading-snug">
                    {video.videoTitle}
                  </h3>
                  <p className="text-sm text-[#4b5563]">{video.videoSummary}</p>
                </div>

                <div className="grid grid-cols-2 gap-2.5 px-[18px] pb-[18px] pt-3">
                  <a
                    href={video.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="epe-btn epe-btn-white px-2.5 py-2 text-xs"
                  >
                    <span className="text-red-600">▶</span> YouTube ↗
                  </a>
                  <a
                    href={video.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="epe-btn epe-btn-white px-2.5 py-2 text-xs"
                  >
                    <span className="text-pink-600">◎</span> Instagram ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Ask Anything: The Easy Peasy Glossary (AEO Hub powered by NestJS API) */}
      <section id="glossary" className="py-9">
        <div className="epe-container">
          <div className="epe-card epe-card-cream p-6 md:p-8">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="mb-2.5 flex items-center gap-2">
                  <span className="epe-pill">AEO EXPLAINER HUB</span>
                  <span className="epe-pill epe-pill-yellow">Answer Engine Ready</span>
                </div>
                <h2 className="my-1.5 text-2xl font-extrabold tracking-tight md:text-3xl">
                  Ask Anything: The Easy Peasy Glossary
                </h2>
                <p className="max-w-[58ch] text-[0.95rem] text-[#4b5563]">
                  Direct, jargon-free answers paired with our signature analogies and linked to the
                  exact video.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search any topic or question..."
                  className="min-w-[240px] rounded-lg border-[1.5px] border-[#14171f] bg-white px-3.5 py-2 text-sm"
                  aria-label="Search AEO explainers"
                />
                <div className="flex flex-wrap gap-2" role="group" aria-label="Filter glossary">
                  {[
                    { label: 'All', value: 'All' },
                    { label: 'Finance', value: 'Personal Finance' },
                    { label: 'Tech', value: 'Tech & Hardware' },
                  ].map((chip) => (
                    <button
                      key={chip.value}
                      type="button"
                      onClick={() => setGlossaryFilter(chip.value)}
                      className={`rounded-lg border-[1.5px] border-[#14171f] px-3.5 py-1.5 text-xs font-semibold shadow-[1px_1px_0px_#14171f] ${
                        glossaryFilter === chip.value
                          ? 'bg-[#4f46e5] text-white'
                          : 'bg-white text-[#14171f]'
                      }`}
                    >
                      {chip.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-[18px] md:grid-cols-2">
              {filteredGlossary.map((entry) => (
                <article
                  key={entry.slug}
                  className="epe-card flex flex-col justify-between gap-3.5 p-[22px]"
                >
                  <div>
                    <span className="epe-pill epe-pill-yellow mb-2.5">{entry.category}</span>
                    <h3 className="mb-2 text-[1.1rem] font-extrabold leading-snug">
                      {entry.question}
                    </h3>
                    <p className="line-clamp-3 text-sm text-[#4b5563]">{entry.tldr}</p>
                  </div>

                  <div className="rounded-[10px] border border-[#dfd9cb] bg-[#faf8f2] px-3.5 py-3">
                    <div className="mb-1 text-xs font-bold">💡 {entry.analogyTitle}</div>
                    <p className="text-[0.82rem] text-[#4b5563]">{entry.analogyText}</p>
                  </div>

                  <Link
                    href={`/explainers/${entry.slug}`}
                    className="mono text-xs font-bold text-[#4f46e5] hover:underline"
                  >
                    Read full explainer &amp; analogy →
                  </Link>
                </article>
              ))}
            </div>

            {filteredGlossary.length === 0 && (
              <p className="p-6 text-center text-sm text-[#6b7280]">
                No explainers matched your search. Try &quot;home loan&quot;, &quot;mutual
                fund&quot;, &quot;SSD&quot;, or &quot;mouse&quot;.
              </p>
            )}
          </div>
        </div>
      </section>

      {/* Partner With Easy Peasy Explains */}
      <section id="partner" className="py-9">
        <div className="epe-container">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="epe-eyebrow">BRAND SPONSORSHIPS &amp; MEDIA KIT</div>
              <h2 className="my-1.5 text-2xl font-extrabold tracking-tight md:text-3xl">
                Partner With Easy Peasy Explains
              </h2>
              <p className="max-w-[58ch] text-[0.95rem] text-[#4b5563]">
                Turn your product into a memorable 60-second analogy that viewers actually finish
                watching.
              </p>
            </div>
            <a href={`mailto:${SITE.email}`} className="mono text-sm underline">
              ✉ {SITE.email}
            </a>
          </div>

          <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[1.25fr_1fr]">
            <div className="grid gap-4">
              {SITE.sponsorshipTiers.map((tier) => (
                <div key={tier.title} className="epe-card p-[22px]">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[1.05rem] font-extrabold">{tier.title}</h3>
                    <span className="epe-pill epe-pill-yellow">{tier.badge}</span>
                  </div>
                  <p className="mb-3 text-sm text-[#4b5563]">{tier.description}</p>
                  <ul className="mb-3 grid gap-1.5 text-[0.85rem]">
                    {tier.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2">
                        <span className="font-extrabold text-[#4f46e5]">✓</span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="border-t border-[#ece7da] pt-2.5 text-xs text-[#6b7280]">
                    {tier.note}
                  </div>
                </div>
              ))}
            </div>

            <div className="epe-card epe-card-dark p-6">
              <span className="epe-pill epe-pill-yellow mb-3.5">MEDIA KIT &amp; BOOKING</span>
              <h3 className="mb-2 text-xl font-extrabold">Request Rate Card &amp; Availability</h3>
              <p className="mb-4 text-[0.85rem] text-[#d1d5db]">
                Share your launch timeline and goals—we&apos;ll reply within 24 hours with our rate
                card &amp; open slots.
              </p>

              <form
                className="grid gap-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  void submitFirstPartyForm('partner', e.currentTarget, setPartnerStatus);
                }}
              >
                <label className="grid gap-1.5 text-xs font-bold text-[#e5e7eb]">
                  Brand / Agency Name
                  <input
                    type="text"
                    name="brand"
                    required
                    placeholder="e.g. Acme Fintech"
                    className="w-full rounded-lg border-[1.5px] border-[#374151] bg-[#1f2430] px-3 py-2.5 text-sm text-white"
                  />
                </label>

                <label className="grid gap-1.5 text-xs font-bold text-[#e5e7eb]">
                  Work Email
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="you@company.com"
                    className="w-full rounded-lg border-[1.5px] border-[#374151] bg-[#1f2430] px-3 py-2.5 text-sm text-white"
                  />
                </label>

                <label className="grid gap-1.5 text-xs font-bold text-[#e5e7eb]">
                  Preferred Format
                  <select
                    name="format"
                    className="w-full rounded-lg border-[1.5px] border-[#374151] bg-[#1f2430] px-3 py-2.5 text-sm text-white"
                  >
                    <option>60s Explainer Integration (Shorts + Reels)</option>
                    <option>Dedicated Deep-Dive Explainer</option>
                    <option>3-Part Branded Series</option>
                  </select>
                </label>

                <label className="grid gap-1.5 text-xs font-bold text-[#e5e7eb]">
                  Campaign Goals / Brief
                  <textarea
                    name="brief"
                    rows={3}
                    placeholder="Tell us about your product, target audience & launch window..."
                    className="w-full rounded-lg border-[1.5px] border-[#374151] bg-[#1f2430] px-3 py-2.5 text-sm text-white"
                  />
                </label>

                <button type="submit" className="epe-btn epe-btn-yellow mt-1.5 w-full">
                  ⚡ Send Partnership Inquiry
                </button>
                {partnerStatus && (
                  <p className="mt-1 text-xs font-semibold text-[#facc15]">{partnerStatus}</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Suggest a Topic + Newsletter */}
      <section id="suggest" className="py-9">
        <div className="epe-container grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="epe-card epe-card-yellow p-7">
            <span className="epe-pill mb-3">CROWD-SOURCED TOPICS</span>
            <h3 className="mb-2 text-xl font-extrabold">Suggest Our Next 60-Second Explainer</h3>
            <p className="mb-4 text-sm text-[#4b5563]">
              Confused by a finance term, tax rule, or tech spec? Drop it below and we may turn it
              into a Short &amp; AEO guide.
            </p>

            <form
              className="grid gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                void submitFirstPartyForm('suggest', e.currentTarget, setSuggestStatus);
              }}
            >
              <label className="grid gap-1.5 text-xs font-bold text-[#14171f]">
                Category
                <select
                  name="category"
                  className="w-full rounded-lg border-[1.5px] border-[#14171f] bg-white px-3 py-2.5 text-sm text-[#14171f]"
                >
                  <option>Personal Finance &amp; Banking</option>
                  <option>Tech &amp; Hardware</option>
                  <option>AI &amp; Software</option>
                </select>
              </label>
              <label className="grid gap-1.5 text-xs font-bold text-[#14171f]">
                Your Question or Topic
                <input
                  type="text"
                  name="topic"
                  required
                  placeholder="e.g. Why do GPU prices jump every gen?"
                  className="w-full rounded-lg border-[1.5px] border-[#14171f] bg-white px-3 py-2.5 text-sm text-[#14171f]"
                />
              </label>
              <button type="submit" className="epe-btn epe-btn-dark mt-1 w-full">
                Submit Suggestion
              </button>
              {suggestStatus && (
                <p className="mt-1 text-xs font-semibold text-[#14171f]">{suggestStatus}</p>
              )}
            </form>
          </div>

          <div className="epe-card p-7">
            <span className="epe-pill mb-3">WEEKLY DIGEST</span>
            <h3 className="mb-2 text-xl font-extrabold">One Analogy a Week, Zero Spam</h3>
            <p className="mb-4 text-sm text-[#4b5563]">
              Get our best 60-second finance &amp; tech breakdown delivered to your inbox every
              Sunday morning.
            </p>

            <form
              className="grid gap-3"
              onSubmit={(e) => {
                e.preventDefault();
                void submitFirstPartyForm('newsletter', e.currentTarget, setNewsletterStatus);
              }}
            >
              <label className="grid gap-1.5 text-xs font-bold text-[#14171f]">
                Email Address
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="you@example.com"
                  className="w-full rounded-lg border-[1.5px] border-[#14171f] bg-white px-3 py-2.5 text-sm text-[#14171f]"
                />
              </label>
              <button type="submit" className="epe-btn epe-btn-indigo mt-1 w-full">
                Join the Newsletter
              </button>
              {newsletterStatus && (
                <p className="mt-1 text-xs font-semibold text-[#14171f]">{newsletterStatus}</p>
              )}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
