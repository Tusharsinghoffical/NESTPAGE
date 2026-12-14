import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ExternalLink, MapPin } from 'lucide-react';
import SubpageHero from '@/components/SubpageHero';
import SiteFooter from '@/components/SiteFooter';
import PageTransition from '@/components/PageTransition';
import CreatorBookingPanel from '@/components/CreatorBookingPanel';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { CREATORS, getCreatorBySlug } from '@/lib/data';
import { buildCreatorProfileSchema, buildPageMetadata } from '@/lib/seo';

interface CreatorDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CREATORS.map((creator) => ({ slug: creator.slug }));
}

export async function generateMetadata({
  params,
}: CreatorDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const creator = getCreatorBySlug(slug);
  if (!creator) {
    return buildPageMetadata({
      title: 'Creator Not Found — NEST',
      description: 'The requested NEST exclusive creator profile could not be found.',
      path: `/creators/${slug}`,
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: `${creator.name} (${creator.handle}) — NEST Creator`,
    description: `Book ${creator.name} (${creator.handle}), ${creator.igFollowers} IG followers, ${creator.engagementRate} ER Gen Z ${creator.niches.join(
      ' & '
    )} creator in ${creator.city} via NEST.`,
    path: `/creators/${creator.slug}`,
    ogImage: creator.image,
    ogImageAlt: `${creator.name} (${creator.handle}) — NEST Exclusive Creator`,
    ogType: 'profile',
    keywords: [
      creator.name,
      creator.handle,
      `${creator.city} influencer`,
      ...creator.niches,
      'NEST creator',
    ],
  });
}

export default async function CreatorDetailPage({
  params,
}: CreatorDetailPageProps) {
  const { slug } = await params;
  const creator = getCreatorBySlug(slug);
  if (!creator) notFound();

  const relatedCreators = CREATORS.filter(
    (c) =>
      c.slug !== creator.slug &&
      c.niches.some((n) => creator.niches.includes(n))
  ).slice(0, 4);

  return (
    <div className="font-body text-[#0C0C0C] bg-[#F4F4EF] min-h-screen flex flex-col">
      <JsonLd data={buildCreatorProfileSchema(creator)} />

      <SubpageHero
        eyebrow={`NEST Exclusive · ${creator.city}`}
        title={
          <>
            {creator.name}{' '}
            <span className="text-[#C6FF3D] block sm:inline text-[clamp(24px,3vw,42px)]">
              {creator.handle}
            </span>
          </>
        }
        description={creator.bio}
        actions={
          <>
            <a
              href={creator.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#C6FF3D] text-[#0C0C0C] font-bold text-[15px] py-4 px-7 rounded-full"
            >
              Open Instagram
              <ExternalLink className="w-4 h-4" />
            </a>
            <Link
              href="/creators"
              className="inline-flex items-center gap-2 border border-white/30 text-white font-semibold text-[15px] py-4 px-7 rounded-full"
            >
              <ArrowLeft className="w-4 h-4" />
              All creators
            </Link>
          </>
        }
      />

      <PageTransition>
        <main
          id="main-content"
          className="py-[clamp(48px,8vw,96px)] px-[clamp(20px,5vw,72px)]"
        >
          <div className="max-w-[1296px] mx-auto space-y-16">
            <div>
              <Breadcrumbs
                items={[
                  { name: 'Home', path: '/' },
                  { name: 'Creators', path: '/creators' },
                  { name: creator.name, path: `/creators/${creator.slug}` },
                ]}
              />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Portrait + Key Stats */}
              <div className="lg:col-span-5 space-y-5">
                <div className="rounded-[28px] overflow-hidden border-2 border-[#0C0C0C] bg-white">
                  <div className="aspect-[492/640] bg-[#222]">
                    <Image
                      src={creator.image}
                      alt={`${creator.name} (${creator.handle}), Gen Z ${creator.niches.join(' and ')} creator from ${creator.city}`}
                      width={492}
                      height={640}
                      priority
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover block"
                    />
                  </div>
                  <div className="p-5 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center gap-1.5 text-sm font-bold">
                      <MapPin className="w-4 h-4" />
                      {creator.city}
                    </div>
                    <div className="flex flex-wrap gap-2 text-xs font-bold">
                      <span className="bg-[#C6FF3D] py-1.5 px-3 rounded-full">
                        IG {creator.igFollowers}
                      </span>
                      {creator.ytSubscribers && (
                        <span className="bg-[#0C0C0C] text-white py-1.5 px-3 rounded-full">
                          YT {creator.ytSubscribers}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Performance Breakdown & Booking */}
              <div className="lg:col-span-7 space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  <div className="rounded-[22px] bg-white border-2 border-[#0C0C0C] p-5">
                    <div className="text-xs font-bold text-[#5F5F5F]">
                      Engagement Rate
                    </div>
                    <div className="font-display font-extrabold text-3xl mt-1">
                      {creator.engagementRate}
                    </div>
                  </div>
                  <div className="rounded-[22px] bg-white border-2 border-[#0C0C0C] p-5">
                    <div className="text-xs font-bold text-[#5F5F5F]">
                      Avg Reel Views
                    </div>
                    <div className="font-display font-extrabold text-3xl mt-1">
                      {creator.avgReelViews}
                    </div>
                  </div>
                  <div className="rounded-[22px] bg-white border-2 border-[#0C0C0C] p-5 col-span-2 sm:col-span-1">
                    <div className="text-xs font-bold text-[#5F5F5F]">
                      Core Audience
                    </div>
                    <div className="font-display font-extrabold text-2xl mt-1">
                      {creator.audienceAge}
                    </div>
                  </div>
                </div>

                <div className="rounded-[24px] bg-white border-2 border-[#0C0C0C] p-6 grid grid-cols-1 sm:grid-cols-3 gap-6">
                  <div>
                    <div className="text-xs font-bold tracking-[0.08em] text-[#5F5F5F] uppercase mb-2.5">
                      Top Cities
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {creator.topCities.map((c) => (
                        <span
                          key={c}
                          className="text-xs font-bold bg-[#F4F4EF] px-3 py-1.5 rounded-full"
                        >
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-[0.08em] text-[#5F5F5F] uppercase mb-2.5">
                      Best Formats
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {creator.bestFormats.map((f) => (
                        <span
                          key={f}
                          className="text-xs font-bold bg-[#C6FF3D] px-3 py-1.5 rounded-full"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold tracking-[0.08em] text-[#5F5F5F] uppercase mb-2.5">
                      Brand Fit
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {creator.pastBrandCategories.map((cat) => (
                        <span
                          key={cat}
                          className="text-xs font-bold border border-[#0C0C0C] px-3 py-1.5 rounded-full"
                        >
                          {cat}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <CreatorBookingPanel creator={creator} />
              </div>
            </div>
            </div>

            {/* Related Creators */}
            {relatedCreators.length > 0 && (
              <section className="pt-8 border-t-2 border-[#0C0C0C]">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                  <h2 className="m-0 font-display font-bold text-[clamp(26px,3.2vw,40px)] tracking-[-0.04em]">
                    Similar NEST creators
                  </h2>
                  <Link href="/creators" className="font-bold text-sm underline">
                    View full roster →
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {relatedCreators.map((other) => (
                    <Link
                      key={other.slug}
                      href={`/creators/${other.slug}`}
                      className="block rounded-[24px] overflow-hidden bg-white border-2 border-[#0C0C0C]"
                    >
                      <div className="aspect-[492/640] bg-[#222]">
                        <Image
                          src={other.image}
                          alt={`${other.name} (${other.handle}), ${other.niches[0]} creator from ${other.city}`}
                          width={492}
                          height={640}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover block"
                        />
                      </div>
                      <div className="p-4">
                        <div className="font-display font-bold text-lg">
                          {other.name}
                        </div>
                        <div className="text-xs text-[#5F5F5F] mt-0.5 mb-2">
                          {other.handle} · {other.city}
                        </div>
                        <span className="inline-block bg-[#F4F4EF] py-1 px-3 rounded-full text-xs font-bold">
                          IG {other.igFollowers}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>
        </main>
      </PageTransition>

      <SiteFooter />
    </div>
  );
}
