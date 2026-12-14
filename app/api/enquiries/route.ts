import { NextRequest, NextResponse } from 'next/server';
import type { CampaignEnquiry } from '@/lib/types';
import {
  cleanText,
  generateReferenceId,
  getEnquiriesStore,
  isValidEmail,
} from '@/lib/validation';

export async function GET() {
  const store = getEnquiriesStore();
  return NextResponse.json({
    enquiries: store.slice(0, 20),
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

  const brandName = cleanText(body.brandName, 100);
  const contactName = cleanText(body.contactName, 100);
  const email = cleanText(body.email, 160);
  const phone = cleanText(body.phone, 30);
  const budget = cleanText(body.budget, 60);
  const timeline = cleanText(body.timeline, 60);
  const goal = cleanText(body.goal, 120);
  const notes = cleanText(body.notes, 1500);

  const services = Array.isArray(body.services)
    ? body.services
        .map((s) => cleanText(s, 60))
        .filter(Boolean)
        .slice(0, 6)
    : [];

  const shortlistedCreators = Array.isArray(body.shortlistedCreators)
    ? body.shortlistedCreators
        .map((c) => cleanText(c, 80))
        .filter(Boolean)
        .slice(0, 20)
    : [];

  if (!brandName || brandName.length < 2) {
    return NextResponse.json(
      { error: 'Please enter your brand or company name.' },
      { status: 400 }
    );
  }

  if (!contactName || contactName.length < 2) {
    return NextResponse.json(
      { error: 'Please enter your name.' },
      { status: 400 }
    );
  }

  if (!email || !isValidEmail(email)) {
    return NextResponse.json(
      { error: 'Please provide a valid work email address.' },
      { status: 400 }
    );
  }

  const enquiry: CampaignEnquiry = {
    id: generateReferenceId('CMP'),
    createdAt: new Date().toISOString(),
    brandName,
    contactName,
    email,
    phone,
    services: services.length > 0 ? services : ['Influencer Marketing'],
    budget: budget || '₹3L – ₹8L',
    timeline: timeline || 'Within 2 weeks',
    goal: goal || 'Brand awareness',
    shortlistedCreators,
    notes,
  };

  const store = getEnquiriesStore();
  store.unshift(enquiry);
  if (store.length > 100) store.pop();

  return NextResponse.json(
    {
      ok: true,
      enquiry,
      message: 'Campaign brief submitted. Our Delhi team will reply within 24 hours.',
    },
    { status: 201 }
  );
}
