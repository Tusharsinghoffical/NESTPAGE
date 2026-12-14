export interface BrandLogo {
  name: string;
  src: string;
  height: number;
}

export interface AgencyStat {
  value: string;
  label: string;
}

export interface ServiceDeliverableTier {
  name: string;
  badge: string;
  priceRange: string;
  turnaround: string;
  highlights: string[];
}

export interface AgencyService {
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  bullets: string[];
  bgColor: string;
  textColor: string;
  mutedColor: string;
  deliverables: string[];
  idealFor: string[];
  turnaround: string;
  avgReach: string;
  tiers: ServiceDeliverableTier[];
  relatedCaseSlugs: string[];
  featuredCreatorSlugs: string[];
}

export interface CreatorProfile {
  slug: string;
  name: string;
  handle: string;
  city: string;
  instagramUrl: string;
  image: string;
  igFollowers: string;
  igFollowersNum: number;
  ytSubscribers?: string;
  ytSubscribersNum?: number;
  niches: string[];
  engagementRate: string;
  avgReelViews: string;
  bio: string;
  audienceAge: string;
  topCities: string[];
  bestFormats: string[];
  pastBrandCategories: string[];
}

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  slug: string;
  featuredOnHome: boolean;
  tag: string;
  brand: string;
  cardHeadingLines: [string, string];
  title: string;
  period: string;
  viewsLabel: string;
  viewsNum: number;
  summaryLine: string;
  bgColor: string;
  textColor: string;
  soundBtnBg: string;
  soundBtnColor: string;
  videoSrc: string;
  posterSrc: string;
  videoAriaLabel: string;
  serviceSlug: string;
  objective: string;
  approach: string[];
  resultsSummary: string;
  metrics: CaseStudyMetric[];
  deliverables: string[];
  creatorSlugs: string[];
}

export interface ProcessStep {
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  bgColor: string;
  durationDays: number;
  details: string;
  whatWeDeliver: string[];
  clientTouchpoint: string;
}

export interface CareerRole {
  slug: string;
  title: string;
  location: string;
  workMode: 'Hybrid' | 'On-site';
  department: string;
  experience: string;
  bgColor: string;
  textColor: string;
  ctaBg: string;
  ctaText: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  perks: string[];
}

export interface CampaignEnquiry {
  id: string;
  createdAt: string;
  brandName: string;
  contactName: string;
  email: string;
  phone: string;
  services: string[];
  budget: string;
  timeline: string;
  goal: string;
  shortlistedCreators: string[];
  notes: string;
}

export interface JobApplication {
  id: string;
  createdAt: string;
  roleSlug: string;
  roleTitle: string;
  fullName: string;
  email: string;
  phone: string;
  portfolioUrl: string;
  experience: string;
  note: string;
}

export interface CreatorApplication {
  id: string;
  createdAt: string;
  fullName: string;
  handle: string;
  platform: 'Instagram' | 'YouTube' | 'Both';
  followers: string;
  city: string;
  niche: string;
  email: string;
  profileUrl: string;
}
