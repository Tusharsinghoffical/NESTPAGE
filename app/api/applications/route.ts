import { NextRequest, NextResponse } from 'next/server';
import { getCareerRoleBySlug } from '@/lib/data';
import type { JobApplication } from '@/lib/types';
import {
  cleanText,
  generateReferenceId,
  getApplicationsStore,
  isSafeHttpUrl,
  isValidEmail,
} from '@/lib/validation';

export async function GET() {
  const store = getApplicationsStore();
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

  const roleSlug = cleanText(body.roleSlug, 80);
  const fullName = cleanText(body.fullName, 100);
  const email = cleanText(body.email, 160);
  const phone = cleanText(body.phone, 30);
  const portfolioUrl = cleanText(body.portfolioUrl, 300);
  const experience = cleanText(body.experience, 60);
  const note = cleanText(body.note, 1500);

  const matchedRole = getCareerRoleBySlug(roleSlug);
  if (!matchedRole) {
    return NextResponse.json(
      { error: 'Selected role could not be found.' },
      { status: 400 }
    );
  }

  if (!fullName || fullName.length < 2) {
    return NextResponse.json(
      { error: 'Please enter your full name.' },
      { status: 400 }
    );
  }

  if (!email || !isValidEmail(email)) {
    return NextResponse.json(
      { error: 'Please enter a valid email address.' },
      { status: 400 }
    );
  }

  if (portfolioUrl && !isSafeHttpUrl(portfolioUrl)) {
    return NextResponse.json(
      { error: 'Portfolio / CV link must start with https:// or http://.' },
      { status: 400 }
    );
  }

  const application: JobApplication = {
    id: generateReferenceId('JOB'),
    createdAt: new Date().toISOString(),
    roleSlug: matchedRole.slug,
    roleTitle: matchedRole.title,
    fullName,
    email,
    phone,
    portfolioUrl,
    experience: experience || matchedRole.experience,
    note,
  };

  const store = getApplicationsStore();
  store.unshift(application);
  if (store.length > 100) store.pop();

  return NextResponse.json(
    {
      ok: true,
      application,
      message: `Application received for ${matchedRole.title}.`,
    },
    { status: 201 }
  );
}
