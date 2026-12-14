import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowUpRight, Check } from 'lucide-react';
import SubpageHero from '@/components/SubpageHero';
import SiteFooter from '@/components/SiteFooter';
import PageTransition from '@/components/PageTransition';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaqSection from '@/components/FaqSection';
import JsonLd from '@/components/JsonLd';
import { SERVICES } from '@/lib/data';
import { SERVICE_COMPARISON_ROWS, SERVICES_FAQS } from '@/lib/aeo-data';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Services — Influencer Marketing, UGC & Reels | NEST',
  description:
    'Explore NEST services in New Delhi: end-to-end Influencer Marketing, ad-ready UGC & Reels, exclusive Creator Management, and Social Media Management.',
  path: '/services',
  keywords: [
    'influencer marketing services India',
    'UGC production agency Delhi',
    'creator management agency India',
    'Gen Z social media management New Delhi',
  ],
});

const SERVICE_SURFACE: Record<
  string,
  { card: string; badge: string; cta: string; muted: string }
> = {
  'influencer-marketing': {
    card: 'bg-[#C6FF3D] text-[#0C0C0C]',
    badge: 'bg-[#0C0C0C] text-[#C6FF3D]',
    cta: 'bg-[#0C0C0C] text-white',
    muted: 'text-[#2A2A2A]',
  },
  'ugc-and-reels': {
    card: 'bg-[#0C0C0C] text-white',
    badge: 'bg-white/15 text-[#C6FF3D]',
    cta: 'bg-[#C6FF3D] text-[#0C0C0C]',
    muted: 'text-white/75',
  },
  'creator-management': {
    card: 'bg-[#A48BFF] text-[#0C0C0C]',
    badge: 'bg-[#0C0C0C] text-white',
    cta: 'bg-[#0C0C0C] text-white',
    muted: 'text-[#1F1F1F]',
  },
  'social-media-management': {
    card: 'bg-[#FF5C8A] text-[#0C0C0C]',
    badge: 'bg-[#0C0C0C] text-white',
    cta: 'bg-[#0C0C0C] text-white',
    muted: 'text-[#2A2A2A]',
  },
};

export default function ServicesPage() {
  return (
    <div className="font-body text-[#0C0C0C] bg-[#F4F4EF] min-h-screen flex flex-col">
      <JsonLd
        data={buildWebPageSchema({
          title: 'Services — Influencer Marketing, UGC & Reels | NEST',
          description:
            'Explore NEST services in New Delhi: end-to-end Influencer Marketing, ad-ready UGC & Reels, exclusive Creator Management, and Social Media Management.',
          path: '/services',
          type: 'CollectionPage',
        })}
      />

      <SubpageHero
        eyebrow="04 Core Capabilities · New Delhi"
        title={
          <>
            Everything your brand needs to{' '}
            <span className="inline-block bg-[#C6FF3D] text-[#0C0C0C] px-4 rounded-[16px] -rotate-1">
              own the feed.
            </span>
          </>
        }
        description="Strategy, creator casting, vertical video production, talent management, and daily brand-page execution — all under one roof in CR Park."
        actions={
          <>
            <Link
              href="/contact"
              className="bg-[#C6FF3D] text-[#0C0C0C] font-bold text-[15px] py-4 px-7 rounded-full"
            >
              Start a campaign ↗
            </Link>
            <Link
              href="/work"
              className="border border-white/30 text-white font-semibold text-[15px] py-4 px-7 rounded-full"
            >
              Explore case studies →
            </Link>
          </>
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
                  { name: 'Services', path: '/services' },
                ]}
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {SERVICES.map((service) => {
                  const surface =
                    SERVICE_SURFACE[service.slug] ??
                    SERVICE_SURFACE['influencer-marketing'];
                  return (
                    <div
                      key={service.slug}
                      className={`rounded-[28px] p-[clamp(24px,4vw,42px)] flex flex-col justify-between gap-8 ${surface.card}`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4 mb-6">
                          <span className="font-display font-extrabold text-base">
                            {service.number}
                          </span>
                          <span
                            className={`text-xs font-bold px-3.5 py-1.5 rounded-full ${surface.badge}`}
                          >
                            {service.turnaround}
                          </span>
                        </div>

                        <h2 className="mt-0 mb-4 font-display font-bold text-[clamp(32px,3.2vw,46px)] tracking-[-0.03em] leading-[1.02]">
                          {service.title}
                        </h2>
                        <p
                          className={`mt-0 mb-6 text-[16px] leading-[1.6] ${surface.muted}`}
                        >
                          {service.fullDescription}
                        </p>

                        <ul className="m-0 p-0 list-none space-y-2.5 text-[15px] font-semibold">
                          {service.deliverables.slice(0, 4).map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <Check className="w-4 h-4 shrink-0 mt-1" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-current/15">
                        <div>
                          <div className="text-xs opacity-75">Starting from</div>
                          <div className="font-display font-extrabold text-xl">
                            {service.tiers[0]?.priceRange}
                          </div>
                        </div>
                        <Link
                          href={`/services/${service.slug}`}
                          className={`inline-flex items-center gap-2 font-bold text-[15px] py-3.5 px-6 rounded-full ${surface.cta}`}
                        >
                          Explore {service.title.split(' ')[0]}
                          <ArrowUpRight className="w-4 h-4" />
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* AEO Service Comparison Table */}
            <section
              aria-labelledby="compare-services-heading"
              className="rounded-[28px] bg-white border-2 border-[#0C0C0C] p-[clamp(24px,4vw,42px)]"
            >
              <p className="m-0 text-[13px] font-bold tracking-[0.1em] text-[#5F5F5F]">
                ( AT A GLANCE )
              </p>
              <h2
                id="compare-services-heading"
                className="mt-2.5 mb-6 font-display font-bold text-[clamp(28px,3.4vw,42px)] tracking-[-0.035em] leading-[1.05]"
              >
                Compare NEST services, timelines &amp; starting budgets
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-[14px]">
                  <thead>
                    <tr className="border-b-2 border-[#0C0C0C] text-[12px] uppercase tracking-[0.08em] text-[#5F5F5F]">
                      <th className="py-3.5 pr-4 font-bold">Service</th>
                      <th className="py-3.5 px-4 font-bold">Best For</th>
                      <th className="py-3.5 px-4 font-bold">Primary Formats</th>
                      <th className="py-3.5 px-4 font-bold">Turnaround</th>
                      <th className="py-3.5 pl-4 font-bold">Starting From</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#0C0C0C]/12">
                    {SERVICE_COMPARISON_ROWS.map((row) => (
                      <tr key={row.serviceSlug}>
                        <td className="py-4 pr-4 font-display font-bold text-[16px] whitespace-nowrap">
                          <Link
                            href={`/services/${row.serviceSlug}`}
                            className="underline decoration-[#0C0C0C]/30 underline-offset-4 hover:decoration-[#0C0C0C]"
                          >
                            {row.service}
                          </Link>
                        </td>
                        <td className="py-4 px-4 text-[#2A2A2A]">{row.bestFor}</td>
                        <td className="py-4 px-4 text-[#2A2A2A]">
                          {row.primaryFormats}
                        </td>
                        <td className="py-4 px-4 font-semibold whitespace-nowrap">
                          {row.turnaround}
                        </td>
                        <td className="py-4 pl-4 font-display font-bold whitespace-nowrap">
                          {row.startingBudget}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* AEO FAQ Section */}
            <FaqSection
              heading="Questions brands ask before starting with NEST"
              description="Straight answers on budgets, turnaround speeds, paid usage rights, and creator reach across India."
              faqs={SERVICES_FAQS}
            />
          </div>
        </main>
      </PageTransition>

      <SiteFooter />
    </div>
  );
}
