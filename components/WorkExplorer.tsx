'use client';

import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import CaseStudyCard from './CaseStudyCard';
import type { CaseStudy } from '@/lib/types';

interface WorkExplorerProps {
  studies: CaseStudy[];
}

export default function WorkExplorer({ studies }: WorkExplorerProps) {
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [query, setQuery] = useState('');

  const tags = useMemo(() => {
    const unique = Array.from(new Set(studies.map((s) => s.tag)));
    return ['All', ...unique];
  }, [studies]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return studies.filter((study) => {
      const matchesTag = selectedTag === 'All' || study.tag === selectedTag;
      const matchesQuery =
        !q ||
        study.brand.toLowerCase().includes(q) ||
        study.title.toLowerCase().includes(q) ||
        study.tag.toLowerCase().includes(q) ||
        study.objective.toLowerCase().includes(q);
      return matchesTag && matchesQuery;
    });
  }, [studies, selectedTag, query]);

  const totalViews = useMemo(
    () => filtered.reduce((acc, s) => acc + s.viewsNum, 0),
    [filtered]
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white rounded-[24px] p-4 border-2 border-[#0C0C0C]">
        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => {
            const active = selectedTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setSelectedTag(tag)}
                className={`px-4 py-2 rounded-full text-sm font-bold cursor-pointer transition-colors border ${
                  active
                    ? 'bg-[#0C0C0C] text-[#C6FF3D] border-[#0C0C0C]'
                    : 'bg-[#F4F4EF] text-[#0C0C0C] border-transparent hover:border-[#0C0C0C]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-[280px]">
          <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-[#5F5F5F]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search brand or format..."
            aria-label="Search case studies"
            className="w-full rounded-full bg-[#F4F4EF] py-2.5 pl-10 pr-4 text-sm font-medium text-[#0C0C0C] placeholder:text-[#5F5F5F] outline-none border border-transparent focus:border-[#0C0C0C]"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-[#5F5F5F]">
        <span>
          Showing <strong className="text-[#0C0C0C]">{filtered.length}</strong>{' '}
          campaign{filtered.length === 1 ? '' : 's'}
        </span>
        <span>
          Combined views:{' '}
          <strong className="text-[#0C0C0C] font-display text-base">
            {totalViews}M+
          </strong>
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-[24px] bg-white border-2 border-[#0C0C0C] p-12 text-center">
          <p className="font-display font-bold text-2xl mb-2">
            No matching campaigns found
          </p>
          <p className="text-[#5F5F5F] mb-5">
            Try clearing your filter or searching another brand.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTag('All');
              setQuery('');
            }}
            className="bg-[#0C0C0C] text-white font-bold px-6 py-3 rounded-full cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((study) => (
            <CaseStudyCard key={study.slug} study={study} />
          ))}
        </div>
      )}
    </div>
  );
}
