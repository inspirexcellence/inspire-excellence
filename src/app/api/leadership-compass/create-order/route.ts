import { NextResponse } from 'next/server';
import { getLeadershipCompassPricing } from '@/lib/leadership-compass-pricing';
import { sendMetaCapiEvent } from '@/lib/meta-capi';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';

    if (!name || name.length < 2) {
      return NextResponse.json(
        { success: false, message: 'Please enter your full name.' },
        { status: 400 }
      );
    }

    if (!email || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email address.' },
        { status: 400 }
      );
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (!phone || digitsOnly.length < 7 || digitsOnly.length > 15) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid phone number.' },
        { status: 400 }
      );
    }

    const keyId = process.env.RAZORPAY_KEY_ID?.trim();
    const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();

    if (!keyId || !keySecret) {
      console.error('[LEADERSHIP_COMPASS_ORDER] Missing RAZORPAY_KEY_ID or RAZORPAY_KEY_SECRET');
      return NextResponse.json(
        {
          success: false,
          message: 'Payment gateway is not configured yet. Please contact support.',
        },
        { status: 500 }
      );
    }

    // Determine currency & amount strictly on the server from x-vercel-ip-country.
    // Never trust client-sent price or currency.
    const pricing = getLeadershipCompassPricing(request);
    const amountSubunits = pricing.amount;
    const currency = pricing.currency;

    const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString('base64');

    const rzpRes = await fetch('https://api.razorpay.com/v1/orders', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Basic ${authHeader}`,
      },
      body: JSON.stringify({
        amount: amountSubunits,
        currency,
        receipt: `lc_${Date.now()}`,
        notes: {
          plan: 'The Leadership Compass (Launch Offer)',
          country: pricing.country,
          name,
          email,
          phone,
        },
      }),
    });

    const rzpData = await rzpRes.json();

    if (!rzpRes.ok || !rzpData?.id) {
      const rzpErrorDesc = rzpData?.error?.description || rzpData?.error?.code || '';
      console.error('[LEADERSHIP_COMPASS_ORDER] Razorpay order creation failed:', {
        status: rzpRes.status,
        error: rzpData?.error || rzpData,
      });
      return NextResponse.json(
        {
          success: false,
          message: rzpErrorDesc
            ? `Unable to initiate payment checkout: ${rzpErrorDesc}`
            : 'Unable to initiate payment checkout. Please try again.',
        },
        { status: 502 }
      );
    }

    // Fire server-side Meta CAPI InitiateCheckout (non-blocking)
    void sendMetaCapiEvent({
      request,
      eventName: 'InitiateCheckout',
      eventId: rzpData.id,
      email,
      phone,
      name,
      value: Math.round(rzpData.amount / 100),
      currency: rzpData.currency,
    });

    return NextResponse.json(
      {
        success: true,
        keyId,
        orderId: rzpData.id,
        amount: rzpData.amount,
        currency: rzpData.currency,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error('[LEADERSHIP_COMPASS_ORDER_ERROR]', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create payment order.' },
      { status: 500 }
    );
  }
}
