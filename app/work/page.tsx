import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import SubpageHero from '@/components/SubpageHero';
import SiteFooter from '@/components/SiteFooter';
import PageTransition from '@/components/PageTransition';
import WorkExplorer from '@/components/WorkExplorer';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { CASE_STUDIES } from '@/lib/data';
import {
  absoluteUrl,
  buildPageMetadata,
  buildWebPageSchema,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Work & Case Studies — 447M+ Creator Views | NEST',
  description:
    'Explore 447M+ views of Flipkart, Myntra, IKEA, and Gen Z creator campaigns produced by NEST Agency in New Delhi with real Reels and results.',
  path: '/work',
  keywords: [
    'influencer marketing case studies India',
    'Flipkart UGC campaign',
    'Myntra UGC series',
    'IKEA India creator collab',
    'NEST agency portfolio',
  ],
});

export default function WorkPage() {
  const workListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'NEST Creator Campaign Case Studies',
    numberOfItems: CASE_STUDIES.length,
    itemListElement: CASE_STUDIES.map((study, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: `${study.brand} — ${study.title} (${study.viewsLabel})`,
      url: absoluteUrl(`/work/${study.slug}`),
    })),
  };

  return (
    <div className="font-body text-[#0C0C0C] bg-[#F4F4EF] min-h-screen flex flex-col">
      <JsonLd
        data={buildWebPageSchema({
          title: 'Work & Case Studies — 447M+ Creator Views | NEST',
          description:
            'Explore 447M+ views of Flipkart, Myntra, IKEA, and Gen Z creator campaigns produced by NEST Agency in New Delhi.',
          path: '/work',
          type: 'CollectionPage',
        })}
      />
      <JsonLd data={workListSchema} />

      <SubpageHero
        eyebrow="Case Studies · 447M+ Tracked Views"
        title={
          <>
            See how we&apos;ve{' '}
            <span className="inline-block bg-[#C6FF3D] text-[#0C0C0C] px-4 rounded-[16px] -rotate-2">
              delivered.
            </span>
          </>
        }
        description="Unmute any reel to watch the actual creator content, or dive into full campaign breakdowns, metrics, and talent lineups."
        actions={
          <Link
            href="/contact"
            className="bg-[#C6FF3D] text-[#0C0C0C] font-bold text-[15px] py-4 px-7 rounded-full"
          >
            Run a campaign like these ↗
          </Link>
        }
      />

      <PageTransition>
        <main
          id="main-content"
          className="py-[clamp(48px,8vw,96px)] px-[clamp(20px,5vw,72px)]"
        >
          <div className="max-w-[1296px] mx-auto">
            <Breadcrumbs
              items={[
                { name: 'Home', path: '/' },
                { name: 'Work', path: '/work' },
              ]}
            />
            <WorkExplorer studies={CASE_STUDIES} />
          </div>
        </main>
      </PageTransition>

      <SiteFooter />
    </div>
  );
}
