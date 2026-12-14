import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import SubpageHero from '@/components/SubpageHero';
import SiteFooter from '@/components/SiteFooter';
import PageTransition from '@/components/PageTransition';
import CaseVideoPlayer from '@/components/CaseVideoPlayer';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import {
  CASE_STUDIES,
  CREATORS,
  getCaseStudyBySlug,
  getServiceBySlug,
} from '@/lib/data';
import {
  buildCaseStudySchema,
  buildPageMetadata,
  buildWebPageSchema,
  getCaseStudyMetaCopy,
} from '@/lib/seo';

interface CaseStudyDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CASE_STUDIES.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return buildPageMetadata({
      title: 'Case Study Not Found — NEST',
      description: 'The requested NEST campaign case study could not be found.',
      path: `/work/${slug}`,
      noIndex: true,
    });
  }
  const meta = getCaseStudyMetaCopy(study);
  return buildPageMetadata({
    title: meta.title,
    description: meta.description,
    path: `/work/${study.slug}`,
    ogImage: study.posterSrc,
    ogImageAlt: `${study.brand} × NEST — ${study.title} (${study.viewsLabel})`,
    ogType: 'article',
    keywords: [
      `${study.brand} influencer campaign`,
      `${study.brand} ${study.tag}`,
      'NEST case study',
      'Gen Z creator marketing India',
    ],
  });
}

export default async function CaseStudyDetailPage({
  params,
}: CaseStudyDetailPageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  const service = getServiceBySlug(study.serviceSlug);
  const involvedCreators = CREATORS.filter((c) =>
    study.creatorSlugs.includes(c.slug)
  );
  const otherCases = CASE_STUDIES.filter((c) => c.slug !== study.slug).slice(
    0,
    3
  );

  return (
    <div className="font-body text-[#0C0C0C] bg-[#F4F4EF] min-h-screen flex flex-col">
      <JsonLd
        data={buildWebPageSchema({
          title: `${study.brand} ${study.title} (${study.viewsLabel}) | NEST`,
          description: study.objective,
          path: `/work/${study.slug}`,
        })}
      />
      <JsonLd data={buildCaseStudySchema(study)} />

      <SubpageHero
        eyebrow={`${study.brand} · ${study.tag} · ${study.period}`}
        title={
          <>
            {study.brand} × NEST:{' '}
            <span className="text-[#C6FF3D]">{study.title}</span>
          </>
        }
        description={study.resultsSummary}
        actions={
          <>
            <Link
              href={`/contact?service=${encodeURIComponent(
                service?.title ?? 'Influencer Marketing'
              )}&case=${encodeURIComponent(`${study.brand} — ${study.title}`)}`}
              className="bg-[#C6FF3D] text-[#0C0C0C] font-bold text-[15px] py-4 px-7 rounded-full"
            >
              Run a similar campaign ↗
            </Link>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 border border-white/30 text-white font-semibold text-[15px] py-4 px-7 rounded-full"
            >
              <ArrowLeft className="w-4 h-4" />
              All case studies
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
                  { name: 'Work', path: '/work' },
                  {
                    name: `${study.brand} — ${study.title}`,
                    path: `/work/${study.slug}`,
                  },
                ]}
              />
            {/* Metrics Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {study.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="bg-[#0C0C0C] text-white rounded-[24px] p-6 border border-white/10"
                >
                  <div className="font-display font-extrabold text-[clamp(32px,4vw,52px)] text-[#C6FF3D] leading-none tracking-[-0.04em]">
                    {metric.value}
                  </div>
                  <div className="text-sm text-white/70 mt-3">
                    {metric.label}
                  </div>
                </div>
              ))}
            </div>
            </div>

            {/* Video + Strategy Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <CaseVideoPlayer
                  src={study.videoSrc}
                  poster={study.posterSrc}
                  ariaLabel={study.videoAriaLabel}
                />
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="bg-white rounded-[28px] p-[clamp(24px,4vw,38px)] border-2 border-[#0C0C0C]">
                  <p className="m-0 text-[13px] font-bold tracking-[0.1em] text-[#5F5F5F]">
                    ( THE BRIEF )
                  </p>
                  <h2 className="mt-3 mb-4 font-display font-bold text-[clamp(26px,3vw,36px)] tracking-[-0.03em]">
                    Objective
                  </h2>
                  <p className="m-0 text-[16px] leading-[1.65] text-[#2A2A2A]">
                    {study.objective}
                  </p>
                </div>

                <div className="bg-white rounded-[28px] p-[clamp(24px,4vw,38px)] border-2 border-[#0C0C0C]">
                  <p className="m-0 text-[13px] font-bold tracking-[0.1em] text-[#5F5F5F]">
                    ( HOW WE CRACKED IT )
                  </p>
                  <h2 className="mt-3 mb-5 font-display font-bold text-[clamp(26px,3vw,36px)] tracking-[-0.03em]">
                    Strategy &amp; Execution
                  </h2>
                  <ol className="m-0 p-0 list-none space-y-4">
                    {study.approach.map((step, i) => (
                      <li key={step} className="flex items-start gap-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C6FF3D] font-display font-extrabold text-sm text-[#0C0C0C]">
                          0{i + 1}
                        </span>
                        <span className="text-[16px] leading-[1.6] text-[#2A2A2A]">
                          {step}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="bg-[#C6FF3D] rounded-[28px] p-[clamp(24px,4vw,36px)] border-2 border-[#0C0C0C]">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <p className="m-0 text-[13px] font-bold tracking-[0.1em] text-[#0C0C0C]/75">
                      ( DELIVERABLES )
                    </p>
                    {service && (
                      <Link
                        href={`/services/${service.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-bold bg-[#0C0C0C] text-white px-3.5 py-1.5 rounded-full"
                      >
                        Service: {service.title}
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </Link>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {study.deliverables.map((item) => (
                      <div
                        key={item}
                        className="flex items-center gap-2.5 bg-white/80 rounded-[14px] px-4 py-3 text-sm font-bold"
                      >
                        <Check className="w-4 h-4 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Featured Creators */}
            {involvedCreators.length > 0 && (
              <section>
                <p className="m-0 text-[13px] font-bold tracking-[0.1em] text-[#5F5F5F]">
                  ( TALENT SPOTLIGHT )
                </p>
                <h2 className="mt-2 mb-6 font-display font-bold text-[clamp(28px,3.4vw,44px)] tracking-[-0.04em]">
                  Creators matching this campaign format
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                  {involvedCreators.map((creator) => (
                    <Link
                      key={creator.slug}
                      href={`/creators/${creator.slug}`}
                      className="block rounded-[24px] overflow-hidden bg-white border-2 border-[#0C0C0C]"
                    >
                      <div className="aspect-[492/640] overflow-hidden bg-[#222]">
                        <Image
                          src={creator.image}
                          alt={`${creator.name} (${creator.handle}), Gen Z ${creator.niches[0]} creator from ${creator.city}`}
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
                        <span className="inline-block bg-[#F4F4EF] py-1.5 px-3 rounded-full text-xs font-bold">
                          IG {creator.igFollowers}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* More Work */}
            <section className="pt-8 border-t-2 border-[#0C0C0C]">
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <h2 className="m-0 font-display font-bold text-[clamp(26px,3vw,40px)] tracking-[-0.03em]">
                  More campaigns from NEST
                </h2>
                <Link
                  href="/work"
                  className="font-bold text-sm underline"
                >
                  View all work →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {otherCases.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/work/${other.slug}`}
                    className="block rounded-[22px] bg-white border-2 border-[#0C0C0C] p-6"
                  >
                    <span className="inline-block text-xs font-bold bg-[#F4F4EF] px-3 py-1 rounded-full mb-3">
                      {other.tag}
                    </span>
                    <div className="font-display font-bold text-2xl">
                      {other.brand} — {other.title}
                    </div>
                    <div className="text-sm text-[#5F5F5F] mt-2">
                      {other.summaryLine}
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          </div>
        </main>
      </PageTransition>

      <SiteFooter />
    </div>
  );
}
