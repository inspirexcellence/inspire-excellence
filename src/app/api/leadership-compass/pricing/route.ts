import { NextResponse } from 'next/server';
import { getLeadershipCompassPricing } from '@/lib/leadership-compass-pricing';

export const dynamic = 'force-dynamic';

export async function GET(request: Request) {
  const pricing = getLeadershipCompassPricing(request);
  return NextResponse.json(pricing, {
    status: 200,
    headers: {
      'Cache-Control': 'no-store, max-age=0',
    },
  });
}
