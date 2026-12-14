import React from 'react';
import Link from 'next/link';
import { AGENCY_CONTACT } from '@/lib/data';

export default function SiteFooter() {
  return (
    <footer className="bg-[#0C0C0C] text-white/72 border-t border-white/10 pt-[64px] pb-[40px] px-[clamp(20px,5vw,72px)] overflow-hidden">
      <div className="max-w-[1296px] mx-auto flex flex-wrap gap-[48px] justify-between">
        <div className="max-w-[360px]">
          <p className="text-[15px] leading-[1.6] m-0">
            The creator-led agency.
            <br />
            {AGENCY_CONTACT.location}.
          </p>
          <p className="text-[15px] mt-[14px] mb-0 text-white">
            <a href={`mailto:${AGENCY_CONTACT.email}`}>
              {AGENCY_CONTACT.email}
            </a>
          </p>
        </div>

        <div className="flex gap-[72px] flex-wrap text-[15px]">
          <div className="flex flex-col gap-[12px]">
            <Link href="/">Home</Link>
            <Link href="/services">Services</Link>
            <Link href="/work">Work</Link>
            <Link href="/creators">Creators</Link>
            <Link href="/careers">Careers</Link>
          </div>
          <div className="flex flex-col gap-[12px]">
            <a
              href={AGENCY_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram
            </a>
            <a
              href={AGENCY_CONTACT.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <Link href="/work">YouTube</Link>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="max-w-[1296px] mx-auto mt-[56px] font-display font-black text-[clamp(96px,22vw,320px)] leading-[0.8] tracking-[-0.07em] text-white select-none"
      >
        hey nest<span className="text-[#C6FF3D]">.</span>
      </div>

      <div className="max-w-[1296px] mx-auto mt-[32px] flex justify-between flex-wrap gap-[12px] text-[13px] text-white/60">
        <span>© 2026 NEST. All rights reserved.</span>
        <span>Made in Delhi</span>
      </div>
    </footer>
  );
}
