import { NextResponse } from 'next/server';
import crypto from 'node:crypto';
import { getLeadershipCompassPricing } from '@/lib/leadership-compass-pricing';
import { sendMetaCapiEvent } from '@/lib/meta-capi';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const razorpay_order_id =
      typeof body?.razorpay_order_id === 'string' ? body.razorpay_order_id.trim() : '';
    const razorpay_payment_id =
      typeof body?.razorpay_payment_id === 'string' ? body.razorpay_payment_id.trim() : '';
    const razorpay_signature =
      typeof body?.razorpay_signature === 'string' ? body.razorpay_signature.trim() : '';
    const name = typeof body?.name === 'string' ? body.name.trim() : '';
    const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : '';
    const phone = typeof body?.phone === 'string' ? body.phone.trim() : '';
    const amountSubunits = typeof body?.amount === 'number' ? body.amount : 0;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { success: false, message: 'Missing payment verification details.' },
        { status: 400 }
      );
    }

    if (!name || !email || !EMAIL_REGEX.test(email) || !phone) {
      return NextResponse.json(
        { success: false, message: 'Missing required learner details.' },
        { status: 400 }
      );
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET?.trim();
    if (!keySecret) {
      console.error('[LEADERSHIP_COMPASS_VERIFY] Missing RAZORPAY_KEY_SECRET');
      return NextResponse.json(
        { success: false, message: 'Server payment configuration error.' },
        { status: 500 }
      );
    }

    // 1. Server-side HMAC-SHA256 signature verification
    const expectedSignature = crypto
      .createHmac('sha256', keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest('hex');

    const sigBuffer = Buffer.from(razorpay_signature, 'utf8');
    const expectedBuffer = Buffer.from(expectedSignature, 'utf8');

    const isSignatureValid =
      sigBuffer.length === expectedBuffer.length &&
      crypto.timingSafeEqual(sigBuffer, expectedBuffer);

    if (!isSignatureValid) {
      console.warn('[LEADERSHIP_COMPASS_VERIFY] Invalid Razorpay signature', {
        razorpay_order_id,
        razorpay_payment_id,
        email,
      });
      return NextResponse.json(
        {
          success: false,
          message: 'Payment verification failed. Please contact support if you were charged.',
        },
        { status: 400 }
      );
    }

    // Payment is verified on the server. From this point onward, never tell the user to pay again.
    const evolvApiUrl = (process.env.EVOLVELAB_API_URL || '').trim().replace(/\/+$/, '');
    const webhookSecret = process.env.EVOLVELAB_WEBHOOK_SECRET?.trim();
    const keyId = process.env.RAZORPAY_KEY_ID?.trim();
    const serverPricing = getLeadershipCompassPricing(request);

    // Resolve the actual paid amount & currency from Razorpay when possible
    let paidSubunits = amountSubunits > 0 ? amountSubunits : serverPricing.amount;
    let paidCurrency: string = serverPricing.currency;

    if (keyId) {
      try {
        const authHeader = Buffer.from(`${keyId}:${keySecret}`).toString('base64');
        const paymentRes = await fetch(
          `https://api.razorpay.com/v1/payments/${encodeURIComponent(razorpay_payment_id)}`,
          {
            method: 'GET',
            headers: {
              Authorization: `Basic ${authHeader}`,
            },
          }
        );
        if (paymentRes.ok) {
          const paymentData = await paymentRes.json();
          if (typeof paymentData?.amount === 'number' && paymentData.amount > 0) {
            paidSubunits = paymentData.amount;
          }
          if (typeof paymentData?.currency === 'string' && paymentData.currency.trim()) {
            paidCurrency = paymentData.currency.trim().toUpperCase();
          }
        }
      } catch (err) {
        console.warn('[LEADERSHIP_COMPASS_VERIFY] Could not fetch Razorpay payment details, using server pricing', err);
      }
    }

    const amountMajor = Math.round(paidSubunits / 100);

    // Fire server-side Meta CAPI Purchase event (non-blocking, deduplicated via payment_id)
    void sendMetaCapiEvent({
      request,
      eventName: 'Purchase',
      eventId: razorpay_payment_id,
      email,
      phone,
      name,
      value: amountMajor,
      currency: paidCurrency,
    });

    if (!evolvApiUrl || !webhookSecret) {
      console.error('[LEADERSHIP_COMPASS_ENROLL_PENDING] Missing EVOLVELAB_API_URL or EVOLVELAB_WEBHOOK_SECRET', {
        timestamp: new Date().toISOString(),
        paymentId: razorpay_payment_id,
        orderId: razorpay_order_id,
        name,
        email,
        phone,
        amount: amountMajor,
        currency: paidCurrency,
      });

      return NextResponse.json(
        {
          success: false,
          paymentSucceeded: true,
          paymentId: razorpay_payment_id,
          message:
            'Your payment succeeded, and our team is finalizing your EvolveLab access. Please check your email shortly or contact admin@inspirexcellence.org.',
        },
        { status: 502 }
      );
    }

    // 2. Call EvolveLab Server-to-Server Enrollment Webhook
    try {
      const enrollRes = await fetch(`${evolvApiUrl}/api/payments/webhook/enrollment`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-webhook-secret': webhookSecret,
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          payment_id: razorpay_payment_id,
          plan: 'The Leadership Compass (Launch Offer)',
          amount: amountMajor,
          currency: paidCurrency,
        }),
      });

      const enrollData = await enrollRes.json().catch(() => null);

      if (!enrollRes.ok || !enrollData?.success || !enrollData?.activationUrl) {
        console.error('[LEADERSHIP_COMPASS_ENROLL_FAILED]', {
          timestamp: new Date().toISOString(),
          status: enrollRes.status,
          response: enrollData,
          paymentId: razorpay_payment_id,
          orderId: razorpay_order_id,
          name,
          email,
          phone,
          amount: amountMajor,
        });

        return NextResponse.json(
          {
            success: false,
            paymentSucceeded: true,
            paymentId: razorpay_payment_id,
            message:
              'Your payment succeeded, and we are finalizing your EvolveLab account. Please check your email shortly or contact admin@inspirexcellence.org with your Payment ID.',
          },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          success: true,
          userId: enrollData.userId,
          isNewUser: enrollData.isNewUser,
          activationUrl: enrollData.activationUrl,
        },
        { status: 200 }
      );
    } catch (webhookError) {
      console.error('[LEADERSHIP_COMPASS_WEBHOOK_ERROR]', {
        timestamp: new Date().toISOString(),
        error: webhookError instanceof Error ? webhookError.message : String(webhookError),
        paymentId: razorpay_payment_id,
        orderId: razorpay_order_id,
        name,
        email,
        phone,
        amount: amountMajor,
      });

      return NextResponse.json(
        {
          success: false,
          paymentSucceeded: true,
          paymentId: razorpay_payment_id,
          message:
            'Your payment succeeded, and we are finalizing your EvolveLab account. Please check your email shortly or contact admin@inspirexcellence.org with your Payment ID.',
        },
        { status: 502 }
      );
    }
  } catch (error) {
    console.error('[LEADERSHIP_COMPASS_VERIFY_ERROR]', error);
    return NextResponse.json(
      { success: false, message: 'Unable to verify payment right now.' },
      { status: 500 }
    );
  }
}
