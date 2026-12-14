import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import { ArrowUpRight, Briefcase, Camera, Mail, MapPin } from 'lucide-react';
import SubpageHero from '@/components/SubpageHero';
import SiteFooter from '@/components/SiteFooter';
import PageTransition from '@/components/PageTransition';
import CampaignBriefForm from '@/components/CampaignBriefForm';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaqSection from '@/components/FaqSection';
import JsonLd from '@/components/JsonLd';
import { AGENCY_CONTACT } from '@/lib/data';
import { CONTACT_FAQS } from '@/lib/aeo-data';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Start a Creator Campaign — Contact NEST New Delhi',
  description:
    'Send a creator campaign brief, UGC enquiry, or brand partnership request to NEST in CR Park, New Delhi. Tailored creator shortlists within 24 hours.',
  path: '/contact',
  keywords: [
    'contact NEST agency Delhi',
    'hire influencer marketing agency India',
    'book Gen Z creators Delhi',
    'UGC campaign brief',
  ],
});

export default function ContactPage() {
  return (
    <div className="font-body text-[#0C0C0C] bg-[#F4F4EF] min-h-screen flex flex-col">
      <JsonLd
        data={buildWebPageSchema({
          title: 'Start a Creator Campaign — Contact NEST New Delhi',
          description:
            'Send a creator campaign brief, UGC enquiry, or brand partnership request to NEST in CR Park, New Delhi.',
          path: '/contact',
          type: 'ContactPage',
        })}
      />

      <SubpageHero
        eyebrow="CR Park, New Delhi · Replies in <24 hrs"
        title={
          <>
            Let&apos;s make your brand{' '}
            <span className="inline-block bg-[#C6FF3D] text-[#0C0C0C] px-4 rounded-[16px] -rotate-2">
              impossible to scroll past.
            </span>
          </>
        }
        description="Configure your campaign brief below, attach any shortlisted NEST creators, or reach us directly on Instagram and email."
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
                  { name: 'Contact', path: '/contact' },
                ]}
              />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8">
              <Suspense
                fallback={
                  <div className="rounded-[28px] bg-white border-2 border-[#0C0C0C] p-10 text-sm font-semibold">
                    Loading campaign brief builder...
                  </div>
                }
              >
                <CampaignBriefForm />
              </Suspense>
            </div>

            <aside className="lg:col-span-4 space-y-5">
              <div className="rounded-[26px] bg-[#0C0C0C] text-white p-7 space-y-5">
                <p className="m-0 text-xs font-bold tracking-[0.1em] text-[#C6FF3D]">
                  ( DIRECT LINES )
                </p>

                <a
                  href={`mailto:${AGENCY_CONTACT.email}`}
                  className="flex items-start gap-3.5 p-3.5 rounded-[16px] bg-white/8 hover:bg-white/14"
                >
                  <Mail className="w-5 h-5 text-[#C6FF3D] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm">Email</div>
                    <div className="text-xs text-white/70 break-all">
                      {AGENCY_CONTACT.email}
                    </div>
                  </div>
                </a>

                <a
                  href={AGENCY_CONTACT.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 p-3.5 rounded-[16px] bg-white/8 hover:bg-white/14"
                >
                  <Camera className="w-5 h-5 text-[#C6FF3D] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm">Instagram DMs</div>
                    <div className="text-xs text-white/70">
                      {AGENCY_CONTACT.instagramHandle}
                    </div>
                  </div>
                </a>

                <a
                  href={AGENCY_CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3.5 p-3.5 rounded-[16px] bg-white/8 hover:bg-white/14"
                >
                  <Briefcase className="w-5 h-5 text-[#C6FF3D] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm">LinkedIn</div>
                    <div className="text-xs text-white/70">
                      NEST Entertainment
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 p-3.5 rounded-[16px] bg-white/8">
                  <MapPin className="w-5 h-5 text-[#C6FF3D] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-sm">Studio HQ</div>
                    <div className="text-xs text-white/70">
                      {AGENCY_CONTACT.location}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-[26px] bg-[#FF5C8A] text-[#0C0C0C] border-2 border-[#0C0C0C] p-7 space-y-3">
                <div className="font-display font-bold text-2xl leading-tight">
                  Prefer Google Forms?
                </div>
                <p className="m-0 text-sm font-medium leading-relaxed">
                  You can also drop your enquiry through our classic agency
                  intake form anytime.
                </p>
                <a
                  href={AGENCY_CONTACT.googleFormUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 bg-[#0C0C0C] text-white font-bold text-xs px-5 py-3 rounded-full"
                >
                  Open quick intake form
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </aside>
          </div>
            </div>

            <FaqSection
              heading="Before you hit send"
              description="Quick answers on response times, creator shortlists, and talent applications."
              faqs={CONTACT_FAQS}
            />
          </div>
        </main>
      </PageTransition>

      <SiteFooter />
    </div>
  );
}
