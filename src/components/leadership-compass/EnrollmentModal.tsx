'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { X, ArrowRight, Loader2, CheckCircle2, AlertCircle, Lock } from 'lucide-react';
import { LC_ENROLLMENT_STORAGE_KEY } from './ThankYouClient';
import {
  DEFAULT_INR_PRICING,
  type LeadershipCompassPricing,
} from '@/lib/leadership-compass-pricing';

interface EnrollmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  pricing?: LeadershipCompassPricing;
}

type CheckoutStatus =
  | 'idle'
  | 'creating_order'
  | 'checkout_open'
  | 'verifying'
  | 'redirecting'
  | 'payment_succeeded_fallback';

interface RazorpayPaymentResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayOptions {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill: {
    name: string;
    email: string;
    contact: string;
  };
  notes: {
    plan: string;
    name: string;
    email: string;
    phone: string;
  };
  theme: {
    color: string;
  };
  modal?: {
    ondismiss?: () => void;
  };
  handler: (response: RazorpayPaymentResponse) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => {
      open: () => void;
      on: (event: string, callback: (resp: { error?: { description?: string } }) => void) => void;
    };
    fbq?: (
      command: string,
      eventName: string,
      params?: Record<string, unknown>,
      options?: { eventID?: string }
    ) => void;
  }
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function loadRazorpayScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (typeof window === 'undefined') {
      resolve(false);
      return;
    }
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export function EnrollmentModal({
  isOpen,
  onClose,
  pricing = DEFAULT_INR_PRICING,
}: EnrollmentModalProps) {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<CheckoutStatus>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [fallbackPaymentId, setFallbackPaymentId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && status === 'idle') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, status]);

  if (!isOpen) return null;

  const isBusy =
    status === 'creating_order' ||
    status === 'checkout_open' ||
    status === 'verifying' ||
    status === 'redirecting';

  const validateForm = (): string | null => {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (!trimmedName || trimmedName.length < 2) {
      return 'Please enter your full name.';
    }
    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      return 'Please enter a valid email address.';
    }
    if (!phone.trim() || digitsOnly.length < 7 || digitsOnly.length > 15) {
      return 'Please enter a valid phone number.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    const validationError = validateForm();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim().toLowerCase();
    const cleanPhone = phone.trim();

    setStatus('creating_order');

    try {
      const sdkLoaded = await loadRazorpayScript();
      if (!sdkLoaded || !window.Razorpay) {
        setStatus('idle');
        setErrorMsg('Unable to load payment gateway. Please check your connection and try again.');
        return;
      }

      const orderRes = await fetch('/api/leadership-compass/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
        }),
      });

      const orderData = await orderRes.json();

      if (!orderRes.ok || !orderData?.success) {
        setStatus('idle');
        setErrorMsg(orderData?.message || 'Unable to start checkout. Please try again.');
        return;
      }

      setStatus('checkout_open');

      if (typeof window.fbq === 'function') {
        window.fbq(
          'track',
          'InitiateCheckout',
          {
            value: Math.round(orderData.amount / 100),
            currency: orderData.currency,
            content_name: 'The Leadership Compass (Launch Offer)',
            content_type: 'product',
          },
          { eventID: orderData.orderId }
        );
      }

      const rzp = new window.Razorpay({
        key: orderData.keyId,
        amount: orderData.amount,
        currency: orderData.currency,
        name: 'Inspire Excellence',
        description: 'The Leadership Compass (Launch Offer) — The Inner Compass',
        order_id: orderData.orderId,
        prefill: {
          name: cleanName,
          email: cleanEmail,
          contact: cleanPhone,
        },
        notes: {
          plan: 'The Leadership Compass (Launch Offer)',
          name: cleanName,
          email: cleanEmail,
          phone: cleanPhone,
        },
        theme: {
          color: '#846326',
        },
        modal: {
          ondismiss: () => {
            setStatus((current) => (current === 'checkout_open' ? 'idle' : current));
          },
        },
        handler: async (paymentResponse: RazorpayPaymentResponse) => {
          setStatus('verifying');
          setErrorMsg(null);

          try {
            const verifyRes = await fetch('/api/leadership-compass/verify-and-enroll', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id: paymentResponse.razorpay_order_id,
                razorpay_payment_id: paymentResponse.razorpay_payment_id,
                razorpay_signature: paymentResponse.razorpay_signature,
                name: cleanName,
                email: cleanEmail,
                phone: cleanPhone,
                amount: orderData.amount,
              }),
            });

            const verifyData = await verifyRes.json();

            if (verifyRes.ok && verifyData?.success && verifyData?.activationUrl) {
              setStatus('redirecting');
              try {
                sessionStorage.setItem(
                  LC_ENROLLMENT_STORAGE_KEY,
                  JSON.stringify({
                    activationUrl: verifyData.activationUrl,
                    paymentId: paymentResponse.razorpay_payment_id,
                    amount: Math.round(orderData.amount / 100),
                    currency: orderData.currency,
                    email: cleanEmail,
                    name: cleanName,
                  })
                );
                router.push('/leadershipcompass/thank-you');
              } catch {
                window.location.href = verifyData.activationUrl;
              }
              return;
            }

            if (verifyData?.paymentSucceeded) {
              setFallbackPaymentId(verifyData.paymentId || paymentResponse.razorpay_payment_id);
              setStatus('payment_succeeded_fallback');
              setErrorMsg(
                verifyData?.message ||
                  'Your payment succeeded, and we are finalizing your EvolveLab access. Please check your email or contact admin@inspirexcellence.org.'
              );
              return;
            }

            setStatus('idle');
            setErrorMsg(
              verifyData?.message ||
                'Payment verification failed. Please contact admin@inspirexcellence.org if you were charged.'
            );
          } catch {
            setFallbackPaymentId(paymentResponse.razorpay_payment_id);
            setStatus('payment_succeeded_fallback');
            setErrorMsg(
              'Your payment succeeded, and we are finalizing your EvolveLab access. Please check your email shortly or contact admin@inspirexcellence.org.'
            );
          }
        },
      });

      rzp.on('payment.failed', (resp) => {
        setStatus('idle');
        setErrorMsg(
          resp?.error?.description || 'Payment failed or was cancelled. Please try again.'
        );
      });

      rzp.open();
    } catch {
      setStatus('idle');
      setErrorMsg('Something went wrong while initiating checkout. Please try again.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#23201B]/65 backdrop-blur-xs px-4 py-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lc-checkout-title"
    >
      <div className="relative w-full max-w-lg bg-[#FAF6F0] border border-[#E2D8C8] rounded-[4px] shadow-[0_24px_60px_rgba(35,32,27,0.28)] overflow-hidden">
        {/* Top Accent Strip */}
        <div className="h-1 w-full bg-[#846326]" />

        {/* Close Button */}
        {!isBusy && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="absolute top-4 right-4 p-1.5 text-[#4F4B43] hover:text-[#33302A] transition-colors rounded-sm"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        <div className="p-6 sm:p-8">
          <span className="font-sans text-[11px] font-semibold tracking-[0.22em] text-[#8B6B2E] uppercase block mb-2">
            Inspire Excellence × EvolveLab
          </span>
          <h2
            id="lc-checkout-title"
            className="font-serif text-3xl sm:text-[2.1rem] !text-[#33302A] leading-tight font-normal mb-2"
          >
            Access The Leadership Compass
          </h2>
          <p className="font-sans text-sm text-[#4F4B43] leading-relaxed mb-4">
            Enter your details below to complete enrollment. Your EvolveLab account
            will be created automatically upon payment.
          </p>

          {/* Launch Offer Summary Box */}
          <div className="bg-[#F5EFE6] border border-[#E2D8C8] rounded-[3px] px-4 py-3 mb-5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-1">
              <span className="font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[#33302A]">
                The Inner Compass
              </span>
              <div className="inline-flex items-baseline gap-2">
                <span className="font-sans text-xs text-[#787166] line-through">{pricing.compareAt}</span>
                <span className="font-serif text-xl font-semibold text-[#33302A]">{pricing.display}</span>
                <span className="font-sans text-[10px] font-semibold tracking-[0.14em] uppercase text-[#8B6B2E]">
                  Launch Offer
                </span>
              </div>
            </div>
            <p className="font-sans text-[11.5px] text-[#4F4B43] leading-relaxed">
              Unlocks all The Inner Compass modules. The{' '}
              <strong className="font-semibold text-[#33302A]">Four Quarters</strong>{' '}
              execution module is an optional <strong className="font-semibold text-[#33302A]">₹49/month</strong> add-on available later.
            </p>
          </div>

          {status === 'payment_succeeded_fallback' ? (
            <div className="bg-[#F5EFE6] border border-[#846326]/40 rounded-[3px] p-5 text-left space-y-3">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#846326] shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-sans text-sm font-semibold !text-[#33302A] mb-1">
                    Payment Received — Finalizing Your Access
                  </h3>
                  <p className="font-sans text-xs sm:text-[13px] text-[#4F4B43] leading-relaxed">
                    {errorMsg}
                  </p>
                  {fallbackPaymentId && (
                    <p className="font-sans text-xs text-[#33302A] mt-2">
                      Payment ID:{' '}
                      <span className="font-mono font-semibold">{fallbackPaymentId}</span>
                    </p>
                  )}
                </div>
              </div>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full bg-[#846326] hover:bg-[#6E521E] text-[#FAF7F2] py-3 rounded-[3px] font-sans text-xs font-medium tracking-[0.16em] uppercase transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label
                  htmlFor="lc-name"
                  className="block font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[#33302A] mb-1.5"
                >
                  Full Name <span className="text-[#846326]">*</span>
                </label>
                <input
                  id="lc-name"
                  type="text"
                  required
                  disabled={isBusy}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Aarav Sharma"
                  className="w-full bg-white border border-[#D8CFC0] focus:border-[#846326] focus:outline-none rounded-[3px] px-3.5 py-2.5 font-sans text-sm text-[#33302A] placeholder:text-[#9A9386] disabled:opacity-60"
                />
              </div>

              <div>
                <label
                  htmlFor="lc-email"
                  className="block font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[#33302A] mb-1.5"
                >
                  Email Address <span className="text-[#846326]">*</span>
                </label>
                <input
                  id="lc-email"
                  type="email"
                  required
                  disabled={isBusy}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-white border border-[#D8CFC0] focus:border-[#846326] focus:outline-none rounded-[3px] px-3.5 py-2.5 font-sans text-sm text-[#33302A] placeholder:text-[#9A9386] disabled:opacity-60"
                />
                <p className="font-sans text-[11px] text-[#6B655B] mt-1">
                  Used as your EvolveLab login email.
                </p>
              </div>

              <div>
                <label
                  htmlFor="lc-phone"
                  className="block font-sans text-xs font-semibold tracking-[0.12em] uppercase text-[#33302A] mb-1.5"
                >
                  Phone Number <span className="text-[#846326]">*</span>
                </label>
                <input
                  id="lc-phone"
                  type="tel"
                  required
                  disabled={isBusy}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full bg-white border border-[#D8CFC0] focus:border-[#846326] focus:outline-none rounded-[3px] px-3.5 py-2.5 font-sans text-sm text-[#33302A] placeholder:text-[#9A9386] disabled:opacity-60"
                />
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 bg-[#FDF2F0] border border-[#E07A5F]/40 text-[#9B3B24] rounded-[3px] px-3.5 py-2.5 font-sans text-xs leading-relaxed"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={isBusy}
                  className="w-full inline-flex items-center justify-center gap-2.5 bg-[#846326] hover:bg-[#6E521E] disabled:opacity-75 text-[#FAF7F2] px-6 py-3.5 rounded-[3px] font-sans text-xs font-medium tracking-[0.16em] uppercase transition-all duration-300 shadow-[0_6px_20px_rgba(132,99,38,0.22)] cursor-pointer disabled:cursor-not-allowed"
                >
                  {isBusy ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>
                        {status === 'creating_order' && 'Preparing Checkout...'}
                        {status === 'checkout_open' && 'Complete Payment...'}
                        {status === 'verifying' && 'Verifying & Creating Account...'}
                        {status === 'redirecting' && 'Redirecting to EvolveLab...'}
                      </span>
                    </>
                  ) : (
                    <>
                      <span>Pay {pricing.display} &amp; Proceed</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center justify-center gap-1.5 pt-1 text-[11px] font-sans text-[#6B655B]">
                <Lock className="w-3 h-3" />
                <span>Secured by Razorpay · Instant EvolveLab Activation</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
