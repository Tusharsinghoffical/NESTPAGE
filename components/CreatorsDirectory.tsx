'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowUpRight,
  Check,
  Plus,
  Search,
  Sparkles,
  UserPlus,
  X,
} from 'lucide-react';
import { useShortlist } from './ShortlistContext';
import type { CreatorProfile } from '@/lib/types';

interface CreatorsDirectoryProps {
  creators: CreatorProfile[];
  cities: string[];
  niches: string[];
}

export default function CreatorsDirectory({
  creators,
  cities,
  niches,
}: CreatorsDirectoryProps) {
  const { shortlist, toggleCreator, isShortlisted } = useShortlist();
  const [city, setCity] = useState('All');
  const [niche, setNiche] = useState('All');
  const [sort, setSort] = useState<'default' | 'reach-desc' | 'engagement-desc'>(
    'default'
  );
  const [query, setQuery] = useState('');

  // Creator Onboarding Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submitSuccess, setSubmitSuccess] = useState<{
    id: string;
    message: string;
  } | null>(null);
  const [formState, setFormState] = useState({
    fullName: '',
    handle: '',
    platform: 'Instagram',
    followers: '',
    city: '',
    niche: 'Fashion',
    email: '',
    profileUrl: '',
  });

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = creators.filter((c) => {
      const matchCity = city === 'All' || c.city === city;
      const matchNiche = niche === 'All' || c.niches.includes(niche);
      const matchQuery =
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.handle.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.niches.some((n) => n.toLowerCase().includes(q));
      return matchCity && matchNiche && matchQuery;
    });

    if (sort === 'reach-desc') {
      return [...list].sort(
        (a, b) =>
          b.igFollowersNum +
          (b.ytSubscribersNum ?? 0) -
          (a.igFollowersNum + (a.ytSubscribersNum ?? 0))
      );
    }
    if (sort === 'engagement-desc') {
      return [...list].sort(
        (a, b) => parseFloat(b.engagementRate) - parseFloat(a.engagementRate)
      );
    }
    return list;
  }, [creators, city, niche, sort, query]);

  const handleCreatorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch('/api/creators/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error || 'Could not submit application.');
      } else {
        setSubmitSuccess({
          id: data.application.id,
          message: data.message,
        });
        setFormState({
          fullName: '',
          handle: '',
          platform: 'Instagram',
          followers: '',
          city: '',
          niche: 'Fashion',
          email: '',
          profileUrl: '',
        });
      }
    } catch {
      setSubmitError('Network error while submitting. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Filter Toolbar */}
      <div className="bg-white rounded-[26px] border-2 border-[#0C0C0C] p-5 space-y-4">
        <div className="flex flex-col lg:flex-row gap-3 items-stretch lg:items-center justify-between">
          <div className="relative flex-1 max-w-[420px]">
            <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#5F5F5F]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, @handle, city, or niche..."
              aria-label="Search creators"
              className="w-full rounded-full bg-[#F4F4EF] py-3 pl-11 pr-4 text-sm font-medium text-[#0C0C0C] placeholder:text-[#5F5F5F] outline-none border border-transparent focus:border-[#0C0C0C]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <select
              value={city}
              onChange={(e) => setCity(e.target.value)}
              aria-label="Filter by city"
              className="rounded-full bg-[#F4F4EF] px-4 py-3 text-sm font-bold text-[#0C0C0C] border border-transparent focus:border-[#0C0C0C] outline-none cursor-pointer [color-scheme:light]"
            >
              <option value="All">All cities</option>
              {cities.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>

            <select
              value={sort}
              onChange={(e) =>
                setSort(
                  e.target.value as 'default' | 'reach-desc' | 'engagement-desc'
                )
              }
              aria-label="Sort creators"
              className="rounded-full bg-[#F4F4EF] px-4 py-3 text-sm font-bold text-[#0C0C0C] border border-transparent focus:border-[#0C0C0C] outline-none cursor-pointer [color-scheme:light]"
            >
              <option value="default">Featured order</option>
              <option value="reach-desc">Highest reach</option>
              <option value="engagement-desc">Highest engagement</option>
            </select>

            <button
              type="button"
              onClick={() => {
                setSubmitSuccess(null);
                setSubmitError('');
                setModalOpen(true);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#0C0C0C] text-[#C6FF3D] font-bold text-sm px-5 py-3 cursor-pointer border-0"
            >
              <UserPlus className="w-4 h-4" />
              Join as a Creator
            </button>
          </div>
        </div>

        {/* Niche Chips */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-black/10">
          {['All', ...niches].map((n) => {
            const active = niche === n;
            return (
              <button
                key={n}
                type="button"
                onClick={() => setNiche(n)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold cursor-pointer border transition-colors ${
                  active
                    ? 'bg-[#C6FF3D] text-[#0C0C0C] border-[#0C0C0C]'
                    : 'bg-[#F4F4EF] text-[#0C0C0C] border-transparent hover:border-[#0C0C0C]'
                }`}
              >
                {n}
              </button>
            );
          })}
        </div>
      </div>

      {/* Status + Shortlist Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <p className="m-0 text-sm text-[#5F5F5F]">
          Showing <strong className="text-[#0C0C0C]">{filtered.length}</strong>{' '}
          of {creators.length} exclusive NEST creators
        </p>

        {shortlist.length > 0 && (
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#C6FF3D] text-[#0C0C0C] border-2 border-[#0C0C0C] font-bold text-sm px-5 py-2.5 rounded-full"
          >
            <Sparkles className="w-4 h-4" />
            Book {shortlist.length} shortlisted creator
            {shortlist.length === 1 ? '' : 's'}
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        )}
      </div>

      {/* Creators Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-[24px] bg-white border-2 border-[#0C0C0C] p-12 text-center">
          <p className="font-display font-bold text-2xl mb-2">
            No creators match these filters
          </p>
          <p className="text-[#5F5F5F] mb-5">
            Reset filters or ask our team to scout from our 5,000+ creator
            network.
          </p>
          <button
            type="button"
            onClick={() => {
              setCity('All');
              setNiche('All');
              setQuery('');
              setSort('default');
            }}
            className="bg-[#0C0C0C] text-white font-bold px-6 py-3 rounded-full cursor-pointer"
          >
            Show all 13 creators
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((creator) => {
            const added = isShortlisted(creator.slug);
            return (
              <div
                key={creator.slug}
                className="rounded-[24px] overflow-hidden bg-white border-2 border-[#0C0C0C] flex flex-col justify-between"
              >
                <Link href={`/creators/${creator.slug}`} className="block">
                  <div className="aspect-[492/640] overflow-hidden bg-[#222] relative">
                    <Image
                      src={creator.image}
                      alt={`${creator.name} (${creator.handle}), Gen Z ${creator.niches[0]} creator from ${creator.city}`}
                      width={492}
                      height={640}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover block"
                    />
                    <span className="absolute top-3 left-3 bg-[#0C0C0C]/85 text-[#C6FF3D] text-[11px] font-bold px-3 py-1 rounded-full">
                      ER {creator.engagementRate}
                    </span>
                  </div>
                  <div className="p-5 pb-3">
                    <div className="font-display font-bold text-[20px] text-[#0C0C0C]">
                      {creator.name}
                    </div>
                    <div className="text-[14px] text-[#5F5F5F] mt-1 mb-3 [overflow-wrap:anywhere]">
                      {creator.handle} · {creator.city}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {creator.niches.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-full border border-black/15 text-[#3A3A3A]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-2 text-[13px] font-bold">
                      <span className="bg-[#F4F4EF] py-1.5 px-3 rounded-full">
                        IG {creator.igFollowers}
                      </span>
                      {creator.ytSubscribers && (
                        <span className="bg-[#F4F4EF] py-1.5 px-3 rounded-full">
                          YT {creator.ytSubscribers}
                        </span>
                      )}
                    </div>
                  </div>
                </Link>

                <div className="px-5 pb-5 pt-2 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => toggleCreator(creator.slug)}
                    className={`flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full text-xs font-bold cursor-pointer border-2 transition-colors ${
                      added
                        ? 'bg-[#C6FF3D] text-[#0C0C0C] border-[#0C0C0C]'
                        : 'bg-[#0C0C0C] text-white border-[#0C0C0C]'
                    }`}
                  >
                    {added ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Shortlisted
                      </>
                    ) : (
                      <>
                        <Plus className="w-3.5 h-3.5" />
                        Shortlist
                      </>
                    )}
                  </button>
                  <Link
                    href={`/creators/${creator.slug}`}
                    className="py-2.5 px-3.5 rounded-full text-xs font-bold border-2 border-[#0C0C0C] text-[#0C0C0C]"
                  >
                    Profile
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Join as a Creator Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Apply to join NEST Creator Roster"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 overflow-y-auto"
        >
          <div className="w-full max-w-[540px] rounded-[28px] bg-[#F4F4EF] text-[#0C0C0C] border-2 border-[#0C0C0C] p-[clamp(22px,4vw,34px)] shadow-[0_24px_70px_rgba(0,0,0,0.45)] my-auto">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <p className="m-0 text-xs font-bold tracking-[0.1em] text-[#5F5F5F]">
                  ( CREATOR ONBOARDING )
                </p>
                <h3 className="mt-1.5 mb-0 font-display font-bold text-[28px] tracking-[-0.03em] leading-tight">
                  Join the NEST roster
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="w-10 h-10 rounded-full border-2 border-[#0C0C0C] bg-white text-[#0C0C0C] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {submitSuccess ? (
              <div className="bg-[#C6FF3D] rounded-[20px] border-2 border-[#0C0C0C] p-6 space-y-3">
                <div className="font-display font-bold text-2xl">
                  You&apos;re on our radar!
                </div>
                <p className="m-0 text-sm font-medium">{submitSuccess.message}</p>
                <div className="inline-block bg-[#0C0C0C] text-[#C6FF3D] text-xs font-bold px-3.5 py-1.5 rounded-full">
                  Reference: {submitSuccess.id}
                </div>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => setModalOpen(false)}
                    className="bg-[#0C0C0C] text-white font-bold text-sm px-6 py-3 rounded-full cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleCreatorSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold mb-1.5">
                      Full Name *
                    </label>
                    <input
                      required
                      type="text"
                      value={formState.fullName}
                      onChange={(e) =>
                        setFormState({ ...formState, fullName: e.target.value })
                      }
                      placeholder="Aarav Sharma"
                      className="w-full rounded-[14px] bg-white text-[#0C0C0C] placeholder:text-[#5F5F5F] border-2 border-[#0C0C0C] px-3.5 py-2.5 text-sm outline-none [color-scheme:light]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1.5">
                      Instagram / YT Handle *
                    </label>
                    <input
                      required
                      type="text"
                      value={formState.handle}
                      onChange={(e) =>
                        setFormState({ ...formState, handle: e.target.value })
                      }
                      placeholder="@yourhandle"
                      className="w-full rounded-[14px] bg-white text-[#0C0C0C] placeholder:text-[#5F5F5F] border-2 border-[#0C0C0C] px-3.5 py-2.5 text-sm outline-none [color-scheme:light]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-bold mb-1.5">
                      Platform
                    </label>
                    <select
                      value={formState.platform}
                      onChange={(e) =>
                        setFormState({ ...formState, platform: e.target.value })
                      }
                      className="w-full rounded-[14px] bg-white text-[#0C0C0C] border-2 border-[#0C0C0C] px-3 py-2.5 text-sm font-semibold outline-none [color-scheme:light]"
                    >
                      <option value="Instagram">Instagram</option>
                      <option value="YouTube">YouTube</option>
                      <option value="Both">Both</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1.5">
                      Followers
                    </label>
                    <input
                      type="text"
                      value={formState.followers}
                      onChange={(e) =>
                        setFormState({ ...formState, followers: e.target.value })
                      }
                      placeholder="e.g. 120K"
                      className="w-full rounded-[14px] bg-white text-[#0C0C0C] placeholder:text-[#5F5F5F] border-2 border-[#0C0C0C] px-3.5 py-2.5 text-sm outline-none [color-scheme:light]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1.5">City</label>
                    <input
                      type="text"
                      value={formState.city}
                      onChange={(e) =>
                        setFormState({ ...formState, city: e.target.value })
                      }
                      placeholder="Delhi / Mumbai"
                      className="w-full rounded-[14px] bg-white text-[#0C0C0C] placeholder:text-[#5F5F5F] border-2 border-[#0C0C0C] px-3.5 py-2.5 text-sm outline-none [color-scheme:light]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-bold mb-1.5">
                      Work Email *
                    </label>
                    <input
                      required
                      type="email"
                      value={formState.email}
                      onChange={(e) =>
                        setFormState({ ...formState, email: e.target.value })
                      }
                      placeholder="you@domain.com"
                      className="w-full rounded-[14px] bg-white text-[#0C0C0C] placeholder:text-[#5F5F5F] border-2 border-[#0C0C0C] px-3.5 py-2.5 text-sm outline-none [color-scheme:light]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold mb-1.5">
                      Primary Niche
                    </label>
                    <input
                      type="text"
                      value={formState.niche}
                      onChange={(e) =>
                        setFormState({ ...formState, niche: e.target.value })
                      }
                      placeholder="Fashion, Comedy, Beauty..."
                      className="w-full rounded-[14px] bg-white text-[#0C0C0C] placeholder:text-[#5F5F5F] border-2 border-[#0C0C0C] px-3.5 py-2.5 text-sm outline-none [color-scheme:light]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold mb-1.5">
                    Profile URL (optional)
                  </label>
                  <input
                    type="url"
                    value={formState.profileUrl}
                    onChange={(e) =>
                      setFormState({ ...formState, profileUrl: e.target.value })
                    }
                    placeholder="https://www.instagram.com/yourhandle/"
                    className="w-full rounded-[14px] bg-white text-[#0C0C0C] placeholder:text-[#5F5F5F] border-2 border-[#0C0C0C] px-3.5 py-2.5 text-sm outline-none [color-scheme:light]"
                  />
                </div>

                {submitError && (
                  <p className="m-0 text-sm font-bold text-[#B91C1C]">
                    {submitError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#0C0C0C] text-[#C6FF3D] font-bold text-sm py-3.5 px-6 rounded-full cursor-pointer disabled:opacity-60"
                >
                  {submitting
                    ? 'Submitting profile...'
                    : 'Submit to NEST Talent Desk ↗'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
