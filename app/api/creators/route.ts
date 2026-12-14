import { NextRequest, NextResponse } from 'next/server';
import { CREATORS, getUniqueCreatorCities, getUniqueCreatorNiches } from '@/lib/data';
import { cleanText } from '@/lib/validation';

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const city = cleanText(searchParams.get('city'), 60).toLowerCase();
  const niche = cleanText(searchParams.get('niche'), 60).toLowerCase();
  const q = cleanText(searchParams.get('q'), 80).toLowerCase();
  const sort = cleanText(searchParams.get('sort'), 30);

  let results = [...CREATORS];

  if (city && city !== 'all') {
    results = results.filter((c) => c.city.toLowerCase() === city);
  }

  if (niche && niche !== 'all') {
    results = results.filter((c) =>
      c.niches.some((n) => n.toLowerCase() === niche)
    );
  }

  if (q) {
    results = results.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.handle.toLowerCase().includes(q) ||
        c.city.toLowerCase().includes(q) ||
        c.niches.some((n) => n.toLowerCase().includes(q))
    );
  }

  if (sort === 'reach-desc') {
    results.sort(
      (a, b) =>
        b.igFollowersNum +
        (b.ytSubscribersNum ?? 0) -
        (a.igFollowersNum + (a.ytSubscribersNum ?? 0))
    );
  } else if (sort === 'reach-asc') {
    results.sort(
      (a, b) =>
        a.igFollowersNum +
        (a.ytSubscribersNum ?? 0) -
        (b.igFollowersNum + (b.ytSubscribersNum ?? 0))
    );
  } else if (sort === 'engagement-desc') {
    results.sort(
      (a, b) =>
        parseFloat(b.engagementRate) - parseFloat(a.engagementRate)
    );
  }

  return NextResponse.json({
    creators: results,
    total: results.length,
    cities: getUniqueCreatorCities(),
    niches: getUniqueCreatorNiches(),
  });
}
