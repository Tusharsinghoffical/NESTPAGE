'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Sparkles, X } from 'lucide-react';
import { CREATORS } from '@/lib/data';
import type { CampaignEnquiry, JobApplication } from '@/lib/types';

interface ShortlistContextValue {
  shortlist: string[];
  toggleCreator: (slug: string) => void;
  isShortlisted: (slug: string) => boolean;
  clearShortlist: () => void;
  savedEnquiries: CampaignEnquiry[];
  addSavedEnquiry: (enquiry: CampaignEnquiry) => void;
  savedApplications: JobApplication[];
  addSavedApplication: (app: JobApplication) => void;
}

const ShortlistContext = createContext<ShortlistContextValue | null>(null);

const SHORTLIST_KEY = 'nest_creator_shortlist_v1';
const ENQUIRIES_KEY = 'nest_saved_enquiries_v1';
const APPLICATIONS_KEY = 'nest_saved_applications_v1';

function formatTotalReach(slugs: string[]): string {
  const total = slugs.reduce((acc, slug) => {
    const c = CREATORS.find((item) => item.slug === slug);
    if (!c) return acc;
    return acc + c.igFollowersNum + (c.ytSubscribersNum ?? 0);
  }, 0);

  if (total >= 1_000_000) {
    return `${(total / 1_000_000).toFixed(2)}M`;
  }
  if (total >= 1_000) {
    return `${Math.round(total / 1_000)}K`;
  }
  return String(total);
}

export function ShortlistProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [shortlist, setShortlist] = useState<string[]>([]);
  const [savedEnquiries, setSavedEnquiries] = useState<CampaignEnquiry[]>([]);
  const [savedApplications, setSavedApplications] = useState<JobApplication[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const rawShortlist = window.localStorage.getItem(SHORTLIST_KEY);
      if (rawShortlist) {
        const parsed = JSON.parse(rawShortlist);
        if (Array.isArray(parsed)) {
          setShortlist(parsed.filter((item): item is string => typeof item === 'string'));
        }
      }
      const rawEnquiries = window.localStorage.getItem(ENQUIRIES_KEY);
      if (rawEnquiries) {
        const parsed = JSON.parse(rawEnquiries);
        if (Array.isArray(parsed)) setSavedEnquiries(parsed);
      }
      const rawApps = window.localStorage.getItem(APPLICATIONS_KEY);
      if (rawApps) {
        const parsed = JSON.parse(rawApps);
        if (Array.isArray(parsed)) setSavedApplications(parsed);
      }
    } catch {
      // Ignore storage access errors in restricted frames
    }
    setHydrated(true);
  }, []);

  const persistShortlist = (next: string[]) => {
    setShortlist(next);
    try {
      window.localStorage.setItem(SHORTLIST_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write errors
    }
  };

  const toggleCreator = (slug: string) => {
    const exists = shortlist.includes(slug);
    const next = exists
      ? shortlist.filter((s) => s !== slug)
      : [...shortlist, slug];
    persistShortlist(next);
  };

  const isShortlisted = (slug: string) => shortlist.includes(slug);

  const clearShortlist = () => persistShortlist([]);

  const addSavedEnquiry = (enquiry: CampaignEnquiry) => {
    const next = [enquiry, ...savedEnquiries].slice(0, 15);
    setSavedEnquiries(next);
    try {
      window.localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const addSavedApplication = (app: JobApplication) => {
    const next = [app, ...savedApplications].slice(0, 15);
    setSavedApplications(next);
    try {
      window.localStorage.setItem(APPLICATIONS_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const showFloatingDock =
    hydrated &&
    shortlist.length > 0 &&
    pathname !== '/' &&
    pathname !== '/contact';

  return (
    <ShortlistContext.Provider
      value={{
        shortlist,
        toggleCreator,
        isShortlisted,
        clearShortlist,
        savedEnquiries,
        addSavedEnquiry,
        savedApplications,
        addSavedApplication,
      }}
    >
      {children}
      {showFloatingDock && (
        <div className="fixed bottom-5 left-1/2 z-50 -translate-x-1/2 px-4 w-full max-w-[560px]">
          <div className="flex items-center justify-between gap-3 rounded-full bg-[#0C0C0C] text-white border-2 border-[#C6FF3D] px-4 py-2.5 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C6FF3D] text-[#0C0C0C]">
                <Sparkles className="h-4 w-4" />
              </span>
              <div className="truncate text-sm">
                <span className="font-bold">
                  {shortlist.length} creator{shortlist.length === 1 ? '' : 's'}
                </span>
                <span className="text-white/65">
                  {' '}· {formatTotalReach(shortlist)} reach
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1 rounded-full bg-[#C6FF3D] px-4 py-2 text-xs font-bold text-[#0C0C0C] whitespace-nowrap"
              >
                Book shortlist
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <button
                type="button"
                onClick={clearShortlist}
                aria-label="Clear shortlist"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 text-white/80 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </ShortlistContext.Provider>
  );
}

export function useShortlist(): ShortlistContextValue {
  const ctx = useContext(ShortlistContext);
  if (!ctx) {
    throw new Error('useShortlist must be used inside ShortlistProvider');
  }
  return ctx;
}
