'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Camera, Mail, Menu, X } from 'lucide-react';
import { AGENCY_CONTACT, NAV_ITEMS } from '@/lib/data';

export default function SiteNav() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [talkOpen, setTalkOpen] = useState(false);
  const mobileRef = useRef<HTMLDivElement>(null);
  const talkRef = useRef<HTMLDivElement>(null);
  const talkBtnRef = useRef<HTMLButtonElement>(null);
  const mobileBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      if (talkOpen && talkRef.current && !talkRef.current.contains(target)) {
        setTalkOpen(false);
      }
      if (mobileOpen && mobileRef.current && !mobileRef.current.contains(target)) {
        setMobileOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        if (talkOpen) {
          setTalkOpen(false);
          talkBtnRef.current?.focus();
        }
        if (mobileOpen) {
          setMobileOpen(false);
          mobileBtnRef.current?.focus();
        }
      }
    };

    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [talkOpen, mobileOpen]);

  return (
    <nav className="relative flex items-center justify-between gap-6 py-[26px] max-w-[1296px] mx-auto text-[#F7F7F7]">
      <Link
        href="/"
        className="font-display font-black text-[36px] tracking-[-0.06em] leading-none text-[#F7F7F7]"
      >
        nest<span className="text-[#C6FF3D]">.</span>
      </Link>

      <div className="navlinks flex gap-[6px] p-[6px] border border-white/15 rounded-full text-[14px] text-white/85">
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href ||
            (pathname !== '/' && pathname.startsWith(`${item.href}/`));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`px-[18px] py-[10px] rounded-full transition-colors ${
                isActive
                  ? 'bg-white/15 text-[#C6FF3D] font-semibold'
                  : 'text-white/85 hover:text-white'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </div>

      <div className="relative z-[31] flex items-center gap-[10px]">
        <div id="mnav" ref={mobileRef} className="static">
          <button
            ref={mobileBtnRef}
            type="button"
            aria-label="Menu"
            aria-expanded={mobileOpen}
            onClick={() => {
              setMobileOpen((prev) => !prev);
              setTalkOpen(false);
            }}
            className="cursor-pointer w-[48px] h-[48px] rounded-full border border-white/30 flex items-center justify-center text-white bg-transparent"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {mobileOpen && (
            <div className="absolute right-0 top-[calc(100%+10px)] w-[220px] bg-white rounded-[18px] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="ti flex items-center min-h-[44px] px-[14px] rounded-[12px] text-[#0C0C0C] font-semibold text-[15px]"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="ti flex items-center justify-between min-h-[44px] px-[14px] rounded-[12px] text-[#0C0C0C] font-bold text-[15px]"
              >
                <span>Start a campaign</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>

        <div id="talkMenu" ref={talkRef} className="relative z-[30]">
          <button
            ref={talkBtnRef}
            type="button"
            aria-expanded={talkOpen}
            onClick={() => {
              setTalkOpen((prev) => !prev);
              setMobileOpen(false);
            }}
            className="talk-trigger whitespace-nowrap cursor-pointer bg-[#C6FF3D] text-[#0C0C0C] font-bold text-[15px] py-[14px] px-[22px] rounded-full border-0 leading-none"
          >
            Let&apos;s talk ↗
          </button>

          {talkOpen && (
            <div className="absolute right-0 top-[calc(100%+10px)] w-[270px] bg-white rounded-[18px] p-2 shadow-[0_20px_50px_rgba(0,0,0,0.35)]">
              <Link
                href="/contact"
                onClick={() => setTalkOpen(false)}
                className="ti flex items-center gap-3 py-3 px-[14px] rounded-[12px] text-[#0C0C0C] text-[14px] font-semibold min-h-[44px]"
              >
                <ArrowUpRight className="w-[18px] h-[18px] shrink-0" />
                <span>
                  Start a campaign
                  <span className="block font-medium text-[13px] text-[#5F5F5F]">
                    Interactive brief builder
                  </span>
                </span>
              </Link>
              <a
                href={AGENCY_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setTalkOpen(false)}
                className="ti flex items-center gap-3 py-3 px-[14px] rounded-[12px] text-[#0C0C0C] text-[14px] font-semibold min-h-[44px]"
              >
                <Camera className="w-[18px] h-[18px] shrink-0" />
                <span>
                  Instagram
                  <span className="block font-medium text-[13px] text-[#5F5F5F]">
                    {AGENCY_CONTACT.instagramHandle}
                  </span>
                </span>
              </a>
              <a
                href={`mailto:${AGENCY_CONTACT.email}`}
                onClick={() => setTalkOpen(false)}
                className="ti flex items-center gap-3 py-3 px-[14px] rounded-[12px] text-[#0C0C0C] text-[14px] font-semibold min-h-[44px]"
              >
                <Mail className="w-[18px] h-[18px] shrink-0" />
                <span>
                  Email
                  <span className="block font-medium text-[13px] text-[#5F5F5F]">
                    {AGENCY_CONTACT.email}
                  </span>
                </span>
              </a>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
