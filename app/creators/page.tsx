import React from 'react';
import type { Metadata } from 'next';
import SubpageHero from '@/components/SubpageHero';
import SiteFooter from '@/components/SiteFooter';
import PageTransition from '@/components/PageTransition';
import CreatorsDirectory from '@/components/CreatorsDirectory';
import {
  CREATORS,
  getUniqueCreatorCities,
  getUniqueCreatorNiches,
} from '@/lib/data';

export const metadata: Metadata = {
  title: 'Creators — NEST Exclusive Roster',
  description:
    'Filter, shortlist, and book NEST exclusive Gen Z creators across Delhi, Mumbai, Chandigarh, Darjeeling, and Canada.',
};

export default function CreatorsPage() {
  const cities = getUniqueCreatorCities();
  const niches = getUniqueCreatorNiches();

  return (
    <div className="font-body text-[#0C0C0C] bg-[#F4F4EF] min-h-screen flex flex-col">
      <SubpageHero
        eyebrow="NEST Exclusives · 13 Featured + 5,000+ Network"
        title={
          <>
            The creators Gen Z{' '}
            <span className="inline-block bg-[#C6FF3D] text-[#0C0C0C] px-4 rounded-[16px] -rotate-1">
              already follows.
            </span>
          </>
        }
        description="Filter by city, niche, or engagement rate. Add multiple creators to your campaign shortlist and send a single brief to our Delhi talent desk."
      />

      <PageTransition>
        <main className="py-[clamp(48px,8vw,96px)] px-[clamp(20px,5vw,72px)]">
          <div className="max-w-[1296px] mx-auto">
            <CreatorsDirectory
              creators={CREATORS}
              cities={cities}
              niches={niches}
            />
          </div>
        </main>
      </PageTransition>

      <SiteFooter />
    </div>
  );
}
