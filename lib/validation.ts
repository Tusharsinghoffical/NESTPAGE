import type { CampaignEnquiry, CreatorApplication, JobApplication } from './types';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function cleanText(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function isValidEmail(email: string): boolean {
  return email.length <= 160 && EMAIL_REGEX.test(email);
}

export function isSafeHttpUrl(rawUrl: string): boolean {
  if (!rawUrl) return true;
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function generateReferenceId(prefix: 'CMP' | 'JOB' | 'CRT'): string {
  const rand = Math.floor(1000 + Math.random() * 9000);
  const stamp = Date.now().toString(36).slice(-4).toUpperCase();
  return `NEST-${prefix}-${stamp}${rand}`;
}

// In-memory server store for runtime API submissions (paired with client localStorage persistence)
const globalStore = globalThis as unknown as {
  __nestEnquiries?: CampaignEnquiry[];
  __nestApplications?: JobApplication[];
  __nestCreatorApps?: CreatorApplication[];
};

export function getEnquiriesStore(): CampaignEnquiry[] {
  if (!globalStore.__nestEnquiries) {
    globalStore.__nestEnquiries = [];
  }
  return globalStore.__nestEnquiries;
}

export function getApplicationsStore(): JobApplication[] {
  if (!globalStore.__nestApplications) {
    globalStore.__nestApplications = [];
  }
  return globalStore.__nestApplications;
}

export function getCreatorAppsStore(): CreatorApplication[] {
  if (!globalStore.__nestCreatorApps) {
    globalStore.__nestCreatorApps = [];
  }
  return globalStore.__nestCreatorApps;
}
