import {
  CAREER_ROLES,
  CASE_STUDIES,
  CREATORS,
  SERVICES,
} from './data';
import { TOPICAL_AUTHORITY_CLUSTERS } from './aeo-data';
import {
  absoluteUrl,
  BRAND_ENTITY,
  getCareerRoleMetaCopy,
  getCaseStudyMetaCopy,
  getServiceMetaCopy,
} from './seo';

export interface AuditedPageSpec {
  path: string;
  title: string;
  description: string;
  schemas: string[];
  canonical: string;
  indexable: boolean;
}

export interface SeoAuditIssue {
  severity: 'critical' | 'high' | 'medium' | 'low';
  code: string;
  path: string;
  message: string;
}

export interface SeoHealthReport {
  generatedAt: string;
  siteUrl: string;
  score: number;
  summary: {
    totalIndexablePages: number;
    pagesWithStructuredData: number;
    uniqueTitles: number;
    uniqueDescriptions: number;
    totalCreators: number;
    totalCaseStudies: number;
    totalServices: number;
    totalCareerRoles: number;
    brokenInternalLinks: number;
    duplicateTitles: number;
    duplicateDescriptions: number;
  };
  issues: SeoAuditIssue[];
  pages: AuditedPageSpec[];
  topicalClusters: typeof TOPICAL_AUTHORITY_CLUSTERS;
  externalSetupStatus: {
    customSiteUrlConfigured: boolean;
    googleVerificationConfigured: boolean;
    bingVerificationConfigured: boolean;
    yandexVerificationConfigured: boolean;
    ga4Configured: boolean;
    clarityConfigured: boolean;
    indexNowConfigured: boolean;
  };
}

export function getAllCanonicalPages(): AuditedPageSpec[] {
  const staticPages: Array<Omit<AuditedPageSpec, 'canonical' | 'indexable'>> = [
    {
      path: '/',
      title: 'NEST — Gen Z Creator-Led Agency in New Delhi',
      description:
        'NEST is a Gen Z creator-led agency in New Delhi delivering influencer campaigns, ad-ready UGC & Reels, creator management, and social media growth.',
      schemas: ['Organization', 'ProfessionalService', 'WebSite', 'WebPage', 'ItemList'],
    },
    {
      path: '/services',
      title: 'Services — Influencer Marketing, UGC & Reels | NEST',
      description:
        'Explore NEST services in New Delhi: end-to-end Influencer Marketing, ad-ready UGC & Reels, exclusive Creator Management, and Social Media Management.',
      schemas: ['CollectionPage', 'BreadcrumbList', 'FAQPage'],
    },
    {
      path: '/work',
      title: 'Work & Case Studies — 447M+ Creator Views | NEST',
      description:
        'Explore 447M+ views of Flipkart, Myntra, IKEA, and Gen Z creator campaigns produced by NEST Agency in New Delhi with real Reels and results.',
      schemas: ['CollectionPage', 'BreadcrumbList', 'ItemList'],
    },
    {
      path: '/creators',
      title: 'Exclusive Gen Z Creators Roster — NEST Agency',
      description:
        'Filter, shortlist, and book 13 NEST exclusive Gen Z creators across Delhi, Mumbai, Chandigarh, Darjeeling, and Canada plus our 5,000+ creator network.',
      schemas: ['CollectionPage', 'BreadcrumbList', 'ItemList'],
    },
    {
      path: '/process',
      title: 'How We Work — 4-Stage Creator Campaign Process | NEST',
      description:
        'See how NEST takes brands from brief to buzz in 14 days across 4 transparent stages: Brief, Scout, Create, and Report, with a live timeline planner.',
      schemas: ['WebPage', 'BreadcrumbList', 'HowTo', 'FAQPage'],
    },
    {
      path: '/careers',
      title: 'Careers at NEST — Creator Agency Jobs in New Delhi',
      description:
        'Apply for open roles at NEST in CR Park, New Delhi: Influencer Marketing Executive, Talent Management, Business Development, and Content Writer.',
      schemas: ['CollectionPage', 'BreadcrumbList'],
    },
    {
      path: '/contact',
      title: 'Start a Creator Campaign — Contact NEST New Delhi',
      description:
        'Send a creator campaign brief, UGC enquiry, or brand partnership request to NEST in CR Park, New Delhi. Tailored creator shortlists within 24 hours.',
      schemas: ['ContactPage', 'BreadcrumbList', 'FAQPage'],
    },
    {
      path: '/privacy',
      title: 'Privacy Policy — NEST Creator-Led Agency',
      description:
        'Read how NEST Creator-Led Agency in New Delhi handles brand campaign briefs, creator onboarding details, browser shortlist data, and job applications.',
      schemas: ['WebPage', 'BreadcrumbList'],
    },
  ];

  const servicePages = SERVICES.map((service) => {
    const meta = getServiceMetaCopy(service);
    return {
      path: `/services/${service.slug}`,
      title: meta.title,
      description: meta.description,
      schemas: ['WebPage', 'BreadcrumbList', 'Service'],
    };
  });

  const casePages = CASE_STUDIES.map((study) => {
    const meta = getCaseStudyMetaCopy(study);
    return {
      path: `/work/${study.slug}`,
      title: meta.title,
      description: meta.description,
      schemas: ['WebPage', 'BreadcrumbList', 'Article', 'VideoObject'],
    };
  });

  const creatorPages = CREATORS.map((creator) => ({
    path: `/creators/${creator.slug}`,
    title: `${creator.name} (${creator.handle}) — NEST Creator`,
    description: `Book ${creator.name} (${creator.handle}), ${creator.igFollowers} IG followers, ${creator.engagementRate} ER Gen Z ${creator.niches.join(
      ' & '
    )} creator in ${creator.city} via NEST.`,
    schemas: ['ProfilePage', 'Person', 'BreadcrumbList'],
  }));

  const careerPages = CAREER_ROLES.map((role) => {
    const meta = getCareerRoleMetaCopy(role);
    return {
      path: `/careers/${role.slug}`,
      title: meta.title,
      description: meta.description,
      schemas: ['WebPage', 'BreadcrumbList', 'JobPosting'],
    };
  });

  return [
    ...staticPages,
    ...servicePages,
    ...casePages,
    ...creatorPages,
    ...careerPages,
  ].map((p) => ({
    ...p,
    canonical: absoluteUrl(p.path),
    indexable: true,
  }));
}

export function runSeoHealthAudit(): SeoHealthReport {
  const pages = getAllCanonicalPages();
  const issues: SeoAuditIssue[] = [];

  const titleCounts = new Map<string, number>();
  const descCounts = new Map<string, number>();

  for (const page of pages) {
    titleCounts.set(page.title, (titleCounts.get(page.title) ?? 0) + 1);
    descCounts.set(page.description, (descCounts.get(page.description) ?? 0) + 1);

    if (page.title.length < 25 || page.title.length > 68) {
      issues.push({
        severity: 'medium',
        code: 'TITLE_LENGTH',
        path: page.path,
        message: `Title length is ${page.title.length} chars (target 30–65).`,
      });
    }

    if (page.description.length < 95 || page.description.length > 175) {
      issues.push({
        severity: 'low',
        code: 'DESCRIPTION_LENGTH',
        path: page.path,
        message: `Meta description length is ${page.description.length} chars (target 110–165).`,
      });
    }

    if (page.schemas.length === 0) {
      issues.push({
        severity: 'high',
        code: 'MISSING_SCHEMA',
        path: page.path,
        message: 'Page has no JSON-LD structured data configured.',
      });
    }
  }

  let duplicateTitles = 0;
  for (const [title, count] of titleCounts.entries()) {
    if (count > 1) {
      duplicateTitles += count - 1;
      issues.push({
        severity: 'critical',
        code: 'DUPLICATE_TITLE',
        path: '*',
        message: `Duplicate title found (${count}x): "${title}"`,
      });
    }
  }

  let duplicateDescriptions = 0;
  for (const [desc, count] of descCounts.entries()) {
    if (count > 1) {
      duplicateDescriptions += count - 1;
      issues.push({
        severity: 'high',
        code: 'DUPLICATE_DESCRIPTION',
        path: '*',
        message: `Duplicate description found (${count}x): "${desc.slice(0, 60)}..."`,
      });
    }
  }

  // Internal cross-reference link integrity check
  const validCreatorSlugs = new Set(CREATORS.map((c) => c.slug));
  const validCaseSlugs = new Set(CASE_STUDIES.map((c) => c.slug));
  const validServiceSlugs = new Set(SERVICES.map((s) => s.slug));
  let brokenInternalLinks = 0;

  for (const service of SERVICES) {
    for (const cSlug of service.relatedCaseSlugs) {
      if (!validCaseSlugs.has(cSlug)) {
        brokenInternalLinks += 1;
        issues.push({
          severity: 'critical',
          code: 'BROKEN_INTERNAL_LINK',
          path: `/services/${service.slug}`,
          message: `References missing case study slug "${cSlug}".`,
        });
      }
    }
    for (const crSlug of service.featuredCreatorSlugs) {
      if (!validCreatorSlugs.has(crSlug)) {
        brokenInternalLinks += 1;
        issues.push({
          severity: 'critical',
          code: 'BROKEN_INTERNAL_LINK',
          path: `/services/${service.slug}`,
          message: `References missing creator slug "${crSlug}".`,
        });
      }
    }
  }

  for (const study of CASE_STUDIES) {
    if (!validServiceSlugs.has(study.serviceSlug)) {
      brokenInternalLinks += 1;
      issues.push({
        severity: 'critical',
        code: 'BROKEN_INTERNAL_LINK',
        path: `/work/${study.slug}`,
        message: `References missing service slug "${study.serviceSlug}".`,
      });
    }
    for (const crSlug of study.creatorSlugs) {
      if (!validCreatorSlugs.has(crSlug)) {
        brokenInternalLinks += 1;
        issues.push({
          severity: 'critical',
          code: 'BROKEN_INTERNAL_LINK',
          path: `/work/${study.slug}`,
          message: `References missing creator slug "${crSlug}".`,
        });
      }
    }
  }

  const penalty = issues.reduce((acc, issue) => {
    if (issue.severity === 'critical') return acc + 20;
    if (issue.severity === 'high') return acc + 10;
    if (issue.severity === 'medium') return acc + 3;
    return acc + 1;
  }, 0);

  return {
    generatedAt: new Date().toISOString(),
    siteUrl: absoluteUrl('/'),
    score: Math.max(0, 100 - penalty),
    summary: {
      totalIndexablePages: pages.length,
      pagesWithStructuredData: pages.filter((p) => p.schemas.length > 0).length,
      uniqueTitles: titleCounts.size,
      uniqueDescriptions: descCounts.size,
      totalCreators: CREATORS.length,
      totalCaseStudies: CASE_STUDIES.length,
      totalServices: SERVICES.length,
      totalCareerRoles: CAREER_ROLES.length,
      brokenInternalLinks,
      duplicateTitles,
      duplicateDescriptions,
    },
    issues,
    pages,
    topicalClusters: TOPICAL_AUTHORITY_CLUSTERS,
    externalSetupStatus: {
      customSiteUrlConfigured: Boolean(process.env.NEXT_PUBLIC_SITE_URL?.trim()),
      googleVerificationConfigured: Boolean(
        process.env.GOOGLE_SITE_VERIFICATION?.trim()
      ),
      bingVerificationConfigured: Boolean(
        process.env.BING_SITE_VERIFICATION?.trim()
      ),
      yandexVerificationConfigured: Boolean(
        process.env.YANDEX_SITE_VERIFICATION?.trim()
      ),
      ga4Configured: Boolean(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim()),
      clarityConfigured: Boolean(
        process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID?.trim()
      ),
      indexNowConfigured: Boolean(process.env.INDEXNOW_API_KEY?.trim()),
    },
  };
}

export { BRAND_ENTITY };
