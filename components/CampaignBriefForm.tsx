'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Plus, Sparkles, X } from 'lucide-react';
import { useShortlist } from './ShortlistContext';
import { CREATORS, SERVICES } from '@/lib/data';

const BUDGET_OPTIONS = [
  'Under ₹3L',
  '₹3L – ₹8L',
  '₹8L – ₹20L',
  '₹20L+',
  'Monthly Retainer',
];

const TIMELINE_OPTIONS = [
  'ASAP (within 7 days)',
  'Within 2 weeks',
  'Next month',
  'Quarterly / Always-on',
];

export default function CampaignBriefForm() {
  const searchParams = useSearchParams();
  const {
    shortlist,
    toggleCreator,
    clearShortlist,
    savedEnquiries,
    addSavedEnquiry,
  } = useShortlist();

  const [brandName, setBrandName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Influencer Marketing',
  ]);
  const [budget, setBudget] = useState('₹3L – ₹8L');
  const [timeline, setTimeline] = useState('Within 2 weeks');
  const [goal, setGoal] = useState('Gen Z brand awareness');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successRef, setSuccessRef] = useState('');

  // Read optional query parameters once on mount
  const serviceParam = searchParams.get('service') ?? '';
  const budgetParam = searchParams.get('budget') ?? '';
  const tierParam = searchParams.get('tier') ?? '';
  const caseParam = searchParams.get('case') ?? '';
  const creatorParam = searchParams.get('creator') ?? '';
  const timelineParam = searchParams.get('timeline') ?? '';

  useEffect(() => {
    if (serviceParam) {
      setSelectedServices([serviceParam]);
    }
    if (budgetParam) {
      setBudget(budgetParam);
    }
    if (timelineParam) {
      setTimeline(timelineParam);
    }
    const prefillBits: string[] = [];
    if (tierParam) prefillBits.push(`Selected scope: ${tierParam}`);
    if (caseParam) prefillBits.push(`Inspired by case study: ${caseParam}`);
    if (creatorParam) {
      const found = CREATORS.find((c) => c.slug === creatorParam);
      if (found) {
        prefillBits.push(`Interested in booking: ${found.name} (${found.handle})`);
      }
    }
    if (prefillBits.length > 0) {
      setNotes((prev) => (prev ? prev : prefillBits.join('\n')));
    }
  }, [serviceParam, budgetParam, tierParam, caseParam, creatorParam, timelineParam]);

  const toggleService = (title: string) => {
    setSelectedServices((prev) =>
      prev.includes(title)
        ? prev.length > 1
          ? prev.filter((item) => item !== title)
          : prev
        : [...prev, title]
    );
  };

  const shortlistedProfiles = CREATORS.filter((c) =>
    shortlist.includes(c.slug)
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const creatorHandles = shortlistedProfiles.map((c) => c.handle);
      if (creatorParam) {
        const direct = CREATORS.find((c) => c.slug === creatorParam);
        if (direct && !creatorHandles.includes(direct.handle)) {
          creatorHandles.push(direct.handle);
        }
      }

      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brandName,
          contactName,
          email,
          phone,
          services: selectedServices,
          budget,
          timeline,
          goal,
          shortlistedCreators: creatorHandles,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Unable to submit brief.');
      } else {
        setSuccessRef(data.enquiry.id);
        addSavedEnquiry(data.enquiry);
        setBrandName('');
        setContactName('');
        setEmail('');
        setPhone('');
        setNotes('');
        clearShortlist();
      }
    } catch {
      setError('Network error while sending brief. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="rounded-[28px] bg-white border-2 border-[#0C0C0C] p-[clamp(24px,4vw,42px)] space-y-6">
        <div>
          <p className="m-0 text-xs font-bold tracking-[0.1em] text-[#5F5F5F]">
            ( CAMPAIGN BRIEF BUILDER )
          </p>
          <h2 className="mt-2 mb-0 font-display font-bold text-[clamp(28px,3.4vw,42px)] tracking-[-0.03em]">
            Tell us what we&apos;re building
          </h2>
        </div>

        {successRef && (
          <div className="rounded-[22px] bg-[#C6FF3D] border-2 border-[#0C0C0C] p-6 space-y-2">
            <div className="flex items-center gap-2 font-display font-bold text-2xl">
              <CheckCircle2 className="w-6 h-6" />
              Brief received by NEST Delhi!
            </div>
            <p className="m-0 text-sm font-medium">
              A campaign lead will reach out with a tailored creator shortlist
              and commercials within 24 hours.
            </p>
            <div className="inline-block bg-[#0C0C0C] text-[#C6FF3D] text-xs font-bold px-3.5 py-1.5 rounded-full">
              Reference ID: {successRef}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Services Multi-select */}
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.08em] text-[#5F5F5F] mb-2.5">
              01 · Services Needed
            </div>
            <div className="flex flex-wrap gap-2.5">
              {SERVICES.map((svc) => {
                const active = selectedServices.includes(svc.title);
                return (
                  <button
                    key={svc.slug}
                    type="button"
                    onClick={() => toggleService(svc.title)}
                    className={`px-4 py-2.5 rounded-full text-sm font-bold cursor-pointer border-2 transition-colors ${
                      active
                        ? 'bg-[#0C0C0C] text-[#C6FF3D] border-[#0C0C0C]'
                        : 'bg-[#F4F4EF] text-[#0C0C0C] border-transparent hover:border-[#0C0C0C]'
                    }`}
                  >
                    {svc.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Shortlisted Creators Pill Box */}
          <div className="rounded-[20px] bg-[#F4F4EF] p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.08em] text-[#0C0C0C]">
                <Sparkles className="w-4 h-4" />
                02 · Attached Creator Shortlist ({shortlistedProfiles.length})
              </div>
              <Link
                href="/creators"
                className="inline-flex items-center gap-1 text-xs font-bold underline"
              >
                <Plus className="w-3.5 h-3.5" />
                Pick from 13 exclusives
              </Link>
            </div>

            {shortlistedProfiles.length === 0 ? (
              <p className="m-0 text-sm text-[#5F5F5F]">
                No specific creators attached yet — leave blank and our team
                will scout fresh matches from our 5,000+ creator network.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {shortlistedProfiles.map((c) => (
                  <span
                    key={c.slug}
                    className="inline-flex items-center gap-2 bg-[#C6FF3D] border border-[#0C0C0C] px-3.5 py-1.5 rounded-full text-xs font-bold"
                  >
                    {c.name} ({c.igFollowers})
                    <button
                      type="button"
                      onClick={() => toggleCreator(c.slug)}
                      aria-label={`Remove ${c.name}`}
                      className="bg-transparent text-[#0C0C0C] border-0 p-0 cursor-pointer flex items-center"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Budget & Timeline */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.08em] text-[#5F5F5F] mb-2">
                03 · Estimated Budget
              </label>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                aria-label="Estimated budget"
                className="w-full rounded-[14px] bg-[#F4F4EF] text-[#0C0C0C] border-2 border-[#0C0C0C] px-4 py-3 text-sm font-bold outline-none [color-scheme:light]"
              >
                {!BUDGET_OPTIONS.includes(budget) && (
                  <option value={budget}>{budget}</option>
                )}
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-[0.08em] text-[#5F5F5F] mb-2">
                04 · Target Launch
              </label>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                aria-label="Target launch timeline"
                className="w-full rounded-[14px] bg-[#F4F4EF] text-[#0C0C0C] border-2 border-[#0C0C0C] px-4 py-3 text-sm font-bold outline-none [color-scheme:light]"
              >
                {!TIMELINE_OPTIONS.includes(timeline) && (
                  <option value={timeline}>{timeline}</option>
                )}
                {TIMELINE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Contact Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold mb-1.5">
                Brand / Company Name *
              </label>
              <input
                required
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                placeholder="e.g. Nykaa, Slice, Your D2C Brand"
                className="w-full rounded-[14px] bg-[#F4F4EF] text-[#0C0C0C] placeholder:text-[#5F5F5F] border-2 border-[#0C0C0C] px-4 py-3 text-sm outline-none [color-scheme:light]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1.5">
                Your Name *
              </label>
              <input
                required
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="Ananya Verma"
                className="w-full rounded-[14px] bg-[#F4F4EF] text-[#0C0C0C] placeholder:text-[#5F5F5F] border-2 border-[#0C0C0C] px-4 py-3 text-sm outline-none [color-scheme:light]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1.5">
                Work Email *
              </label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ananya@brand.com"
                className="w-full rounded-[14px] bg-[#F4F4EF] text-[#0C0C0C] placeholder:text-[#5F5F5F] border-2 border-[#0C0C0C] px-4 py-3 text-sm outline-none [color-scheme:light]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1.5">
                Phone / WhatsApp
              </label>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full rounded-[14px] bg-[#F4F4EF] text-[#0C0C0C] placeholder:text-[#5F5F5F] border-2 border-[#0C0C0C] px-4 py-3 text-sm outline-none [color-scheme:light]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold mb-1.5">
              Primary Goal
            </label>
            <input
              type="text"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              placeholder="Product launch, festive sale push, Meta UGC ads..."
              className="w-full rounded-[14px] bg-[#F4F4EF] text-[#0C0C0C] placeholder:text-[#5F5F5F] border-2 border-[#0C0C0C] px-4 py-3 text-sm outline-none [color-scheme:light]"
            />
          </div>

          <div>
            <label className="block text-xs font-bold mb-1.5">
              Brief Details &amp; Notes
            </label>
            <textarea
              rows={4}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Share product details, target cities, deliverables, or references..."
              className="w-full rounded-[14px] bg-[#F4F4EF] text-[#0C0C0C] placeholder:text-[#5F5F5F] border-2 border-[#0C0C0C] px-4 py-3 text-sm outline-none [color-scheme:light]"
            />
          </div>

          {error && <p className="m-0 text-sm font-bold text-[#B91C1C]">{error}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-[#0C0C0C] text-[#C6FF3D] font-bold text-[16px] py-4 px-8 rounded-full cursor-pointer border-0 disabled:opacity-60"
          >
            {submitting ? 'Submitting brief...' : 'Send campaign brief to NEST ↗'}
          </button>
        </form>
      </div>

      {/* Previously Submitted Briefs (Persisted in localStorage) */}
      {savedEnquiries.length > 0 && (
        <div className="rounded-[26px] bg-[#0C0C0C] text-white p-6 space-y-4">
          <div className="text-xs font-bold tracking-[0.1em] text-[#C6FF3D] uppercase">
            Your recent briefs ({savedEnquiries.length})
          </div>
          <div className="space-y-3">
            {savedEnquiries.map((enq) => (
              <div
                key={enq.id}
                className="rounded-[16px] bg-white/8 border border-white/12 p-4 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <div className="font-display font-bold text-lg">
                    {enq.brandName} · {enq.services.join(', ')}
                  </div>
                  <div className="text-xs text-white/65 mt-0.5">
                    {enq.budget} · {enq.timeline}
                    {enq.shortlistedCreators.length > 0
                      ? ` · ${enq.shortlistedCreators.length} creator(s)`
                      : ''}
                  </div>
                </div>
                <span className="bg-[#C6FF3D] text-[#0C0C0C] text-xs font-bold px-3 py-1 rounded-full">
                  {enq.id}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
