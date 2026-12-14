'use client';

import React, { useEffect, useRef } from 'react';

interface AutoPlayVideoProps {
  src: string;
  poster: string;
  ariaLabel?: string;
  ariaHidden?: boolean;
  preload?: 'auto' | 'metadata' | 'none';
  className?: string;
}

export default function AutoPlayVideo({
  src,
  poster,
  ariaLabel,
  ariaHidden,
  preload = 'auto',
  className = 'absolute inset-0 w-full h-full object-cover block',
}: AutoPlayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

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

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      muted
      loop
      playsInline
      preload={preload}
      aria-label={ariaLabel}
      aria-hidden={ariaHidden}
      className={className}
    />
  );
}
