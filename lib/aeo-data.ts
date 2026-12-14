import type { FaqItem } from './seo';

export interface ServiceComparisonRow {
  serviceSlug: string;
  service: string;
  bestFor: string;
  primaryFormats: string;
  turnaround: string;
  startingBudget: string;
}

export const SERVICE_COMPARISON_ROWS: ServiceComparisonRow[] = [
  {
    serviceSlug: 'influencer-marketing',
    service: 'Influencer Marketing',
    bestFor: 'Product launches, Gen Z brand awareness & mega-sale bursts',
    primaryFormats: 'Instagram Reels, YouTube Shorts, Stories & whitelisting',
    turnaround: '7–14 days',
    startingBudget: '₹3L – ₹6L',
  },
  {
    serviceSlug: 'ugc-and-reels',
    service: 'UGC & Reels',
    bestFor: 'Performance ads, Meta creative testing & scroll-stopping feeds',
    primaryFormats: '9:16 UGC videos, hook variants, carousels & live Q&As',
    turnaround: '5–10 days',
    startingBudget: '₹1.5L – ₹3L',
  },
  {
    serviceSlug: 'creator-management',
    service: 'Creator Management',
    bestFor: 'Gen Z creators (30K–1M+) scaling brand deals & exclusives',
    primaryFormats: 'Brand retainers, IP collabs, rate cards & payment ops',
    turnaround: 'Dedicated Day 1',
    startingBudget: 'Rev-share / Bespoke',
  },
  {
    serviceSlug: 'social-media-management',
    service: 'Social Media Management',
    bestFor: 'Consumer brands building an internet-native daily social presence',
    primaryFormats: 'Content calendars, creator Reels, Stories & community ops',
    turnaround: 'Weekly sprints',
    startingBudget: '₹1.2L / mo',
  },
];

export const SERVICES_FAQS: FaqItem[] = [
  {
    question: 'What services does NEST provide as a creator-led agency in New Delhi?',
    answer:
      'NEST operates from CR Park, New Delhi and delivers four core services across India: end-to-end Influencer Marketing campaigns, ad-ready UGC & Reels production, exclusive Creator Management, and daily Social Media Management for consumer brands.',
  },
  {
    question: 'How much does an influencer marketing or UGC campaign cost with NEST?',
    answer:
      'Ad-ready UGC packs start from ₹1.5L–₹3L for 8 creator-shot videos, monthly Social Media Management retainers start at ₹1.2L/month, and Influencer Marketing launch sprints with 10–15 vetted Gen Z creators start at ₹3L–₹6L, scaling up to ₹20L+ category takeovers.',
  },
  {
    question: 'How fast can NEST launch a creator campaign?',
    answer:
      'Standard UGC batches deliver in 5–10 days and full influencer campaigns go live in 7–14 days from kickoff. For festive sales or viral moments, our New Delhi producers also run 72-hour express sprints.',
  },
  {
    question: 'Does NEST work only with Delhi creators or across India?',
    answer:
      'While NEST is headquartered in CR Park, New Delhi, our exclusive roster and 5,000+ creator network span Mumbai, Delhi NCR, Chandigarh, Bengaluru, Darjeeling, Kolkata, Hyderabad, and global diaspora hubs like Canada.',
  },
  {
    question: 'Do UGC and creator reels include paid ad usage rights?',
    answer:
      'Yes. Our UGC & Reels packs include full paid-media usage licensing for Meta and YouTube ads, and our Culture Wave and Category Takeover influencer tiers include creator whitelisting options.',
  },
];

export const PROCESS_FAQS: FaqItem[] = [
  {
    question: 'How does NEST run an influencer campaign from start to finish?',
    answer:
      'NEST follows a 4-stage workflow: 01 Brief (2 days to align on hooks and KPIs), 02 Scout (3 days to vet creators and lock commercials), 03 Create (6 days for briefs, shoots, and brand approvals), and 04 Report (3 days for live tracking and ROI wrap-up).',
  },
  {
    question: 'How does NEST vet creators before shortlisting them for a brand?',
    answer:
      'We evaluate creators on real engagement rates, comment quality, average Reel views, audience age distribution (typically 18–26 Gen Z), and top-city overlap rather than vanity follower counts.',
  },
  {
    question: 'How involved does our brand team need to be during production?',
    answer:
      'Your team has four crisp touchpoints: a 30-minute kickoff call, one-click shortlist approval, a centralized rough-cut review round, and the final performance wrap deck. NEST handles all contracting, seeding, and follow-ups.',
  },
];

export const CONTACT_FAQS: FaqItem[] = [
  {
    question: 'How quickly does NEST respond to a campaign brief?',
    answer:
      'Our New Delhi campaign desk replies within 24 hours with a tailored creator shortlist, recommended deliverables, and transparent commercial estimates.',
  },
  {
    question: 'Can I request specific NEST exclusive creators in my brief?',
    answer:
      'Yes. You can shortlist any of our 13 featured exclusive creators directly from the Creators directory and attach them to your campaign brief in one click, or let our scouting desk source fresh talent from our 5,000+ creator network.',
  },
  {
    question: 'How can creators apply for talent management at NEST?',
    answer:
      'Creators with engaged Instagram or YouTube audiences can apply directly through the "Join as a Creator" onboarding form on the Creators page or email Admin@thefluencers.com with their handle and media kit.',
  },
];

export interface TopicClusterEntry {
  pillarPath: string;
  primaryKeyword: string;
  searchIntent: 'Commercial' | 'Transactional' | 'Informational' | 'Navigational';
  secondaryKeywords: string[];
  supportingPaths: string[];
}

export const TOPICAL_AUTHORITY_CLUSTERS: TopicClusterEntry[] = [
  {
    pillarPath: '/',
    primaryKeyword: 'Gen Z influencer marketing agency New Delhi',
    searchIntent: 'Commercial',
    secondaryKeywords: [
      'creator-led agency India',
      'influencer marketing agency Delhi',
      'Gen Z creator campaigns',
    ],
    supportingPaths: ['/services', '/work', '/creators', '/process'],
  },
  {
    pillarPath: '/services/influencer-marketing',
    primaryKeyword: 'influencer marketing agency India',
    searchIntent: 'Commercial',
    secondaryKeywords: [
      'Instagram Reels influencer campaign',
      'YouTube Shorts creator marketing',
      'D2C influencer agency Delhi',
    ],
    supportingPaths: [
      '/work/ikea-creator-collab',
      '/work/flipkart-ugc-live-qa',
      '/process',
    ],
  },
  {
    pillarPath: '/services/ugc-and-reels',
    primaryKeyword: 'UGC agency India',
    searchIntent: 'Commercial',
    secondaryKeywords: [
      'ad-ready UGC videos India',
      'Meta UGC ad creatives',
      'Instagram Reels production agency',
    ],
    supportingPaths: [
      '/work/myntra-ugc-series',
      '/work/creator-ugc-ad-sprint',
      '/work/flipkart-ugc-live-qa',
    ],
  },
  {
    pillarPath: '/services/creator-management',
    primaryKeyword: 'creator talent management agency Delhi',
    searchIntent: 'Commercial',
    secondaryKeywords: [
      'influencer talent management India',
      'exclusive Gen Z creators roster',
      'Instagram creator representation',
    ],
    supportingPaths: [
      '/creators',
      '/creators/pradumankaushikofficial',
      '/creators/inehabhandari',
    ],
  },
  {
    pillarPath: '/services/social-media-management',
    primaryKeyword: 'Gen Z social media agency New Delhi',
    searchIntent: 'Commercial',
    secondaryKeywords: [
      'Instagram brand page management India',
      'creator-led social media retainers',
      'Reels content calendar agency',
    ],
    supportingPaths: ['/work/nest-festive-reel-drop', '/work/always-on-reel-engine'],
  },
  {
    pillarPath: '/careers',
    primaryKeyword: 'influencer marketing jobs New Delhi',
    searchIntent: 'Transactional',
    secondaryKeywords: [
      'talent management jobs CR Park Delhi',
      'social media content writer jobs Delhi',
      'agency business development jobs Delhi',
    ],
    supportingPaths: [
      '/careers/influencer-marketing-executive',
      '/careers/talent-management-executive',
      '/careers/business-development-executive',
      '/careers/content-writer',
    ],
  },
];
