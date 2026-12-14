import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowLeft, Check } from 'lucide-react';
import SubpageHero from '@/components/SubpageHero';
import SiteFooter from '@/components/SiteFooter';
import PageTransition from '@/components/PageTransition';
import JobApplicationForm from '@/components/JobApplicationForm';
import Breadcrumbs from '@/components/Breadcrumbs';
import JsonLd from '@/components/JsonLd';
import { AGENCY_CONTACT, CAREER_ROLES, getCareerRoleBySlug } from '@/lib/data';
import {
  buildJobPostingSchema,
  buildPageMetadata,
  buildWebPageSchema,
  getCareerRoleMetaCopy,
} from '@/lib/seo';

interface CareerDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return CAREER_ROLES.map((role) => ({ slug: role.slug }));
}

export async function generateMetadata({
  params,
}: CareerDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const role = getCareerRoleBySlug(slug);
  if (!role) {
    return buildPageMetadata({
      title: 'Role Not Found — NEST Careers',
      description: 'The requested career role at NEST could not be found.',
      path: `/careers/${slug}`,
      noIndex: true,
    });
  }
  const meta = getCareerRoleMetaCopy(role);
  return buildPageMetadata({
    title: meta.title,
    description: meta.description,
    path: `/careers/${role.slug}`,
    keywords: [
      `${role.title} New Delhi`,
      `${role.department} jobs Delhi`,
      'NEST agency careers',
    ],
  });
}

export default async function CareerDetailPage({
  params,
}: CareerDetailPageProps) {
  const { slug } = await params;
  const role = getCareerRoleBySlug(slug);
  if (!role) notFound();

  const otherRoles = CAREER_ROLES.filter((r) => r.slug !== role.slug);

  return (
    <div className="font-body text-[#0C0C0C] bg-[#F4F4EF] min-h-screen flex flex-col">
      <JsonLd
        data={buildWebPageSchema({
          title: `${role.title} (${role.location}) | NEST Careers`,
          description: role.summary,
          path: `/careers/${role.slug}`,
        })}
      />
      <JsonLd data={buildJobPostingSchema(role)} />

      <SubpageHero
        eyebrow={`${role.department} · ${role.location} · ${role.experience}`}
        title={role.title}
        description={role.summary}
        actions={
          <>
            <Link
              href="/careers"
              className="inline-flex items-center gap-2 border border-white/30 text-white font-semibold text-[15px] py-4 px-7 rounded-full"
            >
              <ArrowLeft className="w-4 h-4" />
              All open roles
            </Link>
            <a
              href={`mailto:${AGENCY_CONTACT.email}?subject=${encodeURIComponent(
                `Application: ${role.title}`
              )}`}
              className="bg-white text-[#0C0C0C] font-bold text-[15px] py-4 px-7 rounded-full"
            >
              Or email CV directly ↗
            </a>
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
                  { name: 'Careers', path: '/careers' },
                  { name: role.title, path: `/careers/${role.slug}` },
                ]}
              />
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <div className="bg-white rounded-[28px] border-2 border-[#0C0C0C] p-[clamp(24px,4vw,38px)]">
                  <p className="m-0 text-xs font-bold tracking-[0.1em] text-[#5F5F5F]">
                    ( WHAT YOU&apos;LL DO )
                  </p>
                  <h2 className="mt-2 mb-5 font-display font-bold text-3xl tracking-[-0.03em]">
                    Responsibilities
                  </h2>
                  <ul className="m-0 p-0 list-none space-y-3.5 text-[15px]">
                    {role.responsibilities.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C6FF3D] text-[#0C0C0C]">
                          <Check className="w-3.5 h-3.5" />
                        </span>
                        <span className="leading-relaxed font-medium">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-white rounded-[28px] border-2 border-[#0C0C0C] p-[clamp(24px,4vw,38px)]">
                  <p className="m-0 text-xs font-bold tracking-[0.1em] text-[#5F5F5F]">
                    ( WHAT WE LOOK FOR )
                  </p>
                  <h2 className="mt-2 mb-5 font-display font-bold text-3xl tracking-[-0.03em]">
                    Requirements
                  </h2>
                  <ul className="m-0 p-0 list-none space-y-3 text-[15px]">
                    {role.requirements.map((item) => (
                      <li key={item} className="font-medium leading-relaxed">
                        ↳ {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-[#C6FF3D] rounded-[28px] border-2 border-[#0C0C0C] p-[clamp(24px,4vw,34px)]">
                  <p className="m-0 text-xs font-bold tracking-[0.1em] text-[#0C0C0C]/75">
                    ( PERKS AT NEST )
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mt-4">
                    {role.perks.map((perk) => (
                      <div
                        key={perk}
                        className="rounded-[16px] bg-white/85 p-4 text-sm font-bold leading-snug"
                      >
                        {perk}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <JobApplicationForm role={role} />
              </div>
            </div>
            </div>

            <section className="pt-8 border-t-2 border-[#0C0C0C]">
              <h2 className="mt-0 mb-5 font-display font-bold text-3xl tracking-[-0.03em]">
                Other open roles
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {otherRoles.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/careers/${other.slug}`}
                    className="block rounded-[22px] bg-white border-2 border-[#0C0C0C] p-6"
                  >
                    <div className="text-xs font-bold text-[#5F5F5F] mb-2">
                      {other.department}
                    </div>
                    <div className="font-display font-bold text-xl">
                      {other.title}
                    </div>
                    <div className="text-sm font-semibold text-[#5F5F5F] mt-2">
                      {other.location}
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
