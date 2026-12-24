'use client';

import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ArrowRight, Loader2, ShieldCheck } from 'lucide-react';
import { trackEvent } from '@/lib/analytics';

export const LC_ENROLLMENT_STORAGE_KEY = 'lc_enrollment_success';

export interface StoredEnrollmentSuccess {
  activationUrl: string;
  paymentId: string;
  amount: number;
  currency: string;
  email: string;
  name: string;
}

declare global {
  interface Window {
    fbq?: (
      command: string,
      eventName: string,
      params?: Record<string, unknown>,
      options?: { eventID?: string }
    ) => void;
  }
}

export function ThankYouClient() {
  const [enrollment, setEnrollment] = useState<StoredEnrollmentSuccess | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [countdown, setCountdown] = useState(8);
  const trackedRef = useRef(false);

  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(LC_ENROLLMENT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as StoredEnrollmentSuccess;
        if (parsed?.activationUrl) {
          setEnrollment(parsed);
        }
        sessionStorage.removeItem(LC_ENROLLMENT_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Fire Purchase events (Meta Pixel deduplicated with CAPI + GA4) when enrollment is present
  useEffect(() => {
    if (!enrollment || trackedRef.current) return;
    trackedRef.current = true;

    trackEvent('purchase', {
      transaction_id: enrollment.paymentId,
      value: enrollment.amount,
      currency: enrollment.currency,
      items: [
        {
          item_name: 'The Leadership Compass (Launch Offer)',
          price: enrollment.amount,
          quantity: 1,
        },
      ],
    });

    const fireMetaPurchase = () => {
      if (typeof window.fbq === 'function') {
        window.fbq(
          'track',
          'Purchase',
          {
            value: enrollment.amount,
            currency: enrollment.currency,
            content_name: 'The Leadership Compass (Launch Offer)',
            content_type: 'product',
          },
          { eventID: enrollment.paymentId }
        );
        return true;
      }
      return false;
    };

    if (!fireMetaPurchase()) {
      const retryInterval = setInterval(() => {
        if (fireMetaPurchase()) {
          clearInterval(retryInterval);
        }
      }, 150);
      const stopRetry = setTimeout(() => clearInterval(retryInterval), 2500);
      return () => {
        clearInterval(retryInterval);
        clearTimeout(stopRetry);
      };
    }
  }, [enrollment]);

  const targetUrl = enrollment?.activationUrl || 'https://evolvelab.online';

  // 8-second countdown before redirecting into EvolveLab
  useEffect(() => {
    if (!isLoaded) return;

    if (countdown <= 0) {
      window.location.href = targetUrl;
      return;
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [isLoaded, countdown, targetUrl]);

  return (
    <main className="min-h-screen bg-gradient-to-br from-[#F4F7F4] via-[#EBF2EC] to-[#E1ECE3] flex items-center justify-center px-4 pt-28 pb-16">
      <div className="w-full max-w-lg bg-white border border-[#C6D8CB] rounded-[10px] shadow-[0_24px_60px_rgba(13,59,40,0.14)] overflow-hidden">
        {/* Deep Forest Emerald Header Banner */}
        <div className="bg-gradient-to-br from-[#0D3B28] via-[#114A32] to-[#092B1D] px-7 sm:px-10 pt-9 pb-8 text-center text-[#FAF8F3]">
          <div className="w-14 h-14 rounded-full bg-[#D4B56A]/20 border border-[#D4B56A]/60 flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="w-7 h-7 text-[#D4B56A]" aria-hidden="true" />
          </div>

          <span className="inline-block font-sans text-[11px] font-bold tracking-[0.22em] uppercase text-[#D4B56A] mb-2">
            Thank You · Enrollment Confirmed
          </span>

          <h1 className="font-serif text-3xl sm:text-4xl font-normal !text-[#FAF8F3] leading-tight">
            Welcome to The Leadership Compass
          </h1>
        </div>

        <div className="p-7 sm:p-9 text-center">
          <p className="font-sans text-sm sm:text-[15px] text-[#35473C] leading-relaxed mb-6">
            Thank you{enrollment?.name ? `, ${enrollment.name}` : ''}. Your
            enrollment is confirmed and your EvolveLab portal is ready.
          </p>

          {enrollment && (
            <div className="bg-[#F4F8F5] border border-[#D5E3D9] rounded-[6px] px-4 py-3.5 text-left space-y-1.5 mb-6 font-sans text-xs text-[#35473C]">
              <div className="flex justify-between gap-3">
                <span>Account Email</span>
                <span className="font-semibold text-[#0D3B28] truncate">
                  {enrollment.email}
                </span>
              </div>
              <div className="flex justify-between gap-3">
                <span>Payment ID</span>
                <span className="font-mono font-semibold text-[#0D3B28]">
                  {enrollment.paymentId}
                </span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-center gap-2 font-sans text-xs font-medium text-[#0D3B28] mb-5">
            <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0D3B28]" />
            <span>
              Redirecting you to EvolveLab in{' '}
              <strong>{Math.max(countdown, 0)}s</strong>...
            </span>
          </div>

          <a
            href={targetUrl}
            className="group w-full inline-flex items-center justify-center gap-2.5 bg-[#0D3B28] hover:bg-[#092B1D] text-[#FAF8F3] px-6 py-3.5 rounded-[4px] font-sans text-xs font-semibold tracking-[0.16em] uppercase transition-all duration-300 shadow-[0_8px_22px_rgba(13,59,40,0.25)]"
          >
            <span>Enter EvolveLab Now</span>
            <ArrowRight className="w-4 h-4 text-[#D4B56A] transition-transform duration-300 group-hover:translate-x-1" />
          </a>

          <div className="flex items-center justify-center gap-1.5 mt-4 font-sans text-[11px] text-[#556B5D]">
            <ShieldCheck className="w-3.5 h-3.5 text-[#0D3B28]" aria-hidden="true" />
            <span>Secure sign-in to EvolveLab</span>
          </div>
        </div>
      </div>
    </main>
  );
}
