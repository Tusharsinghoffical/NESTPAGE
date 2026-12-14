import { NextResponse } from 'next/server';
import {
  AGENCY_CONTACT,
  AGENCY_STATS,
  BRAND_LOGOS,
  CAREER_ROLES,
  CASE_STUDIES,
  CREATORS,
  PROCESS_STEPS,
  SERVICES,
} from '@/lib/data';
import {
  CONTACT_FAQS,
  PROCESS_FAQS,
  SERVICE_COMPARISON_ROWS,
  SERVICES_FAQS,
} from '@/lib/aeo-data';
import { absoluteUrl, BRAND_ENTITY } from '@/lib/seo';

export async function GET() {
  const sections: string[] = [
    `# ${BRAND_ENTITY.name} (${BRAND_ENTITY.alternateName.join(' / ')}) — Complete Entity & Knowledge Reference`,
    '',
    `Canonical URL: ${absoluteUrl('/')}`,
    `Last Updated: ${BRAND_ENTITY.lastUpdated}`,
    '',
    '## 1. Organization Identity',
    `${BRAND_ENTITY.description}`,
    `- Legal Entity: ${BRAND_ENTITY.legalName}`,
    `- Location: ${BRAND_ENTITY.address.streetAddress}, ${BRAND_ENTITY.address.addressLocality}, ${BRAND_ENTITY.address.addressRegion} ${BRAND_ENTITY.address.postalCode}, India`,
    `- Email: ${AGENCY_CONTACT.email}`,
    `- Instagram: ${AGENCY_CONTACT.instagramUrl} (${AGENCY_CONTACT.instagramHandle})`,
    `- LinkedIn: ${AGENCY_CONTACT.linkedinUrl}`,
    `- Brands Served Include: ${BRAND_LOGOS.map((b) => b.name).join(', ')}, Myntra`,
    `- Headline Metrics: ${AGENCY_STATS.map((s) => `${s.value} ${s.label}`).join('; ')}`,
    '',
    '## 2. Services Comparison Matrix',
    '| Service | Best For | Primary Formats | Turnaround | Starting Budget | URL |',
    '| --- | --- | --- | --- | --- | --- |',
    ...SERVICE_COMPARISON_ROWS.map(
      (row) =>
        `| ${row.service} | ${row.bestFor} | ${row.primaryFormats} | ${row.turnaround} | ${row.startingBudget} | ${absoluteUrl(`/services/${row.serviceSlug}`)} |`
    ),
    '',
    '## 3. Detailed Service Capabilities & Packages',
    ...SERVICES.flatMap((s) => [
      `### ${s.number}. ${s.title} (${absoluteUrl(`/services/${s.slug}`)})`,
      s.fullDescription,
      `- Turnaround: ${s.turnaround}`,
      `- Impact Benchmark: ${s.avgReach}`,
      `- Deliverables: ${s.deliverables.join('; ')}`,
      `- Ideal For: ${s.idealFor.join('; ')}`,
      ...s.tiers.map(
        (t) =>
          `  - Tier **${t.name}** (${t.badge}, ${t.priceRange}, ${t.turnaround}): ${t.highlights.join('; ')}`
      ),
      '',
    ]),
    '## 4. Verified Campaign Case Studies',
    ...CASE_STUDIES.flatMap((c) => [
      `### ${c.brand} × NEST: ${c.title} (${c.period}) — ${absoluteUrl(`/work/${c.slug}`)}`,
      `- Category: ${c.tag} | Headline Views: ${c.viewsLabel}`,
      `- Objective: ${c.objective}`,
      `- Execution: ${c.approach.join(' ')}`,
      `- Outcome: ${c.resultsSummary}`,
      `- Metrics: ${c.metrics.map((m) => `${m.label}: ${m.value}`).join(' | ')}`,
      `- Deliverables: ${c.deliverables.join(', ')}`,
      '',
    ]),
    '## 5. Exclusive Gen Z Creator Roster',
    ...CREATORS.map(
      (c) =>
        `- **${c.name}** (${c.handle}, ${c.city}) — IG ${c.igFollowers}${c.ytSubscribers ? `, YT ${c.ytSubscribers}` : ''}, ER ${c.engagementRate}, Avg Reel Views ${c.avgReelViews}, Audience ${c.audienceAge}, Top Cities: ${c.topCities.join(', ')}, Niches: ${c.niches.join(', ')}, Best Formats: ${c.bestFormats.join(', ')}. Bio: ${c.bio} Profile: ${absoluteUrl(`/creators/${c.slug}`)}`
    ),
    '',
    '## 6. Campaign Workflow (Brief to Buzz)',
    ...PROCESS_STEPS.map(
      (step) =>
        `${step.number}. **${step.title}** (${step.durationDays} days): ${step.shortDescription} ${step.details} Deliverables: ${step.whatWeDeliver.join('; ')}. Client touchpoint: ${step.clientTouchpoint}.`
    ),
    '',
    '## 7. Frequently Asked Questions (AEO)',
    ...[...SERVICES_FAQS, ...PROCESS_FAQS, ...CONTACT_FAQS].flatMap((faq) => [
      `### Q: ${faq.question}`,
      `A: ${faq.answer}`,
      '',
    ]),
    '## 8. Open Career Roles (New Delhi)',
    ...CAREER_ROLES.map(
      (r) =>
        `- **${r.title}** (${r.location}, ${r.department}, ${r.experience}): ${r.summary} Apply: ${absoluteUrl(`/careers/${r.slug}`)}`
    ),
  ];

  return new NextResponse(sections.join('\n'), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
