import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowUpRight, MapPin } from 'lucide-react';
import SubpageHero from '@/components/SubpageHero';
import SiteFooter from '@/components/SiteFooter';
import PageTransition from '@/components/PageTransition';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { AGENCY_CONTACT, CAREER_ROLES } from '@/lib/data';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Careers at NEST — Creator Agency Jobs in New Delhi',
  description:
    'Apply for open roles at NEST in CR Park, New Delhi: Influencer Marketing Executive, Talent Management, Business Development, and Content Writer.',
  path: '/careers',
  keywords: [
    'influencer marketing jobs New Delhi',
    'talent management jobs Delhi',
    'social media agency careers CR Park',
    'NEST agency hiring',
  ],
});

const ROLE_STYLES: Record<string, { card: string; cta: string }> = {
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

export default function CareersPage() {
  return (
    <div className="font-body text-[#0C0C0C] bg-[#F4F4EF] min-h-screen flex flex-col">
      <JsonLd
        data={buildWebPageSchema({
          title: 'Careers at NEST — Creator Agency Jobs in New Delhi',
          description:
            'Apply for open roles at NEST in CR Park, New Delhi across Influencer Marketing, Talent Management, Business Development, and Content Writing.',
          path: '/careers',
          type: 'CollectionPage',
        })}
      />

      <SubpageHero
        eyebrow="Join the NEST · CR Park, New Delhi"
        title={
          <>
            We&apos;re{' '}
            <span className="inline-block bg-[#C6FF3D] text-[#0C0C0C] px-4 rounded-[16px] -rotate-2">
              hiring.
            </span>
          </>
        }
        description="Build internet culture with India’s sharpest Gen Z creators and top consumer brands. Zero corporate fluff, high ownership, fast growth."
        actions={
          <a
            href={`mailto:${AGENCY_CONTACT.email}?subject=General%20Application%20%E2%80%94%20NEST`}
            className="bg-white text-[#0C0C0C] font-bold text-[15px] py-4 px-7 rounded-full"
          >
            Email CV directly ↗
          </a>
        }
      />

      <PageTransition>
        <main
          id="main-content"
          className="py-[clamp(48px,8vw,96px)] px-[clamp(20px,5vw,72px)]"
        >
          <div className="max-w-[1296px] mx-auto space-y-14">
            <div>
              <Breadcrumbs
                items={[
                  { name: 'Home', path: '/' },
                  { name: 'Careers', path: '/careers' },
                ]}
              />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {CAREER_ROLES.map((role) => {
                const palette =
                  ROLE_STYLES[role.slug] ??
                  ROLE_STYLES['influencer-marketing-executive'];
                return (
                  <div
                    key={role.slug}
                    className={`rounded-[26px] p-[clamp(26px,3.5vw,40px)] flex flex-col justify-between gap-7 ${palette.card}`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 text-xs font-bold opacity-80">
                        <span>{role.department}</span>
                        <span>{role.experience}</span>
                      </div>
                      <h2 className="m-0 font-display font-bold text-[clamp(28px,2.8vw,38px)] tracking-[-0.03em] leading-[1.06]">
                        {role.title}
                      </h2>
                      <div className="inline-flex items-center gap-1.5 text-sm font-semibold mt-3">
                        <MapPin className="w-4 h-4" />
                        {role.location}
                      </div>
                      <p className="mt-4 mb-0 text-[15px] leading-relaxed opacity-85">
                        {role.summary}
                      </p>
                    </div>

                    <Link
                      href={`/careers/${role.slug}`}
                      className={`self-start inline-flex items-center gap-2 font-bold py-4 px-7 rounded-full text-sm ${palette.cta}`}
                    >
                      View role &amp; apply
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                );
              })}
            </div>
            </div>

            <section className="rounded-[28px] bg-white border-2 border-[#0C0C0C] p-[clamp(24px,4vw,42px)] grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <div className="font-display font-bold text-2xl mb-2">
                  Creator-first floor
                </div>
                <p className="m-0 text-sm text-[#4A4A4A] leading-relaxed">
                  Work side-by-side with creators, shoot live reels, and see
                  your ideas go from Slack thread to 10M+ Explore views.
                </p>
              </div>
              <div>
                <div className="font-display font-bold text-2xl mb-2">
                  Marquee brand briefs
                </div>
                <p className="m-0 text-sm text-[#4A4A4A] leading-relaxed">
                  Ship real campaigns for Flipkart, Myntra, IKEA, Lakmé, Axis
                  Bank, Coca-Cola, and breakout Indian D2C brands.
                </p>
              </div>
              <div>
                <div className="font-display font-bold text-2xl mb-2">
                  CR Park studio
                </div>
                <p className="m-0 text-sm text-[#4A4A4A] leading-relaxed">
                  Heart of South Delhi with killer coffee, fast feedback loops,
                  and direct access to agency founders.
                </p>
              </div>
            </section>
          </div>
        </main>
      </PageTransition>

      <SiteFooter />
    </div>
  );
}
