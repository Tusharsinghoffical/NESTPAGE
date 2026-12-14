import React from 'react';
import { Plus } from 'lucide-react';
import JsonLd from './JsonLd';
import { buildFaqSchema, type FaqItem } from '@/lib/seo';

interface FaqSectionProps {
  eyebrow?: string;
  heading: string;
  description?: string;
  faqs: FaqItem[];
}

/**
 * Pure HTML5 <details>/<summary> FAQ accordion for AEO & GEO:
 * Zero client JS required, fully crawlable in initial SSR HTML,
 * paired with matching FAQPage JSON-LD structured data.
 */
export default function FaqSection({
  eyebrow = '( FREQUENTLY ASKED )',
  heading,
  description,
  faqs,
}: FaqSectionProps) {
  return (
    <section
      aria-labelledby="faq-heading"
      className="rounded-[28px] bg-white border-2 border-[#0C0C0C] p-[clamp(24px,4vw,44px)]"
    >
      <JsonLd data={buildFaqSchema(faqs)} />

      <div className="mb-8 max-w-[760px]">
        <p className="m-0 text-[13px] font-bold tracking-[0.1em] text-[#5F5F5F]">
          {eyebrow}
        </p>
        <h2
          id="faq-heading"
          className="mt-2.5 mb-0 font-display font-bold text-[clamp(28px,3.4vw,44px)] tracking-[-0.035em] leading-[1.05]"
        >
          {heading}
        </h2>
        {description && (
          <p className="mt-3 mb-0 text-[15px] leading-[1.6] text-[#4A4A4A]">
            {description}
          </p>
        )}
      </div>

      <div className="divide-y-2 divide-[#0C0C0C]/12 border-t-2 border-[#0C0C0C]/12">
        {faqs.map((item, idx) => (
          <details
            key={item.question}
            open={idx === 0}
            className="group py-5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display font-bold text-[clamp(18px,2vw,22px)] tracking-[-0.02em] text-[#0C0C0C] [&::-webkit-details-marker]:hidden">
              <span>{item.question}</span>
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F4F4EF] border border-[#0C0C0C]/20 text-[#0C0C0C] transition-transform duration-200 group-open:rotate-45 group-open:bg-[#C6FF3D]"
              >
                <Plus className="w-4 h-4" />
              </span>
            </summary>
            <p className="mt-3.5 mb-0 max-w-[820px] text-[15px] leading-[1.68] text-[#3A3A3A]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
