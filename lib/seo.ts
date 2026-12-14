import type { Metadata } from 'next';
import {
  AGENCY_CONTACT,
  CASE_STUDIES,
  CREATORS,
  SERVICES,
} from './data';
import type {
  AgencyService,
  CareerRole,
  CaseStudy,
  CreatorProfile,
  ProcessStep,
} from './types';

export const DEFAULT_PRODUCTION_URL =
  'https://ais-pre-hnheijzrposwjnrzw7mtgk-506447365167.asia-southeast1.run.app';

export const BRAND_ENTITY = {
  name: 'NEST',
  alternateName: ['Hey NEST', 'NEST Creator-Led Agency', 'NEST Entertainment'],
  tagline: 'Creator-Led Agency',
  legalName: 'NEST Entertainment',
  description:
    'NEST is a Gen Z creator-led agency in CR Park, New Delhi delivering influencer marketing campaigns, ad-ready UGC & Reels, creator management, and social media management across India.',
  email: AGENCY_CONTACT.email,
  instagramHandle: AGENCY_CONTACT.instagramHandle,
  instagramUrl: AGENCY_CONTACT.instagramUrl,
  linkedinUrl: AGENCY_CONTACT.linkedinUrl,
  address: {
    streetAddress: 'Chittaranjan Park (CR Park)',
    addressLocality: 'New Delhi',
    addressRegion: 'Delhi',
    postalCode: '110019',
    addressCountry: 'IN',
  },
  geo: {
    latitude: 28.5396,
    longitude: 77.2496,
  },
  areaServed: ['India', 'New Delhi', 'Mumbai', 'Bengaluru', 'Chandigarh', 'Global'],
  foundingLocation: 'New Delhi, India',
  sameAs: [AGENCY_CONTACT.instagramUrl, AGENCY_CONTACT.linkedinUrl],
  locale: 'en_IN',
  language: 'en-IN',
  themeColor: '#0C0C0C',
  accentColor: '#C6FF3D',
  lastUpdated: '2026-12-14',
} as const;

/**
 * Resolves the canonical production base URL without trailing slash.
 * Supports custom production domains via NEXT_PUBLIC_SITE_URL or APP_URL.
 */
export function getSiteUrl(): string {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
    process.env.APP_URL?.trim() ||
    DEFAULT_PRODUCTION_URL;

  try {
    const parsed = new URL(raw.startsWith('http') ? raw : `https://${raw}`);
    return parsed.origin;
  } catch {
    return DEFAULT_PRODUCTION_URL;
  }
}

export function absoluteUrl(path = '/'): string {
  const base = getSiteUrl();
  if (!path || path === '/') return base;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function orgId(): string {
  return `${getSiteUrl()}/#organization`;
}

export function websiteId(): string {
  return `${getSiteUrl()}/#website`;
}

export function localBusinessId(): string {
  return `${getSiteUrl()}/#localbusiness`;
}

export function truncateMeta(text: string, maxLength = 158): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLength) return clean;
  const sliced = clean.slice(0, maxLength - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const trimmed = lastSpace > maxLength * 0.65 ? sliced.slice(0, lastSpace) : sliced;
  return `${trimmed.replace(/[.,;:\-–—]+$/, '')}…`;
}

export function getServiceMetaCopy(service: AgencyService) {
  return {
    title: `${service.title} Agency in New Delhi | NEST`,
    description: truncateMeta(
      `${service.shortDescription} Turnaround: ${service.turnaround}.`,
      158
    ),
  };
}

export function getCaseStudyMetaCopy(study: CaseStudy) {
  return {
    title: `${study.brand} ${study.title} (${study.viewsLabel}) | NEST`,
    description: truncateMeta(
      `${study.brand} × NEST ${study.tag} (${study.period}): ${study.resultsSummary}`,
      158
    ),
  };
}

export function getCareerRoleMetaCopy(role: CareerRole) {
  return {
    title: `${role.title} — New Delhi | NEST Careers`,
    description: truncateMeta(
      `Apply for ${role.title} at NEST in CR Park, New Delhi (${role.experience}). ${role.summary}`,
      158
    ),
  };
}

export interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  ogImageAlt?: string;
  ogType?: 'website' | 'article' | 'profile';
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogImage,
  ogImageAlt,
  ogType = 'website',
  noIndex = false,
}: PageMetaInput): Metadata {
  const canonical = absoluteUrl(path);
  const imageUrl = ogImage ? absoluteUrl(ogImage) : absoluteUrl('/opengraph-image');
  const imageAlt = ogImageAlt || `${title} — ${BRAND_ENTITY.name}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
      languages: {
        'en-IN': canonical,
        en: canonical,
        'x-default': canonical,
      },
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-video-preview': -1,
            'max-image-preview': 'large',
            'max-snippet': -1,
          },
        },
    openGraph: {
      type: ogType,
      url: canonical,
      siteName: `${BRAND_ENTITY.name} — ${BRAND_ENTITY.tagline}`,
      title,
      description,
      locale: BRAND_ENTITY.locale,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: imageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

// ============================================================================
// SCHEMA.ORG JSON-LD BUILDERS (Strict adherence to visible page content)
// ============================================================================

export function buildOrganizationSchema() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId(),
    name: BRAND_ENTITY.name,
    alternateName: BRAND_ENTITY.alternateName,
    legalName: BRAND_ENTITY.legalName,
    url: siteUrl,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/icon'),
      width: 512,
      height: 512,
    },
    image: absoluteUrl('/opengraph-image'),
    description: BRAND_ENTITY.description,
    email: BRAND_ENTITY.email,
    sameAs: [...BRAND_ENTITY.sameAs],
    address: {
      '@type': 'PostalAddress',
      streetAddress: BRAND_ENTITY.address.streetAddress,
      addressLocality: BRAND_ENTITY.address.addressLocality,
      addressRegion: BRAND_ENTITY.address.addressRegion,
      postalCode: BRAND_ENTITY.address.postalCode,
      addressCountry: BRAND_ENTITY.address.addressCountry,
    },
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: BRAND_ENTITY.email,
        url: absoluteUrl('/contact'),
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
      {
        '@type': 'ContactPoint',
        contactType: 'talent management',
        email: BRAND_ENTITY.email,
        url: absoluteUrl('/creators'),
        areaServed: 'IN',
        availableLanguage: ['English', 'Hindi'],
      },
    ],
    knowsAbout: [
      'Influencer Marketing',
      'Gen Z Creator Campaigns',
      'User-Generated Content (UGC)',
      'Instagram Reels Production',
      'YouTube Shorts Marketing',
      'Creator Talent Management',
      'Social Media Management',
    ],
  };
}

export function buildLocalBusinessSchema() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    '@id': localBusinessId(),
    name: `${BRAND_ENTITY.name} — ${BRAND_ENTITY.tagline}`,
    url: siteUrl,
    image: absoluteUrl('/opengraph-image'),
    description: BRAND_ENTITY.description,
    email: BRAND_ENTITY.email,
    priceRange: '₹₹₹',
    parentOrganization: { '@id': orgId() },
    address: {
      '@type': 'PostalAddress',
      streetAddress: BRAND_ENTITY.address.streetAddress,
      addressLocality: BRAND_ENTITY.address.addressLocality,
      addressRegion: BRAND_ENTITY.address.addressRegion,
      postalCode: BRAND_ENTITY.address.postalCode,
      addressCountry: BRAND_ENTITY.address.addressCountry,
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BRAND_ENTITY.geo.latitude,
      longitude: BRAND_ENTITY.geo.longitude,
    },
    areaServed: BRAND_ENTITY.areaServed.map((area) => ({
      '@type': 'Place',
      name: area,
    })),
    sameAs: [...BRAND_ENTITY.sameAs],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'NEST Creator Agency Services',
      itemListElement: SERVICES.map((service, index) => ({
        '@type': 'Offer',
        position: index + 1,
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.shortDescription,
          url: absoluteUrl(`/services/${service.slug}`),
        },
      })),
    },
  };
}

export function buildWebSiteSchema() {
  const siteUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId(),
    url: siteUrl,
    name: `${BRAND_ENTITY.name} — ${BRAND_ENTITY.tagline}`,
    alternateName: 'Hey NEST',
    description: BRAND_ENTITY.description,
    inLanguage: BRAND_ENTITY.language,
    publisher: { '@id': orgId() },
  };
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function buildWebPageSchema({
  title,
  description,
  path,
  type = 'WebPage',
}: {
  title: string;
  description: string;
  path: string;
  type?: 'WebPage' | 'CollectionPage' | 'ContactPage' | 'AboutPage' | 'ProfilePage';
}) {
  const url = absoluteUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': type,
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: BRAND_ENTITY.language,
    isPartOf: { '@id': websiteId() },
    about: { '@id': orgId() },
    dateModified: BRAND_ENTITY.lastUpdated,
  };
}

export function buildServiceSchema(service: AgencyService) {
  const url = absoluteUrl(`/services/${service.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${url}#service`,
    name: service.title,
    serviceType: service.title,
    description: service.fullDescription,
    url,
    provider: { '@id': orgId() },
    areaServed: {
      '@type': 'Country',
      name: 'India',
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.title} Packages`,
      itemListElement: service.tiers.map((tier) => ({
        '@type': 'Offer',
        name: `${service.title} — ${tier.name}`,
        description: `${tier.badge} (${tier.turnaround}): ${tier.highlights.join('; ')}`,
        priceSpecification: {
          '@type': 'PriceSpecification',
          priceCurrency: 'INR',
          description: tier.priceRange,
        },
        url,
      })),
    },
  };
}

export function buildCreatorProfileSchema(creator: CreatorProfile) {
  const url = absoluteUrl(`/creators/${creator.slug}`);
  const interactionStats: Array<Record<string, unknown>> = [
    {
      '@type': 'InteractionCounter',
      interactionType: 'https://schema.org/FollowAction',
      userInteractionCount: creator.igFollowersNum,
      name: 'Instagram Followers',
    },
  ];
  if (creator.ytSubscribersNum) {
    interactionStats.push({
      '@type': 'InteractionCounter',
      interactionType: 'https://schema.org/SubscribeAction',
      userInteractionCount: creator.ytSubscribersNum,
      name: 'YouTube Subscribers',
    });
  }

  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': `${url}#profile`,
    url,
    name: `${creator.name} (${creator.handle}) — NEST Exclusive Creator`,
    description: creator.bio,
    isPartOf: { '@id': websiteId() },
    dateModified: BRAND_ENTITY.lastUpdated,
    mainEntity: {
      '@type': 'Person',
      '@id': `${url}#person`,
      name: creator.name,
      alternateName: creator.handle,
      description: creator.bio,
      image: absoluteUrl(creator.image),
      url,
      sameAs: [creator.instagramUrl],
      homeLocation: {
        '@type': 'Place',
        name: creator.city,
      },
      jobTitle: 'Gen Z Content Creator',
      knowsAbout: creator.niches,
      worksFor: { '@id': orgId() },
      interactionStatistic: interactionStats,
    },
  };
}

export function buildCaseStudySchema(study: CaseStudy) {
  const url = absoluteUrl(`/work/${study.slug}`);
  const uploadDate = '2026-08-01T00:00:00+05:30';

  return [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      '@id': `${url}#article`,
      headline: `${study.brand} × NEST: ${study.title} (${study.viewsLabel})`,
      description: study.objective,
      image: [absoluteUrl(study.posterSrc)],
      url,
      mainEntityOfPage: url,
      datePublished: uploadDate,
      dateModified: BRAND_ENTITY.lastUpdated,
      author: { '@id': orgId() },
      publisher: { '@id': orgId() },
      about: [
        { '@type': 'Brand', name: study.brand },
        { '@type': 'Thing', name: study.tag },
      ],
      articleSection: 'Case Studies',
      inLanguage: BRAND_ENTITY.language,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      '@id': `${url}#video`,
      name: `${study.brand} × NEST — ${study.title}`,
      description: study.resultsSummary,
      thumbnailUrl: [absoluteUrl(study.posterSrc)],
      contentUrl: absoluteUrl(study.videoSrc),
      embedUrl: url,
      uploadDate,
      publisher: { '@id': orgId() },
      interactionStatistic: {
        '@type': 'InteractionCounter',
        interactionType: { '@type': 'WatchAction' },
        userInteractionCount: study.viewsNum * 1_000_000,
      },
    },
  ];
}

export function buildProcessHowToSchema(steps: ProcessStep[]) {
  const url = absoluteUrl('/process');
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${url}#howto`,
    name: 'How NEST Runs Gen Z Creator Campaigns: From Brief to Buzz',
    description:
      'NEST executes influencer marketing and UGC campaigns in 4 transparent stages: Brief, Scout, Create, and Report.',
    totalTime: 'P14D',
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: `${step.number}. ${step.title}`,
      text: `${step.shortDescription} ${step.details}`,
      url: `${url}#step-${step.number}`,
    })),
  };
}

export function buildJobPostingSchema(role: CareerRole) {
  const url = absoluteUrl(`/careers/${role.slug}`);
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    '@id': `${url}#job`,
    title: role.title,
    description: `<p>${role.summary}</p><p><strong>Responsibilities:</strong> ${role.responsibilities.join(
      '; '
    )}</p><p><strong>Requirements:</strong> ${role.requirements.join('; ')}</p>`,
    datePosted: '2026-11-01',
    validThrough: '2027-06-30',
    employmentType: 'FULL_TIME',
    hiringOrganization: {
      '@type': 'Organization',
      '@id': orgId(),
      name: BRAND_ENTITY.name,
      sameAs: getSiteUrl(),
      logo: absoluteUrl('/icon'),
    },
    jobLocation: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        streetAddress: BRAND_ENTITY.address.streetAddress,
        addressLocality: BRAND_ENTITY.address.addressLocality,
        addressRegion: BRAND_ENTITY.address.addressRegion,
        postalCode: BRAND_ENTITY.address.postalCode,
        addressCountry: BRAND_ENTITY.address.addressCountry,
      },
    },
    ...(role.workMode === 'Hybrid'
      ? {
          applicantLocationRequirements: {
            '@type': 'Country',
            name: 'India',
          },
        }
      : {}),
    directApply: true,
    url,
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function buildFaqSchema(faqs: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildHomeItemListsSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'NEST Featured Creator Campaigns & Case Studies',
    itemListElement: CASE_STUDIES.filter((c) => c.featuredOnHome).map(
      (study, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: `${study.brand} — ${study.title} (${study.viewsLabel})`,
        url: absoluteUrl(`/work/${study.slug}`),
      })
    ),
  };
}

export function buildCreatorsItemListSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'NEST Exclusive Gen Z Creators Roster',
    numberOfItems: CREATORS.length,
    itemListElement: CREATORS.map((creator, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: `${creator.name} (${creator.handle})`,
      url: absoluteUrl(`/creators/${creator.slug}`),
    })),
  };
}
