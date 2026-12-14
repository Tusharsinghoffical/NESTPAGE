import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import SiteNav from '@/components/SiteNav';
import SiteFooter from '@/components/SiteFooter';
import HeroStage from '@/components/HeroStage';
import AutoPlayVideo from '@/components/AutoPlayVideo';
import CreatorCarousel from '@/components/CreatorCarousel';
import CaseStudyCard from '@/components/CaseStudyCard';
import JsonLd from '@/components/JsonLd';
import {
  buildHomeItemListsSchema,
  buildPageMetadata,
  buildWebPageSchema,
} from '@/lib/seo';
import {
  AGENCY_CONTACT,
  AGENCY_STATS,
  BRAND_LOGOS,
  CAREER_ROLES,
  CASE_STUDIES,
  CONTENT_CALENDAR_PREVIEW,
  CREATORS,
  MANAGEMENT_ROSTER_PREVIEW,
  PROCESS_STEPS,
  SHORTLIST_AVATARS,
  TAPE_ITEMS,
} from '@/lib/data';

const LOGO_HEIGHT_CLASS: Record<number, string> = {
  38: 'h-[38px]',
  46: 'h-[46px]',
  58: 'h-[58px]',
};

const PROCESS_CIRCLE_CLASS: Record<string, string> = {
  '01': 'bg-[#C6FF3D]',
  '02': 'bg-[#FF5C8A]',
  '03': 'bg-[#A48BFF]',
  '04': 'bg-[#FFB547]',
};

const ROLE_CARD_CLASSES: Record<string, { card: string; cta: string }> = {
  'influencer-marketing-executive': {
    card: 'bg-[#A48BFF] text-[#0C0C0C]',
    cta: 'bg-[#0C0C0C] text-white',
  },
  'talent-management-executive': {
    card: 'bg-[#0C0C0C] text-white',
    cta: 'bg-white text-[#0C0C0C]',
  },
  'business-development-executive': {
    card: 'bg-[#C6FF3D] text-[#0C0C0C]',
    cta: 'bg-[#0C0C0C] text-white',
  },
  'content-writer': {
    card: 'bg-[#FF5C8A] text-[#0C0C0C]',
    cta: 'bg-[#0C0C0C] text-white',
  },
};

const CALENDAR_CHIP_CLASS: Record<string, string> = {
  '#0C0C0C': 'bg-[#0C0C0C] text-white',
  '#EEE': 'bg-[#EEE] text-[#0C0C0C]',
  'var(--accent)': 'bg-[#C6FF3D] text-[#0C0C0C]',
  '#A48BFF': 'bg-[#A48BFF] text-[#0C0C0C]',
};

export const metadata: Metadata = buildPageMetadata({
  title: 'NEST — Gen Z Creator-Led Agency in New Delhi',
  description:
    'NEST is a Gen Z creator-led agency in New Delhi delivering influencer campaigns, ad-ready UGC & Reels, creator management, and social media growth.',
  path: '/',
  keywords: [
    'Gen Z influencer marketing agency New Delhi',
    'creator-led agency India',
    'UGC and Reels agency Delhi',
    'NEST creator agency',
  ],
});

export default function HomePage() {
  const homeCaseStudies = CASE_STUDIES.filter((c) => c.featuredOnHome);

  return (
    <div className="font-body text-[#0C0C0C] bg-[#F4F4EF] min-w-0">
      <JsonLd
        data={buildWebPageSchema({
          title: 'NEST — Gen Z Creator-Led Agency in New Delhi',
          description:
            'NEST is a Gen Z creator-led agency in New Delhi delivering influencer campaigns, ad-ready UGC & Reels, creator management, and social media growth.',
          path: '/',
        })}
      />
      <JsonLd data={buildHomeItemListsSchema()} />
      <main id="main-content">
      {/* HERO */}
      <section
        id="top"
        className="relative overflow-hidden bg-[#0C0C0C] text-[#F7F7F7] px-[clamp(20px,5vw,72px)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-260px] top-[-300px] w-[900px] h-[900px] rounded-full bg-[#C6FF3D] opacity-35 blur-[160px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[30%] bottom-[-420px] w-[700px] h-[700px] rounded-full bg-[#7C5CFF] opacity-28 blur-[160px]"
        />

        <SiteNav />

        <div className="relative max-w-[1296px] mx-auto flex flex-wrap items-center gap-[40px] pt-[clamp(24px,4vw,40px)] pb-[clamp(56px,7vw,88px)]">
          <div className="flex-[999_1_560px] min-w-0">
            <div className="inline-flex items-center gap-[10px] py-[8px] px-[16px] border border-white/18 rounded-full text-[13px] text-white/80">
              <span className="w-[8px] h-[8px] rounded-full bg-[#C6FF3D]" />
              Influencer marketing · New Delhi
            </div>

            <h1 className="mt-[28px] mb-0 font-display font-bold text-[clamp(40px,6vw,96px)] leading-[0.98] tracking-[-0.045em]">
              We make brands
              <br />
              <span className="inline-block bg-[#C6FF3D] text-[#0C0C0C] px-[18px] rounded-[18px] -rotate-2 my-[10px]">
                go viral
              </span>{' '}
              with
              <br />
              Gen Z creators.
            </h1>

            <p className="mt-[32px] mb-0 max-w-[500px] text-[18px] leading-[1.55] text-white/72">
              Creator-led campaigns that put your brand where Gen Z actually
              scrolls. Strategy, creators and content, all under one roof.
            </p>

            <div className="flex flex-wrap gap-[14px] mt-[36px]">
              <Link
                href="/contact"
                className="bg-white text-[#0C0C0C] font-bold text-[16px] py-[18px] px-[28px] rounded-full"
              >
                Start a campaign
              </Link>
              <Link
                href="/work"
                className="border border-white/30 text-white font-semibold text-[16px] py-[18px] px-[28px] rounded-full"
              >
                See the work →
              </Link>
            </div>
          </div>

          <HeroStage />
        </div>
      </section>

      {/* LOGO MARQUEE */}
      <section className="bg-[#0C0C0C] text-[#F7F7F7] border-t border-white/10 pt-[30px] pb-[36px] overflow-hidden">
        <p className="mt-0 mb-[22px] text-center text-[13px] tracking-[0.1em] text-white/60">
          BRANDS THAT TRUST THE NEST
        </p>
        <div className="mq !gap-0 items-center h-[64px]">
          {[...BRAND_LOGOS, ...BRAND_LOGOS].map((logo, idx) => (
            <Image
              key={`${logo.name}-${idx}`}
              src={logo.src}
              alt={idx >= BRAND_LOGOS.length ? '' : logo.name}
              aria-hidden={idx >= BRAND_LOGOS.length ? true : undefined}
              width={220}
              height={logo.height}
              referrerPolicy="no-referrer"
              className={`flex-none w-auto opacity-90 block mr-[88px] ${
                LOGO_HEIGHT_CLASS[logo.height] ?? 'h-[46px]'
              }`}
            />
          ))}
        </div>
      </section>

      {/* TAPE */}
      <section
        aria-hidden="true"
        className="overflow-hidden py-[40px] bg-[#F4F4EF]"
      >
        <div className="bg-[#C6FF3D] -rotate-2 -mx-[40px] py-[18px] border-t-2 border-b-2 border-[#0C0C0C]">
          <div className="mq mq2">
            {[...TAPE_ITEMS, ...TAPE_ITEMS].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="font-display font-extrabold text-[28px] whitespace-nowrap tracking-[-0.01em] text-[#0C0C0C]"
              >
                {item} <span className="ml-[56px]">✱</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section
        id="about"
        className="pt-[80px] pb-[120px] px-[clamp(20px,5vw,72px)]"
      >
        <div className="max-w-[1296px] mx-auto">
          <p className="mt-0 mb-[28px] text-[13px] font-bold tracking-[0.1em] text-[#5F5F5F]">
            ( WHO WE ARE )
          </p>
          <h2 className="m-0 font-display font-semibold text-[clamp(32px,4vw,58px)] leading-[1.14] tracking-[-0.03em] max-w-[1180px]">
            We&apos;re a Gen Z team that speaks the internet fluently. We match
            brands with{' '}
            <span className="bg-[#C6FF3D] px-[10px] rounded-[10px]">
              creators people trust
            </span>
            , and turn them into content that gets{' '}
            <span className="border-b-[5px] border-[#FF5C8A]">noticed</span>.
          </h2>
          <div className="flex flex-wrap gap-[16px] mt-[48px]">
            <Link
              href="/services/influencer-marketing"
              className="py-[12px] px-[20px] border-[1.5px] border-[#0C0C0C] text-[#0C0C0C] rounded-full font-semibold text-[15px]"
            >
              Brand awareness
            </Link>
            <Link
              href="/creators"
              className="py-[12px] px-[20px] border-[1.5px] border-[#0C0C0C] text-[#0C0C0C] rounded-full font-semibold text-[15px]"
            >
              Creator-first
            </Link>
            <Link
              href="/work"
              className="py-[12px] px-[20px] border-[1.5px] border-[#0C0C0C] text-[#0C0C0C] rounded-full font-semibold text-[15px]"
            >
              Instagram &amp; YouTube
            </Link>
            <Link
              href="/contact"
              className="py-[12px] px-[20px] bg-[#0C0C0C] text-white rounded-full font-semibold text-[15px]"
            >
              Based in CR Park, Delhi
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section
        id="services"
        className="pt-0 pb-[clamp(64px,10vw,120px)] px-[clamp(20px,5vw,72px)]"
      >
        <div className="max-w-[1296px] mx-auto">
          <div className="flex flex-wrap justify-between items-end gap-[24px] pb-[28px] border-b-2 border-[#0C0C0C] mb-[40px]">
            <h2 className="m-0 font-display font-bold text-[clamp(48px,6.4vw,92px)] tracking-[-0.045em] leading-[0.95]">
              What we offer?
            </h2>
            <Link
              href="/services"
              className="m-0 text-[13px] font-bold tracking-[0.1em] text-[#5F5F5F]"
            >
              ( 04 SERVICES )
            </Link>
          </div>

          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] gap-[20px]">
            {/* 01 Influencer Marketing */}
            <Link
              href="/services/influencer-marketing"
              className="no-hover-fade bg-[#C6FF3D] text-[#0C0C0C] rounded-[28px] p-[clamp(22px,4vw,40px)] flex flex-col gap-[32px] transition-transform hover:-translate-y-1"
            >
              <div className="flex justify-between font-display font-bold text-[15px]">
                <span>01</span>
                <span>↗</span>
              </div>
              <div className="bg-[#0C0C0C] rounded-[20px] p-[clamp(16px,3vw,24px)] text-white">
                <div className="text-[13px] text-white/60 mb-[16px]">
                  Creator shortlist · Myntra
                </div>
                <div className="flex gap-[10px] flex-wrap">
                  {SHORTLIST_AVATARS.map((avatar) => (
                    <Image
                      key={avatar.src}
                      src={avatar.src}
                      alt=""
                      width={52}
                      height={52}
                      referrerPolicy="no-referrer"
                      className={`w-[52px] h-[52px] rounded-full object-cover ${
                        avatar.highlighted ? 'border-[3px] border-[#C6FF3D]' : ''
                      }`}
                    />
                  ))}
                  <span className="w-[52px] h-[52px] rounded-full bg-[#333] flex items-center justify-center text-[13px] font-bold">
                    +36
                  </span>
                </div>
                <div className="h-[8px] rounded-[4px] bg-[#2A2A2A] mt-[20px]">
                  <div className="w-[62%] h-full rounded-[4px] bg-[#C6FF3D]" />
                </div>
              </div>
              <div>
                <h3 className="mt-0 mb-[12px] font-display font-bold text-[clamp(32px,3.2vw,44px)] tracking-[-0.03em] leading-none">
                  Influencer Marketing
                </h3>
                <p className="mt-0 mb-[18px] text-[16px] leading-[1.55]">
                  End-to-end creator campaigns built for brand awareness. We
                  find the right voices, brief them and make sure the content
                  lands.
                </p>
                <div className="text-[15px] font-semibold leading-[2]">
                  ↳ Creator scouting &amp; shortlisting
                  <br />↳ Briefs, negotiation &amp; contracts
                  <br />↳ Live tracking &amp; reporting
                </div>
              </div>
            </Link>

            {/* 02 UGC & Reels */}
            <Link
              href="/services/ugc-and-reels"
              className="no-hover-fade bg-[#0C0C0C] text-white rounded-[28px] p-[clamp(22px,4vw,40px)] flex flex-col gap-[32px] transition-transform hover:-translate-y-1"
            >
              <div className="flex justify-between font-display font-bold text-[15px]">
                <span>02</span>
                <span>↗</span>
              </div>
              <div className="flex gap-[14px] justify-center items-end h-[196px]">
                <div className="relative w-[96px] h-[170px] rounded-[18px] border-[5px] border-[#2A2A2A] bg-[#FF5C8A] overflow-hidden">
                  <AutoPlayVideo
                    src="/ugc3.mp4"
                    poster="/ugc3.jpg"
                    ariaHidden
                    preload="metadata"
                  />
                </div>
                <div className="relative w-[108px] h-[196px] rounded-[20px] border-[5px] border-[#2A2A2A] bg-[#111] overflow-hidden">
                  <AutoPlayVideo
                    src="/ugc1.mp4"
                    poster="/ugc1.jpg"
                    ariaHidden
                    preload="metadata"
                  />
                </div>
                <div className="relative w-[96px] h-[170px] rounded-[18px] border-[5px] border-[#2A2A2A] bg-[#A48BFF] overflow-hidden">
                  <AutoPlayVideo
                    src="/ugc2.mp4"
                    poster="/ugc2.jpg"
                    ariaHidden
                    preload="metadata"
                  />
                </div>
              </div>
              <div>
                <h3 className="mt-0 mb-[12px] font-display font-bold text-[clamp(32px,3.2vw,44px)] tracking-[-0.03em] leading-none">
                  UGC &amp; Reels
                </h3>
                <p className="mt-0 mb-[18px] text-[16px] leading-[1.55] text-white/75">
                  Scroll-stopping reels, carousels and UGC made by creators for
                  your brand page and ads.
                </p>
                <div className="text-[15px] font-semibold leading-[2]">
                  ↳ Instagram Reels &amp; YouTube Shorts
                  <br />↳ Carousels &amp; static posts
                  <br />↳ Ad-ready UGC
                </div>
              </div>
            </Link>

            {/* 03 Creator Management */}
            <Link
              href="/services/creator-management"
              className="no-hover-fade bg-[#0C0C0C] text-white rounded-[28px] p-[clamp(22px,4vw,40px)] flex flex-col gap-[32px] transition-transform hover:-translate-y-1"
            >
              <div className="flex justify-between font-display font-bold text-[15px]">
                <span>03</span>
                <span>↗</span>
              </div>
              <div className="bg-[#1A1A1A] rounded-[20px] p-[clamp(16px,3vw,24px)] flex flex-col gap-[14px]">
                {MANAGEMENT_ROSTER_PREVIEW.map((row) => (
                  <div
                    key={row.handle}
                    className="flex flex-wrap items-center gap-y-[10px] gap-x-[14px]"
                  >
                    <Image
                      src={row.avatar}
                      alt=""
                      width={48}
                      height={48}
                      referrerPolicy="no-referrer"
                      className="w-[48px] h-[48px] rounded-full object-cover flex-none"
                    />
                    <div className="flex-[1_1_150px] min-w-0">
                      <b className="text-[clamp(13px,3.6vw,15px)] break-words">
                        {row.handle}
                      </b>
                      <div className="text-[13px] text-white/60">
                        {row.meta}
                      </div>
                    </div>
                    {row.active ? (
                      <span className="bg-[#C6FF3D] text-[#0C0C0C] text-[12px] font-bold py-[6px] px-[12px] rounded-full">
                        {row.status}
                      </span>
                    ) : (
                      <span className="border border-white/30 text-[12px] font-semibold py-[6px] px-[12px] rounded-full">
                        {row.status}
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <div>
                <h3 className="mt-0 mb-[12px] font-display font-bold text-[clamp(32px,3.2vw,44px)] tracking-[-0.03em] leading-none">
                  Creator Management
                </h3>
                <p className="mt-0 mb-[18px] text-[16px] leading-[1.55] text-white/75">
                  We represent and grow Gen Z creators, and connect them with
                  brands that actually fit.
                </p>
                <div className="text-[15px] font-semibold leading-[2]">
                  ↳ Brand deals &amp; collabs
                  <br />↳ Content strategy
                  <br />↳ Payments handled
                </div>
              </div>
            </Link>

            {/* 04 Social Media Management */}
            <Link
              href="/services/social-media-management"
              className="no-hover-fade bg-[#FF5C8A] text-[#0C0C0C] rounded-[28px] p-[clamp(22px,4vw,40px)] flex flex-col gap-[32px] transition-transform hover:-translate-y-1"
            >
              <div className="flex justify-between font-display font-bold text-[15px]">
                <span>04</span>
                <span>↗</span>
              </div>
              <div className="bg-white rounded-[20px] p-[clamp(14px,3vw,20px)]">
                <div className="text-[13px] font-semibold mb-[12px]">
                  Content calendar · This week
                </div>
                <div className="grid grid-cols-[repeat(auto-fit,minmax(54px,1fr))] gap-[8px] text-center text-[12px] text-[#5F5F5F]">
                  {CONTENT_CALENDAR_PREVIEW.map((slot, idx) => (
                    <span
                      key={`${slot.day}-${idx}`}
                      className={`h-[76px] rounded-[10px] flex flex-col items-center justify-center gap-[3px] px-[2px] overflow-hidden min-w-0 ${
                        CALENDAR_CHIP_CLASS[slot.bg] ?? 'bg-[#EEE] text-[#0C0C0C]'
                      }`}
                    >
                      <span className="text-[10px] font-bold opacity-60">
                        {slot.day}
                      </span>
                      <b className="text-[11px] leading-[1.1] max-w-full overflow-hidden text-ellipsis whitespace-nowrap">
                        {slot.label}
                      </b>
                      <span className="text-[10px] opacity-75 whitespace-nowrap">
                        {slot.time}
                      </span>
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="mt-0 mb-[12px] font-display font-bold text-[clamp(32px,3.2vw,44px)] tracking-[-0.03em] leading-none">
                  Social Media Management
                </h3>
                <p className="mt-0 mb-[18px] text-[16px] leading-[1.55]">
                  Your brand page, run by people who live on it. Calendars,
                  captions and posting, handled.
                </p>
                <div className="text-[15px] font-semibold leading-[2]">
                  ↳ Content calendars
                  <br />↳ Captions, tags &amp; scheduling
                  <br />↳ Monthly growth reports
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="bg-[#0C0C0C] text-[#F7F7F7] py-[clamp(64px,10vw,120px)] px-[clamp(20px,5vw,72px)]">
        <div className="max-w-[1296px] mx-auto">
          <h2 className="mt-0 mb-[64px] font-display font-bold text-[clamp(44px,5.6vw,80px)] leading-none tracking-[-0.045em] max-w-[900px]">
            Numbers that <span className="text-[#C6FF3D]">do the talking.</span>
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,140px),1fr))] gap-[clamp(12px,2vw,20px)]">
            {AGENCY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="border border-white/16 rounded-[24px] p-[clamp(18px,3vw,32px)]"
              >
                <div className="font-display font-extrabold text-[clamp(34px,5vw,72px)] text-[#C6FF3D] tracking-[-0.04em] leading-none">
                  {stat.value}
                </div>
                <div className="text-[15px] text-white/72 mt-[14px]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CREATORS */}
      <section
        id="creators"
        className="py-[clamp(64px,10vw,120px)] px-[clamp(20px,5vw,72px)]"
      >
        <div className="max-w-[1296px] mx-auto">
          <p className="mt-0 mb-[20px] text-[13px] font-bold tracking-[0.1em] text-[#5F5F5F]">
            ( NEST EXCLUSIVES )
          </p>
          <div className="flex flex-wrap justify-between items-end gap-[24px] mb-[48px]">
            <h2 className="m-0 font-display font-bold text-[clamp(36px,4.4vw,64px)] tracking-[-0.04em] leading-none max-w-[760px]">
              The creators Gen Z already follows.
            </h2>
            <Link
              href="/creators"
              className="font-bold py-[16px] px-[26px] border-2 border-[#0C0C0C] text-[#0C0C0C] rounded-full"
            >
              View all creators →
            </Link>
          </div>

          <CreatorCarousel creators={CREATORS} />
        </div>
      </section>

      {/* CASE STUDIES */}
      <section
        id="work"
        className="bg-white py-[clamp(64px,10vw,120px)] px-[clamp(20px,5vw,72px)]"
      >
        <div className="max-w-[1296px] mx-auto">
          <p className="mt-0 mb-[20px] text-[13px] font-bold tracking-[0.1em] text-[#5F5F5F]">
            ( CASE STUDIES )
          </p>
          <h2 className="mt-0 mb-[48px] font-display font-bold text-[clamp(36px,4.4vw,64px)] tracking-[-0.04em] leading-none">
            See how we&apos;ve delivered
          </h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,360px),1fr))] gap-[24px]">
            {homeCaseStudies.map((study) => (
              <CaseStudyCard key={study.slug} study={study} />
            ))}
          </div>
          <Link
            href="/work"
            className="inline-block mt-[48px] bg-[#0C0C0C] text-white font-bold py-[18px] px-[28px] rounded-full"
          >
            See more work →
          </Link>
        </div>
      </section>

      {/* PROCESS */}
      <section
        id="process"
        className="py-[clamp(64px,10vw,120px)] px-[clamp(20px,5vw,72px)]"
      >
        <div className="max-w-[1296px] mx-auto">
          <p className="mt-0 mb-[20px] text-[13px] font-bold tracking-[0.1em] text-[#5F5F5F]">
            ( HOW WE WORK )
          </p>
          <h2 className="mt-0 mb-[48px] font-display font-bold text-[clamp(36px,4.4vw,64px)] tracking-[-0.04em] leading-none">
            From brief to buzz.
          </h2>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(260px,1fr))] gap-[20px]">
            {PROCESS_STEPS.map((step) => (
              <Link
                key={step.slug}
                href={`/process#step-${step.number}`}
                className="no-hover-fade group block border-t-2 border-[#0C0C0C] pt-[24px]"
              >
                <div
                  className={`w-[52px] h-[52px] rounded-full flex items-center justify-center font-display font-extrabold text-[18px] text-[#0C0C0C] ${
                    PROCESS_CIRCLE_CLASS[step.number] ?? 'bg-[#C6FF3D]'
                  }`}
                >
                  {step.number}
                </div>
                <div className="font-display font-bold text-[26px] mt-[20px] mb-[10px] group-hover:underline">
                  {step.title}
                </div>
                <div className="text-[15px] leading-[1.55] text-[#3A3A3A]">
                  {step.shortDescription}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CAREERS */}
      <section
        id="careers"
        className="pt-0 pb-[clamp(64px,10vw,120px)] px-[clamp(20px,5vw,72px)]"
      >
        <div className="max-w-[1296px] mx-auto">
          <p className="mt-0 mb-[20px] text-[13px] font-bold tracking-[0.1em] text-[#5F5F5F]">
            ( JOIN THE NEST )
          </p>
          <div className="flex flex-wrap justify-between items-end gap-y-[16px] gap-x-[32px] mb-[40px]">
            <h2 className="m-0 font-display font-bold text-[clamp(36px,4.4vw,64px)] tracking-[-0.04em] leading-none">
              We&apos;re hiring.
            </h2>
            <p className="m-0 max-w-[420px] text-[16px] leading-[1.55] text-[#3A3A3A]">
              Want to build culture with creators? Pick a role and send us your
              CV at{' '}
              <a
                href={`mailto:${AGENCY_CONTACT.email}`}
                className="font-bold underline"
              >
                {AGENCY_CONTACT.email}
              </a>
              .
            </p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-[20px]">
            {CAREER_ROLES.map((role) => {
              const palette =
                ROLE_CARD_CLASSES[role.slug] ??
                ROLE_CARD_CLASSES['influencer-marketing-executive'];
              return (
                <div
                  key={role.slug}
                  className={`rounded-[24px] p-[clamp(28px,3vw,40px)] flex flex-col justify-between gap-[28px] min-h-[230px] ${palette.card}`}
                >
                  <div>
                    <div className="text-[13px] font-bold mb-[14px] opacity-80">
                      Open role
                    </div>
                    <Link
                      href={`/careers/${role.slug}`}
                      className="block font-display font-bold text-[clamp(26px,2.6vw,36px)] tracking-[-0.03em] leading-[1.05]"
                    >
                      {role.title}
                    </Link>
                    <div className="text-[15px] font-semibold mt-[12px]">
                      {role.location}
                    </div>
                  </div>
                  <Link
                    href={`/careers/${role.slug}`}
                    className={`self-start font-bold py-[16px] px-[26px] rounded-full ${palette.cta}`}
                  >
                    Apply now ↗
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <section
        id="contact"
        className="relative overflow-hidden bg-[#0C0C0C] text-[#F0F0F0] pt-[clamp(80px,12vw,140px)] pb-[clamp(64px,10vw,120px)] px-[clamp(20px,5vw,72px)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[-220px] bottom-[-360px] w-[820px] h-[820px] rounded-full bg-[#C6FF3D] opacity-32 blur-[160px]"
        />
        <div className="relative max-w-[1296px] mx-auto">
          <h2 className="m-0 font-display font-extrabold text-[clamp(52px,8.4vw,132px)] leading-[0.92] tracking-[-0.05em]">
            Gen Z creators.
            <br />
            Real reach.
            <br />
            <span className="text-[#C6FF3D]">Loud brands.</span>
          </h2>
          <div className="flex flex-wrap gap-[14px] mt-[56px]">
            <Link
              href="/contact"
              className="bg-[#C6FF3D] text-[#0C0C0C] font-bold text-[17px] py-[20px] px-[32px] rounded-full"
            >
              Connect with us ↗
            </Link>
            <a
              href={AGENCY_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-white/30 text-white font-semibold text-[17px] py-[20px] px-[32px] rounded-full"
            >
              {AGENCY_CONTACT.instagramHandle}
            </a>
          </div>
        </div>
      </section>
      </main>

      <SiteFooter />
    </div>
  );
}
