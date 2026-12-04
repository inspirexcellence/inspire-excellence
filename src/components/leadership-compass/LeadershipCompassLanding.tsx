'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { EnrollmentModal } from './EnrollmentModal';
import {
  ArrowRight,
  Target,
  Layers,
  TrendingUp,
  Power,
  User,
  Compass,
  Sprout,
  Users,
  Calendar,
  Rocket,
  Briefcase,
} from 'lucide-react';

const WHY_IT_MATTERS = [
  {
    icon: Target,
    title: 'Greater Clarity',
    description: 'On what truly matters and where you are headed',
    emphasis: null,
  },
  {
    icon: Layers,
    title: 'Stronger Leadership',
    description: 'In decisions, relationships and impact',
    emphasis: null,
  },
  {
    icon: TrendingUp,
    title: 'Intentional Execution',
    description: 'That turns vision into ',
    emphasis: 'meaningful progress',
  },
];

const WHATS_INSIDE = [
  {
    icon: Power,
    title: 'The Power Reset',
    description: "Reflect, take stock and create space for what's next.",
  },
  {
    icon: User,
    title: 'Identity & Personal Genius',
    description: 'Understand who you are and what you bring.',
  },
  {
    icon: Compass,
    title: 'Vision & Direction',
    description: 'Define what you want to create and why it matters.',
  },
  {
    icon: Sprout,
    title: 'Energy & Alignment',
    description: 'Recalibrate your focus, habits and priorities.',
  },
  {
    icon: Users,
    title: 'Leadership & Influence',
    description: 'Lead, empower and multiply your impact.',
  },
  {
    icon: Calendar,
    title: 'Quarterly Execution',
    description: 'Turn your vision into action, track and realign.',
  },
];

const WHO_ITS_FOR = [
  {
    icon: Rocket,
    title: 'Founders & Entrepreneurs',
  },
  {
    icon: Users,
    title: 'CEOs & Senior Executives',
  },
  {
    icon: Briefcase,
    title: 'Business Owners & Growth Leaders',
  },
];

export function LeadershipCompassLanding() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    let ctx: { revert: () => void } | undefined;

    const initAnimations = async () => {
      const gsap = (await import('gsap')).default;
      const { ScrollTrigger } = await import('gsap/ScrollTrigger');
      gsap.registerPlugin(ScrollTrigger);

      if (!pageRef.current) return;

      ctx = gsap.context(() => {
        gsap.fromTo(
          '.lc-why-item',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.lc-why-section',
              start: 'top 88%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.lc-inside-line',
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.75,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.lc-inside-section',
              start: 'top 88%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.lc-inside-card',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.07,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.lc-inside-grid',
              start: 'top 88%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.lc-who-item',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.lc-who-section',
              start: 'top 88%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.lc-closing-reveal',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.lc-closing-section',
              start: 'top 88%',
              once: true,
            },
          }
        );
      }, pageRef);
    };

    initAnimations();
    return () => ctx?.revert();
  }, []);

  return (
    <div ref={pageRef} className="bg-[#FAF6F0] text-[#3D3A33] overflow-hidden">
      {/* =========================================================
          1. HERO SECTION
      ========================================================= */}
      <section className="relative pt-7 pb-14 sm:pt-9 sm:pb-20 lg:pt-10 lg:pb-24 bg-[#FAF6F0] overflow-hidden">
        {/* Hero background image */}
        <Image
          src="/webpage/heroBg.png"
          alt="The Leadership Compass"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center pointer-events-none select-none"
        />
        {/* Subtle left-side readability gradient leaving the compass clear */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(250,246,240,0.45) 0%, rgba(250,246,240,0.15) 42%, transparent 62%)',
          }}
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          {/* Top Eyebrow Bar — symmetrical left & right alignment */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-10 sm:pb-12 lg:pb-14">
            <Link
              href="/"
              aria-label="Return to Inspire Excellence Home"
              className="inline-flex items-center gap-2.5 !text-[#33302A] hover:!text-[#846326] transition-colors duration-300"
            >
              <span className="w-6 h-[1px] bg-[#8C7A5B]" />
              <span className="font-sans text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase">
                Inspire Excellence
              </span>
            </Link>
            <span className="font-sans text-[11px] sm:text-xs font-medium tracking-[0.22em] text-[#33302A] uppercase">
              A Digital Leadership Experience
            </span>
          </div>

          {/* Hero Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 flex flex-col items-start">
              <span className="font-sans text-sm sm:text-[15px] font-medium tracking-[0.18em] text-[#3D3A33] uppercase mb-2">
                The
              </span>

              <h1 className="font-serif text-[3.4rem] sm:text-[4.5rem] lg:text-[5.25rem] font-normal !text-[#33302A] leading-[0.98] tracking-[-0.02em] mb-5">
                Leadership
                <br />
                Compass
              </h1>

              <p className="font-serif italic text-[1.4rem] sm:text-[1.7rem] lg:text-[1.85rem] text-[#8B6B2E] leading-[1.3] mb-5">
                Lead yourself. Align your vision.
                <br />
                Shape what comes next.
              </p>

              <p className="font-sans text-[15px] sm:text-[16.5px] text-[#3D3A33] leading-[1.6] max-w-[440px] mb-5">
                A guided digital experience that helps founders, entrepreneurs and
                senior leaders gain clarity, realign, and lead with greater
                intention.
              </p>

              {/* Launch Offer Price Callout */}
              <div className="mb-6">
                <div className="inline-flex flex-wrap items-baseline gap-2.5 mb-1.5">
                  <span className="font-sans text-sm sm:text-base text-[#787166] line-through">
                    ₹499
                  </span>
                  <span className="font-serif text-2xl sm:text-[1.75rem] font-semibold text-[#33302A]">
                    ₹299
                  </span>
                  <span className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8B6B2E] border border-[#8B6B2E]/35 bg-[#F5EFE6]/80 px-2.5 py-0.5 rounded-[2px]">
                    Launch Offer
                  </span>
                </div>
                <p className="font-sans text-xs sm:text-[13px] text-[#4F4B43] leading-relaxed max-w-[440px]">
                  Unlocks the <strong className="font-semibold text-[#33302A]">Foundations of Leadership</strong> modules. Optional{' '}
                  <strong className="font-semibold text-[#33302A]">Four Quarters</strong> execution module add-on available later at ₹49/month.
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setIsCheckoutOpen(true)}
                  className="group inline-flex items-center gap-3 bg-[#846326] hover:bg-[#6E521E] text-[#FAF7F2] px-7 py-3.5 rounded-[3px] font-sans text-xs font-medium tracking-[0.16em] uppercase transition-all duration-300 shadow-[0_6px_20px_rgba(132,99,38,0.22)] hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(132,99,38,0.28)] cursor-pointer"
                >
                  <span>Access The Leadership Compass</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. WHY IT MATTERS
      ========================================================= */}
      <section className="lc-why-section py-11 sm:py-14 bg-[#F5EFE6] border-t border-[#E6DFD3]">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Heading */}
            <div className="lc-why-item lg:col-span-3 flex flex-col items-start">
              <h2 className="font-serif text-3xl sm:text-[2.25rem] !text-[#33302A] leading-[1.12] font-normal">
                Why it
                <br />
                Matters
              </h2>
              <div className="w-10 h-[1.5px] bg-[#846326] mt-3.5" />
            </div>

            {/* Vertical Divider */}
            <div className="hidden lg:flex lg:col-span-1 justify-center">
              <div className="w-px h-24 bg-[#DFD6C7]" />
            </div>

            {/* 3 Pillars */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-7 lg:gap-10">
              {WHY_IT_MATTERS.map((item) => {
                const IconComponent = item.icon;
                return (
                  <div
                    key={item.title}
                    className="lc-why-item group flex flex-col items-start"
                  >
                    <div className="mb-3 transition-transform duration-300 group-hover:-translate-y-0.5">
                      <IconComponent
                        className="w-6 h-6 text-[#8B6B2E] stroke-[1.4]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-sans text-[15px] sm:text-base font-semibold !text-[#33302A] mb-1 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="font-sans text-[13.5px] sm:text-sm text-[#4F4B43] leading-relaxed">
                      {item.description}
                      {item.emphasis && (
                        <strong className="font-semibold text-[#33302A]">
                          {item.emphasis}
                        </strong>
                      )}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          3. WHAT'S INSIDE
      ========================================================= */}
      <section
        id="whats-inside"
        className="lc-inside-section py-12 sm:py-16 bg-[#FAF6F0] border-t border-[#E6DFD3]"
      >
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          {/* Centered Header with Flanking Lines */}
          <div className="flex items-center justify-center gap-4 sm:gap-7 mb-10">
            <div className="lc-inside-line origin-right h-px w-14 sm:w-28 bg-[#8B6B2E]/40" />
            <span className="font-sans text-xs font-semibold tracking-[0.26em] text-[#4F4B43] uppercase whitespace-nowrap">
              What&apos;s Inside
            </span>
            <div className="lc-inside-line origin-left h-px w-14 sm:w-28 bg-[#8B6B2E]/40" />
          </div>

          {/* 6-Column Grid with Fine Dividers */}
          <div className="lc-inside-grid grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y sm:divide-y-0 lg:divide-x divide-[#E6DFD3]">
            {WHATS_INSIDE.map((module) => {
              const IconComponent = module.icon;
              return (
                <div
                  key={module.title}
                  className="lc-inside-card group relative flex flex-col items-center text-center px-4 py-5 lg:py-2 transition-colors duration-300 hover:bg-[#F5EFE6]/60 rounded-sm"
                >
                  <div className="mb-3 transition-transform duration-300 group-hover:-translate-y-0.5">
                    <IconComponent
                      className="w-6 h-6 text-[#8B6B2E] stroke-[1.4]"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-sans text-[14px] font-semibold !text-[#33302A] leading-snug mb-1.5 min-h-[2.25rem] flex items-center justify-center">
                    {module.title}
                  </h3>

                  <p className="font-sans text-[12.5px] sm:text-[13px] text-[#4F4B43] leading-relaxed">
                    {module.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================
          4. WHO IT'S FOR
      ========================================================= */}
      <section className="lc-who-section py-11 sm:py-14 bg-[#F5EFE6] border-t border-[#E6DFD3]">
        <div className="w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center">
            {/* Left Heading */}
            <div className="lc-who-item lg:col-span-3 flex flex-col items-start">
              <h2 className="font-serif text-3xl sm:text-[2.25rem] !text-[#33302A] leading-[1.12] font-normal">
                Who It&apos;s For
              </h2>
              <div className="w-10 h-[1.5px] bg-[#846326] mt-3.5" />
            </div>

            {/* 3 Audience Columns */}
            <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#DFD6C7]">
              {WHO_ITS_FOR.map((audience) => {
                const IconComponent = audience.icon;
                return (
                  <div
                    key={audience.title}
                    className="lc-who-item group flex flex-col items-center text-center px-5 py-4 sm:py-2"
                  >
                    <div className="mb-3 transition-transform duration-300 group-hover:-translate-y-0.5">
                      <IconComponent
                        className="w-6 h-6 text-[#8B6B2E] stroke-[1.4]"
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="font-sans text-[14.5px] sm:text-[15px] font-semibold !text-[#33302A] leading-snug max-w-[180px]">
                      {audience.title}
                    </h3>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          5. CLOSING STATEMENT & HORIZON CTA
      ========================================================= */}
      <section className="lc-closing-section relative pt-16 pb-24 sm:pt-20 sm:pb-28 bg-[#FAF6F0] border-t border-[#E6DFD3] overflow-hidden">
        {/* Bottom horizon background image */}
        <Image
          src="/webpage/bottomSection.png"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-bottom pointer-events-none select-none"
        />
        {/* Soft top fade so the horizon image blends seamlessly and keeps text crisp */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(250,246,240,0.85) 0%, rgba(250,246,240,0.35) 38%, transparent 78%)',
          }}
        />

        <div className="relative z-10 w-full max-w-3xl mx-auto px-6 sm:px-8 text-center">
          <h2 className="lc-closing-reveal font-serif italic text-3xl sm:text-4xl lg:text-[2.6rem] !text-[#33302A] leading-[1.25] font-normal mb-5">
            A more intentional, aligned and impactful
            <br className="hidden sm:inline" /> you as a leader.
          </h2>

          <div className="lc-closing-reveal mb-6">
            <div className="inline-flex items-baseline justify-center gap-2.5 mb-1">
              <span className="font-sans text-sm text-[#787166] line-through">₹499</span>
              <span className="font-serif text-2xl font-semibold text-[#33302A]">₹299</span>
              <span className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8B6B2E]">
                — Launch Offer
              </span>
            </div>
            <p className="font-sans text-xs sm:text-[13px] text-[#4F4B43] max-w-lg mx-auto">
              Includes the <strong className="font-semibold text-[#33302A]">Foundations of Leadership</strong> modules · Optional <strong className="font-semibold text-[#33302A]">Four Quarters</strong> module add-on at ₹49/month later.
            </p>
          </div>

          <div className="lc-closing-reveal">
            <button
              type="button"
              onClick={() => setIsCheckoutOpen(true)}
              className="group inline-flex items-center gap-3 bg-[#846326] hover:bg-[#6E521E] text-[#FAF7F2] px-8 py-3.5 rounded-[3px] font-sans text-xs font-medium tracking-[0.16em] uppercase transition-all duration-300 shadow-[0_8px_24px_rgba(132,99,38,0.22)] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(132,99,38,0.28)] cursor-pointer"
            >
              <span>Start Your Journey</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </section>

      <EnrollmentModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </div>
  );
}
