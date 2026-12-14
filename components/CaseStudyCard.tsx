'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Volume2, VolumeX } from 'lucide-react';
import type { CaseStudy } from '@/lib/types';

interface CaseStudyCardProps {
  study: CaseStudy;
}

const CARD_SURFACE_MAP: Record<string, { card: string; btn: string }> = {
  '#0C0C0C': {
    card: 'bg-[#0C0C0C] text-white',
    btn: 'bg-white/92 text-[#0C0C0C]',
  },
  'var(--accent)': {
    card: 'bg-[#C6FF3D] text-[#0C0C0C]',
    btn: 'bg-[#0C0C0C]/85 text-white',
  },
  '#FF5C8A': {
    card: 'bg-[#FF5C8A] text-[#0C0C0C]',
    btn: 'bg-[#0C0C0C]/85 text-white',
  },
  '#A48BFF': {
    card: 'bg-[#A48BFF] text-[#0C0C0C]',
    btn: 'bg-[#0C0C0C]/85 text-white',
  },
  '#FFB547': {
    card: 'bg-[#FFB547] text-[#0C0C0C]',
    btn: 'bg-[#0C0C0C]/85 text-white',
  },
};

export default function CaseStudyCard({ study }: CaseStudyCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      video.play().catch(() => {});
    }
  }, []);

  const handleSoundToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    if (!nextMuted) {
      video.play().catch(() => {});
    }
    setSoundOn(!nextMuted);
  };

  const surface = CARD_SURFACE_MAP[study.bgColor] ?? CARD_SURFACE_MAP['#0C0C0C'];

  return (
    <Link href={`/work/${study.slug}`} className="no-hover-fade group block">
      <div
        className={`relative aspect-[4/3] rounded-[24px] p-[28px] flex flex-col justify-between overflow-hidden ${surface.card}`}
      >
        <span className="self-start text-[12px] font-bold py-[6px] px-[12px] rounded-full border-[1.5px] border-current">
          {study.tag}
        </span>
        <div className="font-display font-extrabold text-[clamp(26px,2.4vw,36px)] tracking-[-0.04em] leading-[0.95] max-w-[48%]">
          {study.cardHeadingLines[0]}
          <br />
          {study.cardHeadingLines[1]}
        </div>
        <div className="absolute top-[12px] right-[12px] bottom-[12px] aspect-[9/16] rounded-[16px] overflow-hidden bg-[#1A1A1A]">
          <video
            ref={videoRef}
            src={study.videoSrc}
            poster={study.posterSrc}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={study.videoAriaLabel}
            className="w-full h-full object-cover block"
          />
          <button
            type="button"
            onClick={handleSoundToggle}
            aria-pressed={soundOn}
            aria-label={soundOn ? 'Turn sound off' : 'Turn sound on'}
            className={`absolute right-[8px] bottom-[8px] w-[44px] h-[44px] rounded-full border-0 cursor-pointer flex items-center justify-center ${surface.btn}`}
          >
            {soundOn ? (
              <Volume2 className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <VolumeX className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      <div className="font-display font-bold text-[22px] mt-[20px] mb-[6px] text-[#0C0C0C] group-hover:opacity-75 transition-opacity">
        {study.title}
      </div>
      <div className="text-[14px] text-[#5F5F5F]">{study.summaryLine}</div>
    </Link>
  );
}
