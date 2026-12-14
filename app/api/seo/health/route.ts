import { NextResponse } from 'next/server';
import { runSeoHealthAudit } from '@/lib/seo-audit';

export async function GET() {
  const report = runSeoHealthAudit();
  return NextResponse.json(report, {
    status: 200,
    headers: {
      'Cache-Control': 'no-store',
      'X-Robots-Tag': 'noindex, nofollow',
    },
  });
}
