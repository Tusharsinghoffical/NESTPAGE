'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { CreatorProfile } from '@/lib/types';

interface CreatorCarouselProps {
  creators: CreatorProfile[];
}

export default function CreatorCarousel({ creators }: CreatorCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByStep = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.getBoundingClientRect().width + 20 : 300;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    track.scrollBy({
      left: direction * step,
      behavior: prefersReduced ? 'auto' : 'smooth',
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollByStep(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollByStep(-1);
    }
  };

  return (
    <>
      <div
        ref={trackRef}
        id="creatorTrack"
        tabIndex={0}
        aria-label="Nest creators"
        onKeyDown={handleKeyDown}
        className="flex gap-[20px] overflow-x-auto snap-x snap-mandatory pt-[4px] px-[4px] pb-[16px] -m-[4px] outline-offset-[4px]"
      >
        {creators.map((creator) => (
          <div
            key={creator.slug}
            className="flex-none w-[clamp(240px,23vw,296px)] snap-start"
          >
            <Link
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
              <div className="p-[20px]">
                <div className="font-display font-bold text-[20px] text-[#0C0C0C]">
                  {creator.name}
                </div>
                <div className="text-[14px] text-[#5F5F5F] mt-[4px] mb-[16px] [overflow-wrap:anywhere]">
                  {creator.handle} · {creator.city}
                </div>
                <div className="flex gap-[8px] text-[13px] font-bold text-[#0C0C0C]">
                  <span className="bg-[#F4F4EF] py-[8px] px-[12px] rounded-full">
                    IG {creator.igFollowers}
                  </span>
                  {creator.ytSubscribers && (
                    <span className="bg-[#F4F4EF] py-[8px] px-[12px] rounded-full">
                      YT {creator.ytSubscribers}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-[12px] mt-[24px]">
        <button
          type="button"
          onClick={() => scrollByStep(-1)}
          aria-label="Previous creators"
          className="w-[52px] h-[52px] rounded-full border-2 border-[#0C0C0C] bg-white text-[#0C0C0C] text-[20px] cursor-pointer flex items-center justify-center"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => scrollByStep(1)}
          aria-label="Next creators"
          className="w-[52px] h-[52px] rounded-full border-2 border-[#0C0C0C] bg-[#0C0C0C] text-white text-[20px] cursor-pointer flex items-center justify-center"
        >
          →
        </button>
        <span className="text-[14px] text-[#5F5F5F] ml-[8px]">
          {creators.length} creators · swipe to see all
        </span>
      </div>
    </>
  );
}
