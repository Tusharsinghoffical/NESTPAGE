'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';

interface CaseVideoPlayerProps {
  src: string;
  poster: string;
  ariaLabel: string;
}

export default function CaseVideoPlayer({
  src,
  poster,
  ariaLabel,
}: CaseVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      video.play().catch(() => setIsPlaying(false));
    } else {
      setIsPlaying(false);
    }
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    if (!nextMuted && video.paused) {
      video.play().then(() => setIsPlaying(true)).catch(() => {});
    }
    setSoundOn(!nextMuted);
  };

  const replay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  return (
    <div className="relative mx-auto w-full max-w-[340px] aspect-[9/16] rounded-[34px] border-[8px] border-[#0C0C0C] bg-[#111] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.28)]">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="auto"
        aria-label={ariaLabel}
        onClick={togglePlay}
        className="w-full h-full object-cover block cursor-pointer"
      />

      <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pause video' : 'Play video'}
            className="h-11 w-11 rounded-full bg-[#0C0C0C]/80 text-white flex items-center justify-center cursor-pointer border-0"
          >
            {isPlaying ? (
              <Pause className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
          </button>
          <button
            type="button"
            onClick={replay}
            aria-label="Replay video"
            className="h-11 w-11 rounded-full bg-[#0C0C0C]/80 text-white flex items-center justify-center cursor-pointer border-0"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={toggleSound}
          aria-pressed={soundOn}
          className="h-11 px-4 rounded-full bg-[#C6FF3D] text-[#0C0C0C] font-bold text-xs flex items-center gap-1.5 cursor-pointer border-0"
        >
          {soundOn ? (
            <Volume2 className="w-4 h-4" />
          ) : (
            <VolumeX className="w-4 h-4" />
          )}
          <span>{soundOn ? 'Sound on' : 'Sound off'}</span>
        </button>
      </div>
    </div>
  );
}
