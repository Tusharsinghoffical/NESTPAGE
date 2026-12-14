'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import type { AgencyService } from '@/lib/types';

interface ServiceEstimatorProps {
  service: AgencyService;
}

export default function ServiceEstimator({ service }: ServiceEstimatorProps) {
  const [selectedTierIdx, setSelectedTierIdx] = useState(1);
  const [creatorScale, setCreatorScale] = useState(20);
  const [usageRights, setUsageRights] = useState(true);
  const [whitelisting, setWhitelisting] = useState(false);

  const selectedTier = service.tiers[selectedTierIdx] ?? service.tiers[0];
  const estimatedViewsMillions = Math.max(
    2,
    Math.round(creatorScale * (whitelisting ? 0.55 : 0.35))
  );

  const contactHref = `/contact?service=${encodeURIComponent(
    service.title
  )}&budget=${encodeURIComponent(
    selectedTier.priceRange
  )}&tier=${encodeURIComponent(
    `${selectedTier.name} (${creatorScale} deliverables/creators${
      usageRights ? ', paid usage' : ''
    }${whitelisting ? ', whitelisting' : ''})`
  )}`;

  return (
    <div className="rounded-[28px] bg-[#0C0C0C] text-white p-[clamp(24px,4vw,44px)] border border-white/10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="m-0 text-[13px] font-bold tracking-[0.1em] text-[#C6FF3D]">
            ( CAMPAIGN SCOPE BUILDER )
          </p>
          <h2 className="mt-3 mb-0 font-display font-bold text-[clamp(28px,3.2vw,44px)] tracking-[-0.03em] leading-tight">
            Pick a tier &amp; configure scope
          </h2>
        </div>
        <div className="text-sm text-white/65">
          Est. organic + paid velocity:{' '}
          <span className="font-display font-bold text-[#C6FF3D] text-base">
            {estimatedViewsMillions}M+ views
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {service.tiers.map((tier, idx) => {
          const active = idx === selectedTierIdx;
          return (
            <button
              key={tier.name}
              type="button"
              onClick={() => setSelectedTierIdx(idx)}
              className={`text-left rounded-[22px] p-6 border-2 transition-all cursor-pointer flex flex-col justify-between gap-5 ${
                active
                  ? 'bg-[#C6FF3D] text-[#0C0C0C] border-[#C6FF3D]'
                  : 'bg-[#161616] text-white border-white/15 hover:border-white/40'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      active
                        ? 'bg-[#0C0C0C] text-[#C6FF3D]'
                        : 'bg-white/10 text-white/80'
                    }`}
                  >
                    {tier.badge}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      active ? 'text-[#0C0C0C]/75' : 'text-white/55'
                    }`}
                  >
                    {tier.turnaround}
                  </span>
                </div>
                <div className="font-display font-bold text-[24px] tracking-[-0.03em]">
                  {tier.name}
                </div>
                <div className="font-display font-extrabold text-[22px] mt-1">
                  {tier.priceRange}
                </div>
              </div>

              <ul className="m-0 p-0 list-none space-y-2 text-sm">
                {tier.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center pt-6 border-t border-white/15">
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-white/75 font-medium">
                Target creators / monthly assets
              </span>
              <span className="font-display font-bold text-[#C6FF3D]">
                {creatorScale}
              </span>
            </div>
            <input
              type="range"
              min={5}
              max={80}
              step={5}
              value={creatorScale}
              onChange={(e) => setCreatorScale(Number(e.target.value))}
              aria-label="Target creators or monthly assets"
              className="w-full accent-[#C6FF3D] cursor-pointer"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setUsageRights((v) => !v)}
              className={`px-4 py-2.5 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
                usageRights
                  ? 'bg-white text-[#0C0C0C] border-white'
                  : 'bg-transparent text-white/75 border-white/25'
              }`}
            >
              {usageRights ? '✓ ' : '+ '}Paid ad usage rights
            </button>
            <button
              type="button"
              onClick={() => setWhitelisting((v) => !v)}
              className={`px-4 py-2.5 rounded-full text-xs font-bold border cursor-pointer transition-colors ${
                whitelisting
                  ? 'bg-[#FF5C8A] text-[#0C0C0C] border-[#FF5C8A]'
                  : 'bg-transparent text-white/75 border-white/25'
              }`}
            >
              {whitelisting ? '✓ ' : '+ '}Creator whitelisting boost
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-4">
          <div className="sm:text-right">
            <div className="text-xs text-white/60">Selected package</div>
            <div className="font-display font-bold text-xl">
              {selectedTier.name} · {selectedTier.priceRange}
            </div>
          </div>
          <Link
            href={contactHref}
            className="inline-flex items-center justify-center gap-2 bg-[#C6FF3D] text-[#0C0C0C] font-bold text-[15px] py-4 px-7 rounded-full whitespace-nowrap"
          >
            Lock this brief
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
