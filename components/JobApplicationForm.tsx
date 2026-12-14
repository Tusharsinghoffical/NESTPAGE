'use client';

import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useShortlist } from './ShortlistContext';
import type { CareerRole } from '@/lib/types';

interface JobApplicationFormProps {
  role: CareerRole;
}

export default function JobApplicationForm({ role }: JobApplicationFormProps) {
  const { savedApplications, addSavedApplication } = useShortlist();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [experience, setExperience] = useState(role.experience);
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [note, setNote] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState('');

  const roleApps = savedApplications.filter((a) => a.roleSlug === role.slug);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/applications', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          roleSlug: role.slug,
          fullName,
          email,
          phone,
          experience,
          portfolioUrl,
          note,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Could not submit application.');
      } else {
        setSubmittedRef(data.application.id);
        addSavedApplication(data.application);
        setFullName('');
        setEmail('');
        setPhone('');
        setPortfolioUrl('');
        setNote('');
      }
    } catch {
      setError('Network error while submitting. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="rounded-[28px] bg-[#0C0C0C] text-white p-[clamp(24px,4vw,38px)] border border-white/10 space-y-6">
      <div>
        <p className="m-0 text-xs font-bold tracking-[0.1em] text-[#C6FF3D]">
          ( APPLY DIRECTLY )
        </p>
        <h2 className="mt-2 mb-0 font-display font-bold text-[clamp(26px,3vw,34px)] tracking-[-0.03em]">
          Apply for {role.title}
        </h2>
      </div>

      {submittedRef && (
        <div className="rounded-[20px] bg-[#C6FF3D] text-[#0C0C0C] p-5 space-y-2">
          <div className="flex items-center gap-2 font-display font-bold text-xl">
            <CheckCircle2 className="w-5 h-5" />
            Application received!
          </div>
          <p className="m-0 text-sm font-medium">
            Our hiring team in CR Park reviews every application personally.
          </p>
          <div className="inline-block bg-[#0C0C0C] text-[#C6FF3D] text-xs font-bold px-3 py-1 rounded-full">
            Reference: {submittedRef}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-white/75 mb-1.5">
              Full Name *
            </label>
            <input
              required
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Riya Kapoor"
              className="w-full rounded-[14px] bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/45 outline-none focus:border-[#C6FF3D]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-white/75 mb-1.5">
              Email Address *
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="riya@email.com"
              className="w-full rounded-[14px] bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/45 outline-none focus:border-[#C6FF3D]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-bold text-white/75 mb-1.5">
              Phone / WhatsApp
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98XXX XXXXX"
              className="w-full rounded-[14px] bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/45 outline-none focus:border-[#C6FF3D]"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-white/75 mb-1.5">
              Years of Experience
            </label>
            <input
              type="text"
              value={experience}
              onChange={(e) => setExperience(e.target.value)}
              placeholder="e.g. 2 years"
              className="w-full rounded-[14px] bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/45 outline-none focus:border-[#C6FF3D]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-white/75 mb-1.5">
            CV / LinkedIn / Portfolio Link
          </label>
          <input
            type="url"
            value={portfolioUrl}
            onChange={(e) => setPortfolioUrl(e.target.value)}
            placeholder="https://drive.google.com/... or https://linkedin.com/in/..."
            className="w-full rounded-[14px] bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/45 outline-none focus:border-[#C6FF3D]"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-white/75 mb-1.5">
            Why NEST? Tell us a campaign or creator you love
          </label>
          <textarea
            rows={4}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Keep it real and concise..."
            className="w-full rounded-[14px] bg-white/10 border border-white/20 px-4 py-3 text-sm text-white placeholder:text-white/45 outline-none focus:border-[#C6FF3D]"
          />
        </div>

        {error && <p className="m-0 text-sm text-[#FF5C8A] font-semibold">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-[#C6FF3D] text-[#0C0C0C] font-bold text-[15px] py-4 px-6 rounded-full cursor-pointer border-0 disabled:opacity-60"
        >
          {submitting ? 'Sending application...' : 'Submit application ↗'}
        </button>
      </form>

      {roleApps.length > 0 && (
        <div className="pt-4 border-t border-white/15 space-y-2">
          <div className="text-xs font-bold text-white/60 uppercase">
            Your submitted applications for this role
          </div>
          {roleApps.map((app) => (
            <div
              key={app.id}
              className="flex items-center justify-between gap-2 text-xs bg-white/8 rounded-[12px] px-3.5 py-2.5"
            >
              <span className="font-semibold">{app.fullName}</span>
              <span className="text-[#C6FF3D] font-bold">{app.id}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
