import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import SubpageHero from '@/components/SubpageHero';
import SiteFooter from '@/components/SiteFooter';
import PageTransition from '@/components/PageTransition';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { AGENCY_CONTACT } from '@/lib/data';
import { buildPageMetadata, buildWebPageSchema } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy — NEST Creator-Led Agency',
  description:
    'Read how NEST Creator-Led Agency in New Delhi handles brand campaign briefs, creator onboarding details, browser shortlist data, and job applications.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <div className="font-body text-[#0C0C0C] bg-[#F4F4EF] min-h-screen flex flex-col">
      <JsonLd
        data={buildWebPageSchema({
          title: 'Privacy Policy — NEST Creator-Led Agency',
          description:
            'How NEST handles brand enquiries, creator onboarding details, and job applications.',
          path: '/privacy',
        })}
      />

      <SubpageHero
        eyebrow="Legal · Updated 2026"
        title="Privacy Policy"
        description="Straightforward, transparent terms on how NEST handles campaign briefs, creator submissions, and career applications."
      />

      <PageTransition>
        <main
          id="main-content"
          className="py-[clamp(48px,8vw,96px)] px-[clamp(20px,5vw,72px)]"
        >
          <div className="max-w-[920px] mx-auto">
            <Breadcrumbs
              items={[
                { name: 'Home', path: '/' },
                { name: 'Privacy Policy', path: '/privacy' },
              ]}
            />
          <div className="bg-white rounded-[28px] border-2 border-[#0C0C0C] p-[clamp(26px,4vw,48px)] space-y-8">
            <section className="space-y-2">
              <h2 className="m-0 font-display font-bold text-2xl">
                1. Information You Share
              </h2>
              <p className="m-0 text-[15px] leading-relaxed text-[#3A3A3A]">
                When you submit a brand campaign brief, apply for an open role,
                or request representation as a creator, NEST collects only the
                contact details, handles, portfolio links, and campaign notes
                you choose to provide.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="m-0 font-display font-bold text-2xl">
                2. How We Use It
              </h2>
              <p className="m-0 text-[15px] leading-relaxed text-[#3A3A3A]">
                We use your submission strictly to prepare creator shortlists,
                respond to campaign enquiries, evaluate job applications, or
                discuss talent management. We never sell or rent your data to
                third-party brokers.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="m-0 font-display font-bold text-2xl">
                3. Local Browser Storage
              </h2>
              <p className="m-0 text-[15px] leading-relaxed text-[#3A3A3A]">
                Our website saves your creator shortlist and recent submission
                reference IDs locally in your browser so you don&apos;t lose
                your picks while browsing. You can clear your shortlist at any
                time in one click.
              </p>
            </section>

            <section className="space-y-2">
              <h2 className="m-0 font-display font-bold text-2xl">
                4. Contact &amp; Deletion Requests
              </h2>
              <p className="m-0 text-[15px] leading-relaxed text-[#3A3A3A]">
                To update or remove any information you&apos;ve shared with
                NEST, email us at{' '}
                <a
                  href={`mailto:${AGENCY_CONTACT.email}`}
                  className="font-bold underline"
                >
                  {AGENCY_CONTACT.email}
                </a>{' '}
                or visit our{' '}
                <Link href="/contact" className="font-bold underline">
                  Contact page
                </Link>
                .
              </p>
            </section>
          </div>
          </div>
        </main>
      </PageTransition>

      <SiteFooter />
    </div>
  );
}
