import crypto from 'crypto';
import { NextRequest, NextResponse } from 'next/server';
import { getSiteUrl } from '@/lib/seo';

const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_URLS_PER_BATCH = 50;

function timingSafeEqualString(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

export async function GET() {
  const configured = Boolean(process.env.INDEXNOW_API_KEY?.trim());
  return NextResponse.json({
    enabled: configured,
    siteUrl: getSiteUrl(),
    endpoint: INDEXNOW_ENDPOINT,
    instructions: configured
      ? 'POST canonical site URLs with Authorization: Bearer <SEO_ADMIN_SECRET>.'
      : 'Set INDEXNOW_API_KEY and SEO_ADMIN_SECRET in environment variables and host /public/<INDEXNOW_API_KEY>.txt to enable automated IndexNow pings.',
  });
}

export async function POST(req: NextRequest) {
  const indexNowKey = process.env.INDEXNOW_API_KEY?.trim();
  const adminSecret = process.env.SEO_ADMIN_SECRET?.trim();

  if (!indexNowKey || !adminSecret) {
    return NextResponse.json(
      {
        error:
          'IndexNow is not configured. Set INDEXNOW_API_KEY and SEO_ADMIN_SECRET on the server.',
      },
      { status: 503 }
    );
  }

  const authHeader = req.headers.get('authorization') ?? '';
  const token = authHeader.startsWith('Bearer ')
    ? authHeader.slice(7).trim()
    : '';

  if (!token || !timingSafeEqualString(token, adminSecret)) {
    return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
  }

  let body: { urls?: unknown };
  try {
    body = (await req.json()) as { urls?: unknown };
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request body.' },
      { status: 400 }
    );
  }

  if (!Array.isArray(body.urls) || body.urls.length === 0) {
    return NextResponse.json(
      { error: 'Provide a non-empty "urls" array.' },
      { status: 400 }
    );
  }

  const siteOrigin = new URL(getSiteUrl()).origin;
  const siteHost = new URL(siteOrigin).host;

  // Strictly allow only canonical URLs belonging to our own configured site origin
  const validatedUrls: string[] = [];
  for (const item of body.urls.slice(0, MAX_URLS_PER_BATCH)) {
    if (typeof item !== 'string') continue;
    try {
      const parsed = new URL(item.startsWith('/') ? `${siteOrigin}${item}` : item);
      if (
        (parsed.protocol === 'https:' || parsed.protocol === 'http:') &&
        parsed.origin === siteOrigin &&
        !parsed.pathname.startsWith('/api/')
      ) {
        validatedUrls.push(parsed.toString());
      }
    } catch {
      // Skip malformed URLs
    }
  }

  if (validatedUrls.length === 0) {
    return NextResponse.json(
      { error: 'No valid indexable URLs matched the configured site origin.' },
      { status: 400 }
    );
  }

  const payload = {
    host: siteHost,
    key: indexNowKey,
    keyLocation: `${siteOrigin}/${indexNowKey}.txt`,
    urlList: Array.from(new Set(validatedUrls)),
  };

  try {
    const upstream = await fetch(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });

    return NextResponse.json(
      {
        ok: upstream.ok,
        status: upstream.status,
        submittedCount: payload.urlList.length,
        urls: payload.urlList,
      },
      { status: upstream.ok ? 200 : 502 }
    );
  } catch {
    return NextResponse.json(
      { error: 'Failed to reach IndexNow API.' },
      { status: 502 }
    );
  }
}
