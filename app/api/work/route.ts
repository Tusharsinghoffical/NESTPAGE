import { NextRequest, NextResponse } from 'next/server';
import { CASE_STUDIES } from '@/lib/data';
import { cleanText } from '@/lib/validation';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const tag = cleanText(searchParams.get('tag'), 60).toLowerCase();
  const q = cleanText(searchParams.get('q'), 80).toLowerCase();

  let items = [...CASE_STUDIES];

  if (tag && tag !== 'all') {
    items = items.filter((item) => item.tag.toLowerCase() === tag);
  }

  if (q) {
    items = items.filter(
      (item) =>
        item.brand.toLowerCase().includes(q) ||
        item.title.toLowerCase().includes(q) ||
        item.tag.toLowerCase().includes(q) ||
        item.objective.toLowerCase().includes(q)
    );
  }

  const tags = Array.from(new Set(CASE_STUDIES.map((c) => c.tag)));

  return NextResponse.json({
    caseStudies: items,
    total: items.length,
    tags,
  });
}
