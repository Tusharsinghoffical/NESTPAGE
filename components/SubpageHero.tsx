import React from 'react';
import SiteNav from './SiteNav';

interface SubpageHeroProps {
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
  actions?: React.ReactNode;
}

export default function SubpageHero({
  eyebrow,
  title,
  description,
  actions,
}: SubpageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#0C0C0C] text-[#F7F7F7] px-[clamp(20px,5vw,72px)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-[-260px] top-[-320px] w-[820px] h-[820px] rounded-full bg-[#C6FF3D] opacity-30 blur-[160px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[25%] bottom-[-420px] w-[640px] h-[640px] rounded-full bg-[#7C5CFF] opacity-25 blur-[160px]"
      />
      <SiteNav />
      <div className="relative max-w-[1296px] mx-auto pt-[clamp(24px,4vw,44px)] pb-[clamp(48px,6vw,84px)]">
        <div className="inline-flex items-center gap-[10px] py-[8px] px-[16px] border border-white/18 rounded-full text-[13px] text-white/80">
          <span className="w-[8px] h-[8px] rounded-full bg-[#C6FF3D]" />
          {eyebrow}
        </div>
        <h1 className="mt-[24px] mb-0 font-display font-bold text-[clamp(38px,5.6vw,82px)] leading-[0.98] tracking-[-0.045em] max-w-[1040px]">
          {title}
        </h1>
        {description && (
          <p className="mt-[24px] mb-0 max-w-[620px] text-[18px] leading-[1.55] text-white/72">
            {description}
          </p>
        )}
        {actions && (
          <div className="flex flex-wrap gap-[14px] mt-[32px]">{actions}</div>
        )}
      </div>
    </section>
  );
}
