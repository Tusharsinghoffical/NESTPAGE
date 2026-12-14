'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Volume2, VolumeX } from 'lucide-react';
import AutoPlayVideo from './AutoPlayVideo';

export default function HeroStage() {
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      video.play().catch(() => {});
    }
  }, []);

  const toggleSound = () => {
    const video = heroVideoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    if (!nextMuted) {
      video.play().catch(() => {});
    }
    setSoundOn(!nextMuted);
  };

  return (
    <div className="stage flex-[1_1_440px] relative h-[560px] max-w-[520px] min-w-0 mx-auto">
      <div className="absolute left-[20px] top-[50px] -rotate-8 w-[230px] h-[460px] rounded-[36px] border-[8px] border-[#222] bg-[#111] overflow-hidden">
        <AutoPlayVideo
          src="/reel2.mp4"
          poster="/reel2.jpg"
          ariaHidden
          preload="auto"
        />
      </div>

      <div className="absolute right-[10px] top-0 rotate-[5deg]">
        <div className="float relative w-[250px] h-[500px] rounded-[38px] border-[8px] border-[#222] bg-[#111] overflow-hidden">
          <video
            ref={heroVideoRef}
            src="/reel.mp4"
            poster="/reel.jpg"
            muted
            loop
            playsInline
            preload="auto"
            aria-label="NEST Christmas reel"
            className="absolute inset-0 w-full h-full object-cover block"
          />
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundOn}
            className="absolute left-[12px] bottom-[12px] min-h-[44px] px-[16px] border-0 rounded-full bg-[#0C0C0C]/72 text-white font-semibold text-[13px] cursor-pointer flex items-center gap-[8px]"
          >
            {soundOn ? (
              <Volume2 className="w-4 h-4 shrink-0" aria-hidden="true" />
            ) : (
              <VolumeX className="w-4 h-4 shrink-0" aria-hidden="true" />
            )}
            <span>{soundOn ? 'Sound on' : 'Sound off'}</span>
          </button>
        </div>
      </div>

      <Link
        href="/work/nest-festive-reel-drop"
        className="no-hover-fade block absolute left-0 bottom-[30px] bg-white text-[#0C0C0C] rounded-[18px] py-[16px] px-[20px] shadow-[0_20px_50px_rgba(0,0,0,0.35)] -rotate-3 transition-transform hover:scale-[1.03]"
      >
        <div className="text-[12px] text-[#5F5F5F]">Campaign views</div>
        <div className="font-display font-extrabold text-[32px] leading-tight">
          5M
        </div>
        <div className="text-[12px] font-semibold text-[#1E7A1E]">
          ↑ 100% vs. target
        </div>
      </Link>

      <svg
        className="spin absolute right-[-10px] bottom-[10px]"
        width="140"
        height="140"
        viewBox="0 0 140 140"
        role="img"
        aria-label="Creator-led agency"
      >
        <defs>
          <path
            id="circ"
            d="M70,70 m-54,0 a54,54 0 1,1 108,0 a54,54 0 1,1 -108,0"
          />
        </defs>
        <circle cx="70" cy="70" r="70" fill="#FFFFFF" />
        <text
          className="font-display"
          fontWeight="800"
          fontSize="13.5"
          letterSpacing="3"
          fill="#0C0C0C"
        >
          <textPath href="#circ" textLength="336" lengthAdjust="spacing">
            {'CREATOR LED · AGENCY · NEST · '}
          </textPath>
        </text>
        <circle cx="70" cy="70" r="16" fill="var(--accent)" />
      </svg>
    </div>
  );
}
