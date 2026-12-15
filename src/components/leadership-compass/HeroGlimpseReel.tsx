'use client';

import React from 'react';
import {
  CheckCircle2,
  Play,
  BookOpen,
  FileText,
  Trophy,
  RefreshCw,
  Zap,
  Users,
  Heart,
  Sparkles,
  Lock,
} from 'lucide-react';

/* --------------------------------------------------------------------------
   Authentic Leadership Compass × EvolveLab UI Glimpse Cards
   Modeled after the live platform screenshots (Deep Forest #0D3B28 + Gold #D4B56A)
-------------------------------------------------------------------------- */

function MirrorOfGrowthCard() {
  return (
    <div className="bg-white border border-[#E6DFD3] rounded-[12px] p-3.5 shadow-[0_14px_34px_rgba(13,59,40,0.1)]">
      <div className="bg-[#0D3B28] rounded-[8px] px-3 py-2.5 mb-2.5 text-[#FAF8F3] flex items-center justify-between gap-2">
        <div>
          <p className="font-serif text-[14px] font-semibold leading-tight">
            The Mirror of Growth
          </p>
          <p className="font-sans text-[8.5px] text-[#FAF8F3]/75 mt-0.5">
            Rate each leadership attribute (1–10)
          </p>
        </div>
        <span className="inline-flex items-center gap-1 bg-[#D4B56A] text-[#0D3B28] font-sans text-[8px] font-bold px-1.5 py-0.5 rounded-full shrink-0">
          <Play className="w-2 h-2 fill-current" aria-hidden="true" />
          Guide
        </span>
      </div>

      <div className="flex items-center justify-between mb-1.5">
        <span className="font-sans text-[9.5px] font-semibold text-[#1A1A2E]">
          <span className="text-[#B58F3D] mr-1">01</span>
          Clarity &amp; Vision
        </span>
        <span className="font-sans text-[8px] font-bold text-[#0D3B28]">
          SCORE: 6
        </span>
      </div>

      <span className="block font-sans text-[7.5px] uppercase tracking-[0.12em] text-[#6B655B] mb-1">
        Before
      </span>
      <div className="grid grid-cols-10 gap-0.5 mb-2">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
          <span
            key={n}
            className={`aspect-square rounded-full flex items-center justify-center font-sans text-[7.5px] font-semibold border ${
              n === 6
                ? 'bg-[#0D3B28] text-white border-[#0D3B28]'
                : 'bg-[#FAF8F3] text-[#4F4B43] border-[#E0D9CC]'
            }`}
          >
            {n}
          </span>
        ))}
      </div>
      <div className="h-5 rounded-[5px] border border-[#E6DFD3] bg-[#FAF8F3] px-2 flex items-center font-sans text-[8px] text-[#9A9386]">
        Write what shifted...
      </div>
    </div>
  );
}

function PowerResetBannerCard() {
  return (
    <div className="bg-white border border-[#E6DFD3] rounded-[12px] p-3.5 shadow-[0_14px_34px_rgba(13,59,40,0.1)]">
      <div className="bg-[#0D3B28] rounded-[8px] px-3 py-3 text-center text-[#FAF8F3] mb-2.5">
        <p className="font-serif text-[14.5px] font-semibold leading-tight mb-1">
          The Power Reset questions
        </p>
        <span className="inline-flex items-center gap-1 bg-[#D4B56A] text-[#0D3B28] font-sans text-[8px] font-bold px-2 py-0.5 rounded-full">
          <CheckCircle2 className="w-2.5 h-2.5" aria-hidden="true" />
          Completed
        </span>
      </div>

      <div className="grid grid-cols-2 gap-1 font-sans text-[8px] mb-2.5">
        <span className="bg-[#0D3B28] text-white font-semibold rounded-[5px] px-2 py-1 truncate">
          Business
        </span>
        <span className="bg-[#F5EFE6] text-[#4F4B43] font-medium rounded-[5px] px-2 py-1 truncate">
          Personal Genius
        </span>
      </div>

      <div className="flex items-start gap-2">
        <span className="w-4 h-4 rounded-full bg-[#D4B56A]/80 text-[#0D3B28] font-sans text-[8px] font-bold flex items-center justify-center shrink-0 mt-0.5">
          1
        </span>
        <p className="font-serif text-[11px] font-semibold text-[#1A1A2E] leading-snug">
          Where did I play small in my business last year, and what did it cost me?
        </p>
      </div>
      <div className="mt-2 flex items-center gap-1 font-sans text-[7.5px] text-[#0D3B28]">
        <Lock className="w-2.5 h-2.5" aria-hidden="true" />
        <span>Saved privately to your journal</span>
      </div>
    </div>
  );
}

function QuarterlyFocusGridCard() {
  const pillars = [
    { icon: Trophy, label: 'Wins & Amplification', active: true },
    { icon: RefreshCw, label: 'Lessons & Reframing', active: false },
    { icon: Zap, label: 'Energy & Alignment', active: false },
    { icon: Users, label: 'Leadership & Influence', active: false },
    { icon: Heart, label: 'Relationships', active: false },
    { icon: Sparkles, label: 'Next Intentions', active: false },
  ];

  return (
    <div className="bg-white border border-[#E6DFD3] rounded-[12px] p-3.5 shadow-[0_14px_34px_rgba(13,59,40,0.09)]">
      <div className="flex items-center justify-between mb-2">
        <span className="font-sans text-[9px] font-bold uppercase tracking-[0.14em] text-[#0D3B28]">
          Quarterly Reflections
        </span>
        <span className="font-sans text-[8px] font-semibold text-[#8B6B2E]">
          Q1 · Jan–Mar
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {pillars.map((p) => {
          const IconComponent = p.icon;
          return (
            <div
              key={p.label}
              className={`flex items-center gap-1.5 rounded-[6px] px-2 py-1.5 border ${
                p.active
                  ? 'bg-[#0D3B28] text-[#FAF8F3] border-[#0D3B28]'
                  : 'bg-[#FAF8F3] text-[#33302A] border-[#E6DFD3]'
              }`}
            >
              <IconComponent
                className={`w-3 h-3 shrink-0 ${
                  p.active ? 'text-[#D4B56A]' : 'text-[#8B6B2E]'
                }`}
                aria-hidden="true"
              />
              <span className="font-sans text-[8px] font-medium leading-tight truncate">
                {p.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ActivitiesProgressCard() {
  const items = [
    { label: 'The Compass Within', type: 'Video', icon: Play, done: false },
    { label: 'The Mirror of Growth', type: 'Video', icon: Play, done: false },
    { label: 'The power reset', type: 'Video', icon: Play, done: false },
    { label: 'Power Reset questions', type: 'Task', icon: FileText, done: true },
    { label: 'Vision Mapping', type: 'Read', icon: BookOpen, done: false },
  ];

  return (
    <div className="bg-white border border-[#E6DFD3] rounded-[12px] p-3.5 shadow-[0_14px_34px_rgba(13,59,40,0.1)]">
      <div className="bg-[#0D3B28] rounded-[8px] px-3 py-2.5 text-[#FAF8F3] mb-2.5 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-full border-2 border-[#D4B56A] flex items-center justify-center font-sans text-[9px] font-bold text-[#D4B56A] shrink-0">
          8%
        </div>
        <div>
          <p className="font-sans text-[9.5px] font-bold leading-tight">
            Overall Progress
          </p>
          <p className="font-sans text-[8px] text-[#FAF8F3]/75">
            1 of 12 activities completed
          </p>
          <p className="font-sans text-[7.5px] text-[#D4B56A] font-medium">
            Great start — keep going!
          </p>
        </div>
      </div>

      <div className="space-y-1">
        {items.map((item) => {
          const IconComponent = item.icon;
          return (
            <div
              key={item.label}
              className={`flex items-center justify-between gap-1.5 px-2 py-1 rounded-[5px] text-[8.5px] font-sans ${
                item.done
                  ? 'bg-[#0D3B28]/8 text-[#0D3B28] font-semibold'
                  : 'text-[#4F4B43]'
              }`}
            >
              <span className="flex items-center gap-1.5 truncate">
                <span
                  className={`w-2.5 h-2.5 rounded-full border shrink-0 flex items-center justify-center ${
                    item.done
                      ? 'bg-[#0D3B28] border-[#0D3B28]'
                      : 'border-[#C5BDB0]'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </span>
              <span className="inline-flex items-center gap-0.5 text-[7px] font-semibold bg-[#F5EFE6] text-[#846326] px-1.5 py-0.5 rounded-[3px] shrink-0">
                <IconComponent className="w-2 h-2" aria-hidden="true" />
                {item.type}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FourQuartersSelectorCard() {
  const quarters = [
    { q: 'Q1 · JAN–MAR', name: 'First Quarter', active: true, badge: 'bg-[#0D3B28] text-white' },
    { q: 'Q2 · APR–JUN', name: 'Second Quarter', active: false, badge: 'bg-[#E6EEF9] text-[#2F5DA8]' },
    { q: 'Q3 · JUL–SEP', name: 'Third Quarter', active: false, badge: 'bg-[#FDF3DC] text-[#A46B10]' },
    { q: 'Q4 · OCT–DEC', name: 'Fourth Quarter', active: false, badge: 'bg-[#FCE8EE] text-[#A8385E]' },
  ];

  return (
    <div className="bg-white border border-[#E6DFD3] rounded-[12px] p-3.5 shadow-[0_14px_34px_rgba(13,59,40,0.09)]">
      <div className="flex items-center justify-between mb-2">
        <span className="font-sans text-[9px] font-bold uppercase tracking-[0.14em] text-[#0D3B28]">
          Four Quarters
        </span>
        <span className="font-sans text-[7.5px] font-semibold text-[#8B6B2E] border border-[#D4B56A]/60 px-1.5 py-0.5 rounded-full">
          ₹49/mo add-on
        </span>
      </div>
      <div className="grid grid-cols-2 gap-1.5">
        {quarters.map((item) => (
          <div
            key={item.q}
            className={`rounded-[7px] px-2.5 py-2 border ${
              item.active
                ? 'bg-[#0D3B28] border-[#0D3B28] text-[#FAF8F3]'
                : 'bg-[#FAF8F3] border-[#E6DFD3] text-[#1A1A2E]'
            }`}
          >
            <div className="flex items-center justify-between gap-1 mb-0.5">
              <span
                className={`font-sans text-[7px] font-bold tracking-[0.06em] ${
                  item.active ? 'text-[#D4B56A]' : 'text-[#6B655B]'
                }`}
              >
                {item.q}
              </span>
              <span className={`font-sans text-[7px] font-bold px-1 rounded-full ${item.badge}`}>
                0%
              </span>
            </div>
            <p className="font-serif text-[11px] font-semibold leading-tight">
              {item.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function PowerAlignedExecutionCard() {
  return (
    <div className="bg-[#0D3B28] text-[#FAF8F3] border border-[#1B513A] rounded-[12px] p-4 shadow-[0_18px_40px_rgba(13,59,40,0.24)]">
      <div className="flex items-center justify-between gap-2 mb-2">
        <span className="font-sans text-[7.5px] font-bold uppercase tracking-[0.16em] text-[#D4B56A]">
          Quarterly Journal Style
        </span>
        <span className="font-sans text-[7.5px] font-semibold bg-[#D4B56A] text-[#0D3B28] px-2 py-0.5 rounded-full">
          Auto-saved
        </span>
      </div>
      <p className="font-serif text-[16px] font-semibold leading-tight mb-1.5">
        Power Aligned Execution
      </p>
      <p className="font-serif italic text-[10.5px] text-[#FAF8F3]/80 leading-snug mb-3">
        &ldquo;A vision without execution is only a whisper of what could be.&rdquo;
      </p>
      <div className="h-1.5 w-full bg-white/15 rounded-full overflow-hidden">
        <div className="h-full w-2/5 bg-[#D4B56A] rounded-full" />
      </div>
      <p className="font-sans text-[8px] text-[#D4B56A] font-medium mt-1.5">
        90-day deliberate leadership sprints
      </p>
    </div>
  );
}

function VisionMappingCard() {
  return (
    <div className="bg-white border border-[#E6DFD3] rounded-[12px] p-3.5 shadow-[0_14px_34px_rgba(13,59,40,0.1)]">
      <div className="bg-[#0D3B28] rounded-[8px] px-3 py-3 text-center text-[#FAF8F3] mb-2.5">
        <p className="font-serif text-[14px] font-semibold leading-tight mb-1.5">
          Vision Mapping&apos;s Questions
        </p>
        <span className="inline-block bg-[#D4B56A] text-[#0D3B28] font-sans text-[8px] font-bold px-2.5 py-0.5 rounded-full">
          Mark complete
        </span>
      </div>
      <div className="flex flex-wrap gap-1 mb-2">
        {['Business & Impact', 'Personal Genius', 'Bold Goal-Setting'].map((t, i) => (
          <span
            key={t}
            className={`font-sans text-[7.5px] font-medium px-2 py-0.5 rounded-[4px] ${
              i === 0
                ? 'bg-[#0D3B28] text-white'
                : 'bg-[#F5EFE6] text-[#4F4B43]'
            }`}
          >
            {t}
          </span>
        ))}
      </div>
      <p className="font-serif text-[10.5px] font-semibold text-[#1A1A2E] leading-snug">
        &ldquo;If my business were a mirror of my thinking, what new level of
        thinking must emerge this year?&rdquo;
      </p>
    </div>
  );
}

function RecalibrationCard() {
  return (
    <div className="bg-gradient-to-br from-[#0F3D2A] to-[#08261A] text-[#FAF8F3] border border-[#1E563E] rounded-[12px] p-3.5 shadow-[0_16px_36px_rgba(13,59,40,0.2)]">
      <span className="inline-block font-sans text-[7.5px] font-bold uppercase tracking-[0.12em] bg-[#D4B56A]/20 text-[#D4B56A] border border-[#D4B56A]/35 px-2 py-0.5 rounded-full mb-2">
        Quarter 1 · Jan–Mar
      </span>
      <p className="font-serif text-[14px] font-semibold leading-tight mb-1.5">
        Quarterly Mirror &amp; Recalibration
      </p>
      <p className="font-serif italic text-[10px] text-[#FAF8F3]/75 leading-snug mb-2">
        &ldquo;Reflection is not just review; it is a recalibration of your mind,
        energy, and leadership.&rdquo;
      </p>
      <p className="font-sans text-[8px] font-medium text-[#D4B56A]">
        Speak your truth. Course-correct. Amplify.
      </p>
    </div>
  );
}

export function HeroGlimpseReel() {
  return (
    <div
      className="lc-reel-container relative w-full h-[380px] sm:h-[450px] lg:h-[500px] overflow-hidden"
      style={{
        perspective: '1300px',
        maskImage:
          'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%), linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
        maskComposite: 'intersect',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%), linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)',
        WebkitMaskComposite: 'source-in',
      }}
      aria-label="Live glimpses inside The Leadership Compass platform"
    >
      {/* 3-Column 3D Diagonal Floating Wall (Aceternity-style endless reel) */}
      <div
        className="w-[108%] -ml-[4%] h-full grid grid-cols-2 sm:grid-cols-3 items-start gap-3 sm:gap-3.5 px-2"
        style={{
          transform: 'rotateX(16deg) rotateY(-18deg) rotateZ(12deg) scale(0.96)',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Strip 1 — scrolling UP (h-max ensures -50% translates exactly 1 full copy) */}
        <div className="animate-lc-reel-up flex flex-col h-max self-start">
          <div className="flex flex-col shrink-0 gap-3.5 sm:gap-4 pb-3.5 sm:pb-4">
            <MirrorOfGrowthCard />
            <PowerResetBannerCard />
            <QuarterlyFocusGridCard />
          </div>
          <div className="flex flex-col shrink-0 gap-3.5 sm:gap-4 pb-3.5 sm:pb-4" aria-hidden="true">
            <MirrorOfGrowthCard />
            <PowerResetBannerCard />
            <QuarterlyFocusGridCard />
          </div>
        </div>

        {/* Strip 2 — scrolling DOWN (h-max ensures -50% translates exactly 1 full copy) */}
        <div className="animate-lc-reel-down flex flex-col h-max self-start">
          <div className="flex flex-col shrink-0 gap-3.5 sm:gap-4 pb-3.5 sm:pb-4">
            <ActivitiesProgressCard />
            <FourQuartersSelectorCard />
            <VisionMappingCard />
          </div>
          <div className="flex flex-col shrink-0 gap-3.5 sm:gap-4 pb-3.5 sm:pb-4" aria-hidden="true">
            <ActivitiesProgressCard />
            <FourQuartersSelectorCard />
            <VisionMappingCard />
          </div>
        </div>

        {/* Strip 3 — scrolling UP (desktop, h-max ensures -50% translates exactly 1 full copy) */}
        <div
          className="hidden sm:flex animate-lc-reel-up flex-col h-max self-start"
          style={{ animationDuration: '24s' }}
        >
          <div className="flex flex-col shrink-0 gap-3.5 sm:gap-4 pb-3.5 sm:pb-4">
            <PowerAlignedExecutionCard />
            <VisionMappingCard />
            <RecalibrationCard />
          </div>
          <div className="flex flex-col shrink-0 gap-3.5 sm:gap-4 pb-3.5 sm:pb-4" aria-hidden="true">
            <PowerAlignedExecutionCard />
            <VisionMappingCard />
            <RecalibrationCard />
          </div>
        </div>
      </div>
    </div>
  );
}
