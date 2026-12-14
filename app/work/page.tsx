import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import SubpageHero from '@/components/SubpageHero';
import SiteFooter from '@/components/SiteFooter';
import PageTransition from '@/components/PageTransition';
import WorkExplorer from '@/components/WorkExplorer';
import { CASE_STUDIES } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Work & Case Studies — NEST Creator-Led Agency',
  description:
    'Explore 400M+ views of Flipkart, Myntra, IKEA, and Gen Z creator campaigns produced by NEST.',
};

export default function WorkPage() {
  return (
    <div className="font-body text-[#0C0C0C] bg-[#F4F4EF] min-h-screen flex flex-col">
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
        <main className="py-[clamp(48px,8vw,96px)] px-[clamp(20px,5vw,72px)]">
          <div className="max-w-[1296px] mx-auto">
            <WorkExplorer studies={CASE_STUDIES} />
          </div>
        </main>
      </PageTransition>

      <SiteFooter />
    </div>
  );
}
