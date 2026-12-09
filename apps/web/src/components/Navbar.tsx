import Link from 'next/link';
import { SITE } from '@easypeasy/shared';

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b-[1.5px] border-[#e5e0d4] bg-[#faf8f2]/95 backdrop-blur">
      <div className="epe-container flex h-[68px] items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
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

        <nav
          className="hidden items-center gap-6 text-sm font-semibold text-[#4b5563] md:flex"
          aria-label="Main navigation"
        >
          <a href="/#videos" className="hover:text-[#14171f]">
            Videos
          </a>
          <a href="/#glossary" className="hover:text-[#14171f]">
            Explainer Hub
          </a>
          <a href="/#partner" className="hover:text-[#14171f]">
            Media Kit
          </a>
          <a href="/#suggest" className="hover:text-[#14171f]">
            Ask a Topic
          </a>
        </nav>

        <a href="/#partner" className="epe-btn epe-btn-yellow">
          Partner With Us
        </a>
      </div>
    </header>
  );
}
