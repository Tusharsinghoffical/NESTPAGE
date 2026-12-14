import { NextRequest, NextResponse } from 'next/server';
import type { CreatorApplication } from '@/lib/types';
import {
  cleanText,
  generateReferenceId,
  getCreatorAppsStore,
  isSafeHttpUrl,
  isValidEmail,
} from '@/lib/validation';

const ALLOWED_PLATFORMS = new Set(['Instagram', 'YouTube', 'Both']);

export async function GET() {
  const store = getCreatorAppsStore();
  return NextResponse.json({
    applications: store.slice(0, 20),
    total: store.length,
  });
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  const fullName = cleanText(body.fullName, 100);
  const handle = cleanText(body.handle, 80);
  const platformRaw = cleanText(body.platform, 20);
  const followers = cleanText(body.followers, 40);
  const city = cleanText(body.city, 60);
  const niche = cleanText(body.niche, 80);
  const email = cleanText(body.email, 160);
  const profileUrl = cleanText(body.profileUrl, 300);

  if (!fullName || fullName.length < 2) {
    return NextResponse.json(
      { error: 'Please enter your full name.' },
      { status: 400 }
    );
  }

  if (!handle || handle.length < 2) {
    return NextResponse.json(
      { error: 'Please provide your primary creator handle.' },
      { status: 400 }
    );
  }

  const platform = ALLOWED_PLATFORMS.has(platformRaw)
    ? (platformRaw as CreatorApplication['platform'])
    : 'Instagram';

  if (!email || !isValidEmail(email)) {
    return NextResponse.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }

  if (profileUrl && !isSafeHttpUrl(profileUrl)) {
    return NextResponse.json(
      { error: 'Profile URL must start with https:// or http://.' },
      { status: 400 }
    );
  }

  const application: CreatorApplication = {
    id: generateReferenceId('CRT'),
    createdAt: new Date().toISOString(),
    fullName,
    handle: handle.startsWith('@') ? handle : `@${handle}`,
    platform,
    followers: followers || 'Not specified',
    city: city || 'India',
    niche: niche || 'Lifestyle',
    email,
    profileUrl,
  };

  const store = getCreatorAppsStore();
  store.unshift(application);
  if (store.length > 100) store.pop();

  return NextResponse.json(
    {
      ok: true,
      application,
      message: 'Creator profile received by the NEST talent desk.',
    },
    { status: 201 }
  );
}
