'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Calendar } from 'lucide-react';
import type { ProcessStep } from '@/lib/types';

interface TimelineCalculatorProps {
  steps: ProcessStep[];
}

const STEP_BADGE_CLASS: Record<string, string> = {
  '01': 'bg-[#C6FF3D] text-[#0C0C0C]',
  '02': 'bg-[#FF5C8A] text-[#0C0C0C]',
  '03': 'bg-[#A48BFF] text-[#0C0C0C]',
  '04': 'bg-[#FFB547] text-[#0C0C0C]',
};

const DEFAULT_SSR_DATE = '2026-12-15';

function addDays(base: Date, days: number): string {
  const next = new Date(base.getTime());
  next.setDate(next.getDate() + days);
  return next.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });
}

export default function TimelineCalculator({ steps }: TimelineCalculatorProps) {
  const [kickoffDate, setKickoffDate] = useState(DEFAULT_SSR_DATE);
  const [scale, setScale] = useState<'sprint' | 'wave' | 'takeover'>('wave');

  useEffect(() => {
    const now = new Date();
    const localIso = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
      2,
      '0'
    )}-${String(now.getDate()).padStart(2, '0')}`;
    setKickoffDate(localIso);
  }, []);

  const multiplier = scale === 'sprint' ? 0.8 : scale === 'wave' ? 1 : 1.5;

  const schedule = useMemo(() => {
    const start = kickoffDate
      ? new Date(`${kickoffDate}T00:00:00Z`)
      : new Date(`${DEFAULT_SSR_DATE}T00:00:00Z`);
    let elapsed = 0;
    return steps.map((step) => {
      const days = Math.max(1, Math.round(step.durationDays * multiplier));
      const startLabel = addDays(start, elapsed);
      elapsed += days;
      const endLabel = addDays(start, elapsed);
      return {
        ...step,
        days,
        window: `${startLabel} – ${endLabel}`,
      };
    });
  }, [kickoffDate, multiplier, steps]);

  const totalDays = schedule.reduce((acc, s) => acc + s.days, 0);

  return (
    <div className="rounded-[28px] bg-[#0C0C0C] text-white p-[clamp(24px,4vw,44px)] border border-white/10">
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <p className="m-0 text-xs font-bold tracking-[0.1em] text-[#C6FF3D]">
            ( LAUNCH TIMELINE SIMULATOR )
          </p>
          <h2 className="mt-2 mb-0 font-display font-bold text-[clamp(28px,3.2vw,44px)] tracking-[-0.03em]">
            Plan your campaign sprint
          </h2>
        </div>
        <div className="text-sm text-white/70">
          Estimated full cycle:{' '}
          <strong className="font-display text-lg text-[#C6FF3D]">
            {totalDays} days
          </strong>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="rounded-[18px] bg-white/8 border border-white/15 p-4">
          <label
            htmlFor="kickoff-date"
            className="flex items-center gap-2 text-xs font-bold text-white/75 mb-2"
          >
            <Calendar className="w-4 h-4 text-[#C6FF3D]" />
            Kickoff Date
          </label>
          <input
            id="kickoff-date"
            type="date"
            value={kickoffDate}
            onChange={(e) => setKickoffDate(e.target.value)}
            className="w-full rounded-[12px] bg-[#161616] border border-white/20 px-4 py-2.5 text-sm font-semibold text-white outline-none focus:border-[#C6FF3D]"
          />
        </div>

        <div className="rounded-[18px] bg-white/8 border border-white/15 p-4">
          <div className="text-xs font-bold text-white/75 mb-2">
            Campaign Size
          </div>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: 'sprint', label: '10 Creators' },
                { id: 'wave', label: '25 Creators' },
                { id: 'takeover', label: '50+ Creators' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setScale(opt.id)}
                className={`py-2.5 px-3 rounded-[12px] text-xs font-bold cursor-pointer border transition-colors ${
                  scale === opt.id
                    ? 'bg-[#C6FF3D] text-[#0C0C0C] border-[#C6FF3D]'
                    : 'bg-transparent text-white/80 border-white/20'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {schedule.map((item) => (
          <div
            key={item.slug}
            className="rounded-[20px] bg-white/6 border border-white/12 p-5 flex flex-col justify-between gap-4"
          >
            <div className="flex items-center justify-between">
              <span
                className={`w-10 h-10 rounded-full flex items-center justify-center font-display font-extrabold text-sm ${
                  STEP_BADGE_CLASS[item.number] ?? 'bg-[#C6FF3D] text-[#0C0C0C]'
                }`}
              >
                {item.number}
              </span>
              <span className="text-xs font-bold text-white/60">
                {item.days} day{item.days === 1 ? '' : 's'}
              </span>
            </div>
            <div>
              <div className="font-display font-bold text-xl">{item.title}</div>
              <div className="text-sm font-semibold text-[#C6FF3D] mt-1">
                {item.window}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/15">
        <p className="m-0 text-sm text-white/70">
          Need a faster festive or launch turnaround? Our Delhi producers run
          72-hour express sprints too.
        </p>
        <Link
          href={`/contact?timeline=${encodeURIComponent(
            `Kickoff ${kickoffDate} (${totalDays}-day sprint)`
          )}`}
          className="inline-flex items-center gap-2 bg-[#C6FF3D] text-[#0C0C0C] font-bold text-sm py-3.5 px-6 rounded-full whitespace-nowrap"
        >
          Lock this timeline
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}
