import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { Check } from 'lucide-react';
import SubpageHero from '@/components/SubpageHero';
import SiteFooter from '@/components/SiteFooter';
import PageTransition from '@/components/PageTransition';
import TimelineCalculator from '@/components/TimelineCalculator';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaqSection from '@/components/FaqSection';
import JsonLd from '@/components/JsonLd';
import { PROCESS_STEPS } from '@/lib/data';
import { PROCESS_FAQS } from '@/lib/aeo-data';
import {
  buildPageMetadata,
  buildProcessHowToSchema,
  buildWebPageSchema,
} from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'How We Work — 4-Stage Creator Campaign Process | NEST',
  description:
    'See how NEST takes brands from brief to buzz in 14 days across 4 transparent stages: Brief, Scout, Create, and Report, with a live timeline planner.',
  path: '/process',
  keywords: [
    'influencer campaign workflow',
    'how creator marketing works',
    'influencer agency timeline India',
    'NEST agency process',
  ],
});

const STEP_ACCENT_CLASS: Record<string, string> = {
  '01': 'bg-[#C6FF3D]',
  '02': 'bg-[#FF5C8A]',
  '03': 'bg-[#A48BFF]',
  '04': 'bg-[#FFB547]',
};

export default function ProcessPage() {
  return (
    <div className="font-body text-[#0C0C0C] bg-[#F4F4EF] min-h-screen flex flex-col">
      <JsonLd
        data={buildWebPageSchema({
          title: 'How We Work — 4-Stage Creator Campaign Process | NEST',
          description:
            'See how NEST takes brands from brief to buzz in 14 days across 4 transparent stages: Brief, Scout, Create, and Report.',
          path: '/process',
        })}
      />
      <JsonLd data={buildProcessHowToSchema(PROCESS_STEPS)} />

      <SubpageHero
        eyebrow="How We Work · 04 Clear Stages"
        title={
          <>
            From brief to{' '}
            <span className="inline-block bg-[#C6FF3D] text-[#0C0C0C] px-4 rounded-[16px] -rotate-2">
              buzz.
            </span>
          </>
        }
        description="Zero bloated decks, zero mystery timelines. Here is exactly how NEST takes your brand from kickoff call to millions of Gen Z views."
        actions={
          <Link
            href="/contact"
            className="bg-[#C6FF3D] text-[#0C0C0C] font-bold text-[15px] py-4 px-7 rounded-full"
          >
            Start Step 01 now ↗
          </Link>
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
                  { name: 'Process', path: '/process' },
                ]}
              />

              <div className="space-y-6">
                {PROCESS_STEPS.map((step) => (
                  <section
                    key={step.slug}
                    id={`step-${step.number}`}
                    className="scroll-mt-8 rounded-[28px] bg-white border-2 border-[#0C0C0C] p-[clamp(24px,4vw,42px)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                  >
                    <div className="lg:col-span-5 space-y-4">
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-[58px] h-[58px] rounded-full flex items-center justify-center font-display font-extrabold text-[20px] text-[#0C0C0C] shrink-0 ${
                            STEP_ACCENT_CLASS[step.number] ?? 'bg-[#C6FF3D]'
                          }`}
                        >
                          {step.number}
                        </div>
                        <div>
                          <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#5F5F5F]">
                            Typical window · {step.durationDays} days
                          </span>
                          <h2 className="m-0 font-display font-bold text-[clamp(30px,3.2vw,42px)] tracking-[-0.03em] leading-none">
                            {step.title}
                          </h2>
                        </div>
                      </div>
                      <p className="m-0 text-[16px] leading-[1.6] text-[#2A2A2A]">
                        {step.details}
                      </p>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-[20px] bg-[#F4F4EF] p-5">
                        <div className="text-xs font-bold tracking-[0.08em] text-[#5F5F5F] uppercase mb-3">
                          What NEST delivers
                        </div>
                        <ul className="m-0 p-0 list-none space-y-2.5 text-sm font-semibold">
                          {step.whatWeDeliver.map((item) => (
                            <li key={item} className="flex items-start gap-2">
                              <Check className="w-4 h-4 shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-[20px] bg-[#0C0C0C] text-white p-5 flex flex-col justify-between">
                        <div>
                          <div className="text-xs font-bold tracking-[0.08em] text-[#C6FF3D] uppercase mb-2">
                            Your touchpoint
                          </div>
                          <p className="m-0 text-sm leading-relaxed text-white/85">
                            {step.clientTouchpoint}
                          </p>
                        </div>
                        <div className="pt-4 mt-4 border-t border-white/15 text-xs text-white/60">
                          Stage {step.number} of 04
                        </div>
                      </div>
                    </div>
                  </section>
                ))}
              </div>
            </div>

            <TimelineCalculator steps={PROCESS_STEPS} />

            <FaqSection
              heading="How our campaign workflow actually runs"
              description="Clear answers on vetting criteria, approval rounds, and turnaround expectations."
              faqs={PROCESS_FAQS}
            />
          </div>
        </main>
      </PageTransition>

      <SiteFooter />
    </div>
  );
}
