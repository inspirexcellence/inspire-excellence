import crypto from 'node:crypto';

interface MetaCapiEventParams {
  request: Request;
  eventName: 'InitiateCheckout' | 'Purchase';
  eventId: string;
  email: string;
  phone: string;
  name: string;
  value: number;
  currency: string;
}

function sha256(value: string): string {
  return crypto.createHash('sha256').update(value).digest('hex');
}

function parseCookie(cookieHeader: string | null, name: string): string | undefined {
  if (!cookieHeader) return undefined;
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
  return match ? decodeURIComponent(match[1]) : undefined;
}

/**
 * Sends a server-side event to Meta Conversions API (CAPI) for /leadershipcompass.
 * Never throws so payment/enrollment flows are never blocked by analytics errors.
 */
export async function sendMetaCapiEvent({
  request,
  eventName,
  eventId,
  email,
  phone,
  name,
  value,
  currency,
}: MetaCapiEventParams): Promise<void> {
  const pixelId = (process.env.META_PIXEL_ID || '3270002419860322').trim();
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN?.trim();

  if (!pixelId || !accessToken) {
    return;
  }

  try {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.replace(/\D/g, '');
    const nameParts = name.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const firstName = nameParts[0];
    const lastName = nameParts.length > 1 ? nameParts[nameParts.length - 1] : undefined;

    const forwardedFor = request.headers.get('x-forwarded-for');
    const clientIp =
      forwardedFor?.split(',')[0]?.trim() ||
      request.headers.get('x-real-ip')?.trim() ||
      undefined;
    const userAgent = request.headers.get('user-agent') || undefined;
    const cookieHeader = request.headers.get('cookie');
    const fbp = parseCookie(cookieHeader, '_fbp');
    const fbc = parseCookie(cookieHeader, '_fbc');
    const eventSourceUrl =
      request.headers.get('referer') || 'https://www.inspirexcellence.org/leadershipcompass';

    const userData: Record<string, unknown> = {};
    if (cleanEmail) userData.em = [sha256(cleanEmail)];
    if (cleanPhone) userData.ph = [sha256(cleanPhone)];
    if (firstName) userData.fn = [sha256(firstName)];
    if (lastName) userData.ln = [sha256(lastName)];
    if (clientIp) userData.client_ip_address = clientIp;
    if (userAgent) userData.client_user_agent = userAgent;
    if (fbp) userData.fbp = fbp;
    if (fbc) userData.fbc = fbc;

    const payload = {
      data: [
        {
          event_name: eventName,
          event_time: Math.floor(Date.now() / 1000),
          event_id: eventId,
          action_source: 'website',
          event_source_url: eventSourceUrl,
          user_data: userData,
          custom_data: {
            currency: currency.toUpperCase(),
            value,
            content_name: 'The Leadership Compass (Launch Offer)',
            content_type: 'product',
          },
        },
      ],
    };

    const res = await fetch(
      `https://graph.facebook.com/v21.0/${encodeURIComponent(pixelId)}/events?access_token=${encodeURIComponent(accessToken)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      }
    );

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      console.warn('[META_CAPI_WARNING]', { eventName, status: res.status, errBody });
    }
  } catch (err) {
    console.warn('[META_CAPI_ERROR]', {
      eventName,
      error: err instanceof Error ? err.message : String(err),
    });
  }
}
