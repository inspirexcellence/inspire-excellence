export interface LeadershipCompassPricing {
  country: string;
  currency: 'INR' | 'USD';
  /** Amount in smallest currency unit (paise for INR, cents for USD). */
  amount: number;
  display: string;
  compareAt: string;
}

export const DEFAULT_INR_PRICING: LeadershipCompassPricing = {
  country: 'IN',
  currency: 'INR',
  amount: 29900,
  display: '₹299',
  compareAt: '₹499',
};

function parsePositiveInt(raw: string | undefined, fallback: number): number {
  const num = Number(raw);
  return Number.isFinite(num) && num > 0 ? Math.round(num) : fallback;
}

function formatMajor(symbol: string, subunits: number): string {
  const major = subunits / 100;
  return Number.isInteger(major) ? `${symbol}${major}` : `${symbol}${major.toFixed(2)}`;
}

/**
 * Resolves Leadership Compass pricing strictly on the server using Vercel's
 * `x-vercel-ip-country` header. Missing / localhost requests default to `'IN'`.
 */
export function getLeadershipCompassPricing(request: Request): LeadershipCompassPricing {
  const rawCountry = request.headers.get('x-vercel-ip-country')?.trim().toUpperCase();
  const country = rawCountry || 'IN';

  if (country === 'IN') {
    const amount = parsePositiveInt(process.env.LEADERSHIP_COMPASS_AMOUNT, 29900);
    return {
      country: 'IN',
      currency: 'INR',
      amount,
      display: formatMajor('₹', amount),
      compareAt: '₹499',
    };
  }

  const usdAmount = parsePositiveInt(process.env.LEADERSHIP_COMPASS_USD_AMOUNT, 900);
  return {
    country,
    currency: 'USD',
    amount: usdAmount,
    display: formatMajor('$', usdAmount),
    compareAt: '$19',
  };
}
