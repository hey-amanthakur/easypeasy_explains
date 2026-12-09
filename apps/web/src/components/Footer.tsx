import Link from 'next/link';
import { SITE } from '@easypeasy/shared';

export function Footer() {
  return (
    <footer className="mt-[72px] border-t-[1.5px] border-[#dfd9cb] bg-[#f3efe6] pb-7 pt-12">
      <div className="epe-container">
        <div className="grid grid-cols-1 gap-8 border-b border-[#dfd9cb] pb-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Link href="/" className="mb-3 flex items-center gap-2.5">
              <img
                src="/images/mascot.jpg"
                alt={`${SITE.brandName} mascot`}
                width={38}
                height={38}
                className="h-[38px] w-[38px] rounded-full border-[1.5px] border-[#14171f] object-cover"
              />
              <div>
                <div className="text-[0.95rem] font-extrabold leading-tight">{SITE.brandName}</div>
                <div className="mono text-[0.72rem] text-[#6b7280]">{SITE.handle}</div>
              </div>
            </Link>
            <p className="max-w-[300px] text-[0.85rem] text-[#4b5563]">{SITE.tagline}</p>
          </div>

          <div>
            <h3 className="mono mb-3 text-[0.72rem] font-bold uppercase tracking-wider text-[#6b7280]">
              Quick Links
            </h3>
            <ul className="grid gap-2 text-[0.85rem] text-[#4b5563]">
              <li>
                <a href="/#videos" className="hover:text-[#14171f] hover:underline">
                  Shorts &amp; Video Library
                </a>
              </li>
              <li>
                <a href="/#glossary" className="hover:text-[#14171f] hover:underline">
                  AEO Explainer Glossary
                </a>
              </li>
              <li>
                <a href="/#partner" className="hover:text-[#14171f] hover:underline">
                  Brand Sponsorships &amp; Media Kit
                </a>
              </li>
              <li>
                <a href="/#suggest" className="hover:text-[#14171f] hover:underline">
                  Suggest a Topic
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mono mb-3 text-[0.72rem] font-bold uppercase tracking-wider text-[#6b7280]">
              Connect
            </h3>
            <div className="flex flex-wrap gap-2.5">
              <a
                href={SITE.youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="epe-btn epe-btn-white"
              >
                <span className="text-red-600">▶</span> YouTube
              </a>
              <a
                href={SITE.instagramProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="epe-btn epe-btn-white"
              >
                <span className="text-pink-600">◎</span> Instagram
              </a>
              <a href={`mailto:${SITE.email}`} className="epe-btn epe-btn-white">
                <span className="text-indigo-600">✉</span> Email
              </a>
            </div>
          </div>
        </div>

        <div className="mono flex flex-wrap items-center justify-between gap-3 pt-5 text-xs text-[#6b7280]">
          <span>
            © {new Date().getFullYear()} {SITE.brandName}. All rights reserved.
          </span>
          <span>
            SEO &amp; AEO Ready ·{' '}
            <a href="/llms.txt" className="underline">
              llms.txt
            </a>{' '}
            ·{' '}
            <a href="/sitemap.xml" className="underline">
              sitemap.xml
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
