'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Plus } from 'lucide-react';
import { useShortlist } from './ShortlistContext';
import type { CreatorProfile } from '@/lib/types';

interface CreatorBookingPanelProps {
  creator: CreatorProfile;
}

export default function CreatorBookingPanel({
  creator,
}: CreatorBookingPanelProps) {
  const { isShortlisted, toggleCreator, addSavedEnquiry } = useShortlist();
  const shortlisted = isShortlisted(creator.slug);

  const [brandName, setBrandName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [budget, setBudget] = useState('₹3L – ₹8L');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successId, setSuccessId] = useState('');

  const handleQuickBook = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brandName,
          contactName,
          email,
          budget,
          services: ['Influencer Marketing'],
          shortlistedCreators: [creator.handle],
          goal: `Book ${creator.name} (${creator.handle})`,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not submit booking request.');
      } else {
        setSuccessId(data.enquiry.id);
        addSavedEnquiry(data.enquiry);
        setBrandName('');
        setContactName('');
        setEmail('');
        setNotes('');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => toggleCreator(creator.slug)}
          className={`inline-flex items-center gap-2 font-bold text-sm py-3.5 px-6 rounded-full cursor-pointer border-2 transition-colors ${
            shortlisted
              ? 'bg-[#C6FF3D] text-[#0C0C0C] border-[#0C0C0C]'
              : 'bg-[#0C0C0C] text-white border-[#0C0C0C]'
          }`}
        >
          {shortlisted ? (
            <>
              <Check className="w-4 h-4" />
              Added to campaign shortlist
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              Add to campaign shortlist
            </>
          )}
        </button>

        <Link
          href={`/contact?creator=${encodeURIComponent(creator.slug)}`}
          className="inline-flex items-center gap-1.5 font-bold text-sm py-3.5 px-6 rounded-full border-2 border-[#0C0C0C] bg-white text-[#0C0C0C]"
        >
          Full campaign brief
          <ArrowUpRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="rounded-[24px] bg-[#0C0C0C] text-white p-6 border border-white/10">
        <p className="m-0 text-xs font-bold tracking-[0.1em] text-[#C6FF3D]">
          ( DIRECT BOOKING DESK )
        </p>
        <h3 className="mt-2 mb-4 font-display font-bold text-2xl tracking-[-0.03em]">
          Check rates &amp; dates for {creator.name}
        </h3>

        {successId ? (
          <div className="rounded-[18px] bg-[#C6FF3D] text-[#0C0C0C] p-5 space-y-2">
            <div className="font-display font-bold text-xl">
              Booking request sent!
            </div>
            <p className="m-0 text-sm font-medium">
              Our talent manager for {creator.handle} will share rate cards &amp;
              availability within 24 hours.
            </p>
            <div className="inline-block bg-[#0C0C0C] text-[#C6FF3D] text-xs font-bold px-3 py-1 rounded-full">
              Ref: {successId}
            </div>
          </div>
        ) : (
          <form onSubmit={handleQuickBook} className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="Brand name *"
                className="w-full rounded-[14px] bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-[#C6FF3D]"
              />
              <input
                required
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Your name *"
                className="w-full rounded-[14px] bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-[#C6FF3D]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Work email *"
                className="w-full rounded-[14px] bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-[#C6FF3D]"
              />
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                aria-label="Campaign budget"
                className="w-full rounded-[14px] bg-[#1A1A1A] border border-white/20 px-4 py-3 text-sm text-white outline-none focus:border-[#C6FF3D]"
              >
                <option value="Under ₹3L">Under ₹3L</option>
                <option value="₹3L – ₹8L">₹3L – ₹8L</option>
                <option value="₹8L – ₹20L">₹8L – ₹20L</option>
                <option value="₹20L+">₹20L+</option>
              </select>
            </div>

            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Deliverables (e.g. 2 Reels + 3 Stories) & launch window..."
              className="w-full rounded-[14px] bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/50 outline-none focus:border-[#C6FF3D]"
            />

            {error && <p className="m-0 text-sm text-[#FF5C8A] font-semibold">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#C6FF3D] text-[#0C0C0C] font-bold text-sm py-3.5 px-6 rounded-full cursor-pointer border-0 disabled:opacity-60"
            >
              {submitting
                ? 'Sending booking request...'
                : `Request ${creator.name} rate card ↗`}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
