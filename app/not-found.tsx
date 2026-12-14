import React from 'react';
import Link from 'next/link';
import SubpageHero from '@/components/SubpageHero';
import SiteFooter from '@/components/SiteFooter';

export default function NotFound() {
  return (
    <div className="font-body text-[#0C0C0C] bg-[#F4F4EF] min-h-screen flex flex-col">
      <SubpageHero
        eyebrow="404 · Page Not Found"
        title={
          <>
            This link missed the{' '}
            <span className="inline-block bg-[#C6FF3D] text-[#0C0C0C] px-4 rounded-[16px] -rotate-2">
              nest.
            </span>
          </>
        }
        description="The page you're looking for doesn't exist or moved. Jump back to our homepage or explore our creators and campaigns."
        actions={
          <>
            <Link
              href="/"
              className="bg-[#C6FF3D] text-[#0C0C0C] font-bold text-[15px] py-4 px-7 rounded-full"
            >
              Back to Home →
            </Link>
            <Link
              href="/creators"
              className="border border-white/30 text-white font-semibold text-[15px] py-4 px-7 rounded-full"
            >
              Browse Creators
            </Link>
          </>
        }
      />
      <div className="flex-1" />
      <SiteFooter />
    </div>
  );
}
