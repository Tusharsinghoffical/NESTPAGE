import { NextResponse } from 'next/server';
import {
  AGENCY_CONTACT,
  AGENCY_STATS,
  CAREER_ROLES,
  CASE_STUDIES,
  CREATORS,
  SERVICES,
} from '@/lib/data';
import { absoluteUrl, BRAND_ENTITY } from '@/lib/seo';

export async function GET() {
  const lines = [
    `# ${BRAND_ENTITY.name} — ${BRAND_ENTITY.tagline}`,
    '',
    `> ${BRAND_ENTITY.description}`,
    '',
    `- Headquarters: ${AGENCY_CONTACT.location}, India`,
    `- Contact Email: ${AGENCY_CONTACT.email}`,
    `- Instagram: ${AGENCY_CONTACT.instagramUrl} (${AGENCY_CONTACT.instagramHandle})`,
    `- LinkedIn: ${AGENCY_CONTACT.linkedinUrl}`,
    `- Track Record: ${AGENCY_STATS.map((s) => `${s.value} ${s.label}`).join(' | ')}`,
    `- Full Reference Document: ${absoluteUrl('/llms-full.txt')}`,
    `- XML Sitemap: ${absoluteUrl('/sitemap.xml')}`,
    '',
    '## Core Pages',
    `- [Home](${absoluteUrl('/')}): Agency overview, marquee client roster, core services, stats, and exclusive creators.`,
    `- [Services](${absoluteUrl('/services')}): Influencer Marketing, UGC & Reels, Creator Management, and Social Media Management packages and pricing.`,
    `- [Work & Case Studies](${absoluteUrl('/work')}): Verified creator campaign case studies with 447M+ combined views (Flipkart, Myntra, IKEA).`,
    `- [Exclusive Creators Roster](${absoluteUrl('/creators')}): Searchable directory of ${CREATORS.length} exclusive NEST Gen Z creators plus a 5,000+ creator network.`,
    `- [How We Work](${absoluteUrl('/process')}): 4-stage campaign workflow (Brief, Scout, Create, Report) with interactive timeline simulator.`,
    `- [Careers](${absoluteUrl('/careers')}): Open agency roles in CR Park, New Delhi.`,
    `- [Contact & Campaign Brief](${absoluteUrl('/contact')}): Interactive campaign brief builder with <24-hour response time.`,
    `- [Privacy Policy](${absoluteUrl('/privacy')}): Transparent data handling terms.`,
    '',
    '## Services',
    ...SERVICES.map(
      (s) =>
        `- [${s.title}](${absoluteUrl(`/services/${s.slug}`)}): ${s.shortDescription} (${s.turnaround}; starting ${s.tiers[0]?.priceRange ?? 'custom'})`
    ),
    '',
    '## Featured Case Studies',
    ...CASE_STUDIES.map(
      (c) =>
        `- [${c.brand} — ${c.title}](${absoluteUrl(`/work/${c.slug}`)}): ${c.summaryLine}. ${c.resultsSummary}`
    ),
    '',
    '## Exclusive Creators',
    ...CREATORS.map(
      (c) =>
        `- [${c.name} (${c.handle})](${absoluteUrl(`/creators/${c.slug}`)}): ${c.city} · IG ${c.igFollowers}${c.ytSubscribers ? ` · YT ${c.ytSubscribers}` : ''} · ER ${c.engagementRate} · ${c.niches.join(', ')}`
    ),
    '',
    '## Open Roles (CR Park, New Delhi)',
    ...CAREER_ROLES.map(
      (r) =>
        `- [${r.title}](${absoluteUrl(`/careers/${r.slug}`)}): ${r.location} · ${r.department} · ${r.experience}`
    ),
  ];

  return new NextResponse(lines.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
