import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import SubpageHero from '@/components/SubpageHero';
import SiteFooter from '@/components/SiteFooter';
import PageTransition from '@/components/PageTransition';
import ServiceEstimator from '@/components/ServiceEstimator';
import CaseStudyCard from '@/components/CaseStudyCard';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import {
  CASE_STUDIES,
  CREATORS,
  SERVICES,
  getServiceBySlug,
} from '@/lib/data';
import {
  buildPageMetadata,
  buildServiceSchema,
  buildWebPageSchema,
  getServiceMetaCopy,
} from '@/lib/seo';

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    return buildPageMetadata({
      title: 'Service Not Found — NEST',
      description: 'The requested NEST agency service page could not be found.',
      path: `/services/${slug}`,
      noIndex: true,
    });
  }
  const meta = getServiceMetaCopy(service);
  return buildPageMetadata({
    title: meta.title,
    description: meta.description,
    path: `/services/${service.slug}`,
    keywords: [
      `${service.title} agency India`,
      `${service.title} New Delhi`,
      ...service.bullets,
      'NEST agency',
    ],
  });
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const relatedCases = CASE_STUDIES.filter((c) =>
    service.relatedCaseSlugs.includes(c.slug)
  );
  const featuredCreators = CREATORS.filter((c) =>
    service.featuredCreatorSlugs.includes(c.slug)
  );

  return (
    <div className="font-body text-[#0C0C0C] bg-[#F4F4EF] min-h-screen flex flex-col">
      <JsonLd
        data={buildWebPageSchema({
          title: `${service.title} Agency in New Delhi | NEST`,
          description: service.fullDescription,
          path: `/services/${service.slug}`,
        })}
      />
      <JsonLd data={buildServiceSchema(service)} />

      <SubpageHero
        eyebrow={`Service ${service.number} · ${service.turnaround}`}
        title={service.title}
        description={service.fullDescription}
        actions={
          <>
            <Link
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              className="bg-[#C6FF3D] text-[#0C0C0C] font-bold text-[15px] py-4 px-7 rounded-full"
            >
              Start {service.title} brief ↗
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 border border-white/30 text-white font-semibold text-[15px] py-4 px-7 rounded-full"
            >
              <ArrowLeft className="w-4 h-4" />
              All services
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
                  { name: 'Services', path: '/services' },
                  { name: service.title, path: `/services/${service.slug}` },
                ]}
              />
            {/* Deliverables + Ideal For */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-7 bg-white rounded-[28px] p-[clamp(24px,4vw,40px)] border-2 border-[#0C0C0C]">
                <p className="m-0 text-[13px] font-bold tracking-[0.1em] text-[#5F5F5F]">
                  ( WHAT&apos;S INCLUDED )
                </p>
                <h2 className="mt-3 mb-6 font-display font-bold text-[clamp(28px,3vw,40px)] tracking-[-0.03em]">
                  End-to-end execution
                </h2>
                <ul className="m-0 p-0 list-none space-y-3.5 text-[16px]">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C6FF3D] text-[#0C0C0C]">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="font-medium leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="bg-[#C6FF3D] rounded-[28px] p-[clamp(24px,4vw,36px)] border-2 border-[#0C0C0C]">
                  <p className="m-0 text-[13px] font-bold tracking-[0.1em] text-[#0C0C0C]/70">
                    ( IDEAL FOR )
                  </p>
                  <ul className="mt-4 mb-0 p-0 list-none space-y-3 font-semibold text-[16px]">
                    {service.idealFor.map((item) => (
                      <li key={item}>↳ {item}</li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#0C0C0C] text-white rounded-[28px] p-[clamp(24px,4vw,36px)] grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-white/60">Typical speed</div>
                    <div className="font-display font-bold text-xl text-[#C6FF3D] mt-1">
                      {service.turnaround}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-white/60">Impact benchmark</div>
                    <div className="font-display font-bold text-xl text-white mt-1">
                      {service.avgReach}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>

            {/* Interactive Tier & Scope Estimator */}
            <ServiceEstimator service={service} />

            {/* Related Case Studies */}
            {relatedCases.length > 0 && (
              <section>
                <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="m-0 text-[13px] font-bold tracking-[0.1em] text-[#5F5F5F]">
                      ( PROOF IN THE FEED )
                    </p>
                    <h2 className="mt-2 mb-0 font-display font-bold text-[clamp(30px,3.6vw,48px)] tracking-[-0.04em]">
                      Recent {service.title} work
                    </h2>
                  </div>
                  <Link
                    href="/work"
                    className="font-bold py-3 px-6 border-2 border-[#0C0C0C] text-[#0C0C0C] rounded-full text-sm"
                  >
                    See all case studies →
                  </Link>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {relatedCases.map((study) => (
                    <CaseStudyCard key={study.slug} study={study} />
                  ))}
                </div>
              </section>
            )}

            {/* Featured Creators for this Service */}
            {featuredCreators.length > 0 && (
              <section>
                <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="m-0 text-[13px] font-bold tracking-[0.1em] text-[#5F5F5F]">
                      ( SAMPLE TALENT )
                    </p>
                    <h2 className="mt-2 mb-0 font-display font-bold text-[clamp(30px,3.6vw,48px)] tracking-[-0.04em]">
                      Creators who crush this format
                    </h2>
                  </div>
                  <Link
                    href="/creators"
                    className="inline-flex items-center gap-1.5 font-bold py-3 px-6 bg-[#0C0C0C] text-white rounded-full text-sm"
                  >
                    Browse all 13 exclusives
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {featuredCreators.map((creator) => (
                    <Link
                      key={creator.slug}
                      href={`/creators/${creator.slug}`}
                      className="block rounded-[24px] overflow-hidden bg-white border-2 border-[#0C0C0C]"
                    >
                      <div className="aspect-[492/640] overflow-hidden bg-[#222]">
                        <Image
                          src={creator.image}
                          alt={`${creator.name} (${creator.handle}), Gen Z ${creator.niches[0]} creator from ${creator.city} at NEST`}
                          width={492}
                          height={640}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover block"
                        />
                      </div>
                      <div className="p-4">
                        <div className="font-display font-bold text-lg">
                          {creator.name}
                        </div>
                        <div className="text-xs text-[#5F5F5F] mt-0.5 mb-3">
                          {creator.handle} · {creator.city}
                        </div>
                        <div className="flex gap-2 text-xs font-bold">
                          <span className="bg-[#F4F4EF] py-1.5 px-3 rounded-full">
                            IG {creator.igFollowers}
                          </span>
                          <span className="bg-[#C6FF3D] py-1.5 px-3 rounded-full">
                            ER {creator.engagementRate}
                          </span>
                        </div>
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
