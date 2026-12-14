import type { MetadataRoute } from 'next';
import {
  CAREER_ROLES,
  CASE_STUDIES,
  CREATORS,
  SERVICES,
} from '@/lib/data';
import { absoluteUrl, BRAND_ENTITY } from '@/lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(BRAND_ENTITY.lastUpdated);

  const corePages: MetadataRoute.Sitemap = [
    {
      url: absoluteUrl('/'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 1.0,
      images: [absoluteUrl('/opengraph-image'), absoluteUrl('/reel.jpg')],
    },
    {
      url: absoluteUrl('/services'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.95,
    },
    {
      url: absoluteUrl('/work'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: CASE_STUDIES.map((study) => absoluteUrl(study.posterSrc)),
    },
    {
      url: absoluteUrl('/creators'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
      images: CREATORS.map((creator) => absoluteUrl(creator.image)),
    },
    {
      url: absoluteUrl('/process'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/careers'),
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: absoluteUrl('/contact'),
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: absoluteUrl('/privacy'),
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const serviceEntries: MetadataRoute.Sitemap = SERVICES.map((service) => ({
    url: absoluteUrl(`/services/${service.slug}`),
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.88,
  }));

  const caseStudyEntries: MetadataRoute.Sitemap = CASE_STUDIES.map((study) => ({
    url: absoluteUrl(`/work/${study.slug}`),
    lastModified,
    changeFrequency: 'monthly',
    priority: 0.85,
    images: [absoluteUrl(study.posterSrc)],
    videos: [
      {
        title: `${study.brand} × NEST — ${study.title}`,
        thumbnail_loc: absoluteUrl(study.posterSrc),
        description: study.resultsSummary,
        content_loc: absoluteUrl(study.videoSrc),
        publication_date: '2026-08-01T00:00:00+05:30',
        family_friendly: 'yes',
      },
    ],
  }));

  const creatorEntries: MetadataRoute.Sitemap = CREATORS.map((creator) => ({
    url: absoluteUrl(`/creators/${creator.slug}`),
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.8,
    images: [absoluteUrl(creator.image)],
  }));

  const careerEntries: MetadataRoute.Sitemap = CAREER_ROLES.map((role) => ({
    url: absoluteUrl(`/careers/${role.slug}`),
    lastModified,
    changeFrequency: 'weekly',
    priority: 0.72,
  }));

  return [
    ...corePages,
    ...serviceEntries,
    ...caseStudyEntries,
    ...creatorEntries,
    ...careerEntries,
  ];
}
