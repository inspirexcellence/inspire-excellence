'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItem {
  number: string;
  question: string;
  answer: React.ReactNode;
}

const LEADERSHIP_COMPASS_FAQS: FAQItem[] = [
  {
    number: '01',
    question: 'What is the Leadership Compass?',
    answer: (
      <div className="space-y-3">
        <p>
          The Leadership Compass is a guided digital leadership development and
          self-reflection platform designed to help individuals gain clarity about
          themselves, strengthen their leadership capabilities and create a
          meaningful direction for personal and professional growth.
        </p>
        <p>
          It provides a structured journey through guided reflection, powerful
          questions, vision mapping and quarterly development frameworks.
        </p>
      </div>
    ),
  },
  {
    number: '02',
    question: 'Who should use the Leadership Compass?',
    answer: (
      <div className="space-y-3">
        <p>
          The Leadership Compass is designed for founders, entrepreneurs,
          business owners, corporate professionals, managers, emerging leaders
          and individuals who want to take greater ownership of their personal
          and professional development.
        </p>
        <p>It is particularly valuable for people who:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Feel stuck or unclear about their next stage of growth.</li>
          <li>Want to become more intentional and effective leaders.</li>
          <li>Are navigating career transitions or new responsibilities.</li>
          <li>Want to improve their decision-making and leadership effectiveness.</li>
          <li>Have ambitious goals but need a structured approach to achieving them.</li>
          <li>Want to invest in continuous self-development and leadership growth.</li>
        </ul>
        <p>
          You do not need to hold a leadership position to benefit from the
          Leadership Compass. Leadership begins with leading yourself.
        </p>
      </div>
    ),
  },
  {
    number: '03',
    question: 'What is the Inner Compass in the Leadership Compass?',
    answer: (
      <div className="space-y-3">
        <p>
          The Inner Compass is the foundational self-discovery and
          clarity-building component of the Leadership Compass.
        </p>
        <p>It consists of three guided sections:</p>
        <p>
          <strong className="font-semibold text-[#33302A]">The Mirror:</strong>{' '}
          A structured self-reflection experience that helps you examine your
          current identity, strengths, behavioural patterns, blind spots and the
          beliefs influencing your decisions.
        </p>
        <p>
          <strong className="font-semibold text-[#33302A]">The Power Reset:</strong>{' '}
          A guided process to question limiting patterns, reconsider existing
          perspectives and develop a more empowering approach to your personal
          and professional life.
        </p>
        <p>
          <strong className="font-semibold text-[#33302A]">Vision Mapping:</strong>{' '}
          A structured exercise to define your ambitions, establish a meaningful
          direction and map the future you want to create.
        </p>
        <p>
          Together, these three sections help you build self-awareness, regain
          clarity and establish a stronger internal direction before moving into
          consistent execution.
        </p>
      </div>
    ),
  },
  {
    number: '04',
    question:
      'What is the difference between the Inner Compass and the Four Quarters?',
    answer: (
      <div className="space-y-3">
        <p>
          The Leadership Compass has two distinct components, each serving a
          different purpose.
        </p>
        <div className="space-y-1">
          <p className="font-semibold text-[#33302A]">
            The Inner Compass – Discover Your Direction
          </p>
          <p>
            The Inner Compass focuses on understanding yourself, resetting your
            perspective and defining your vision. It includes The Mirror, The
            Power Reset and Vision Mapping.
          </p>
        </div>
        <div className="space-y-1">
          <p className="font-semibold text-[#33302A]">
            The Four Quarters – Turn Direction into Action
          </p>
          <p>
            The Four Quarters is the ongoing development component of the
            Leadership Compass. It provides a structured quarterly journey to
            help you translate your intentions and ambitions into meaningful
            action, review your progress and maintain consistency.
          </p>
        </div>
        <p>
          While the Inner Compass helps you establish clarity, the Four Quarters
          helps you sustain your development journey throughout the year.
        </p>
      </div>
    ),
  },
  {
    number: '05',
    question: 'How much does the Leadership Compass cost?',
    answer: (
      <div className="space-y-3">
        <p>
          The Leadership Compass currently has a special launch pricing
          structure.
        </p>
        <div className="space-y-1">
          <p className="font-semibold text-[#33302A]">Inner Compass – ₹299/year</p>
          <p>
            Get annual access to all three foundational sections: The Mirror, The
            Power Reset and Vision Mapping, at a special launch offer price of
            ₹299.
          </p>
        </div>
        <div className="space-y-1">
          <p className="font-semibold text-[#33302A]">Four Quarters – ₹49/month</p>
          <p>
            The Four Quarters is available through a separate recurring monthly
            subscription of ₹49.
          </p>
        </div>
        <p>
          The two components are offered separately, allowing you to begin with
          the Inner Compass and subscribe to the Four Quarters when you are
          ready to continue your development journey.
        </p>
      </div>
    ),
  },
  {
    number: '06',
    question: 'Does the ₹299 Inner Compass payment provide lifetime access?',
    answer: (
      <div className="space-y-3">
        <p>
          No. The ₹299 launch offer provides access to the Inner Compass for one
          year.
        </p>
        <p>
          Your annual access includes all three foundational sections: The
          Mirror, The Power Reset and Vision Mapping.
        </p>
        <p>
          To continue accessing the Inner Compass beyond the annual access
          period, you will need to renew your access under the applicable
          pricing and renewal terms.
        </p>
      </div>
    ),
  },
  {
    number: '07',
    question: 'Is the Four Quarters subscription recurring?',
    answer: (
      <div className="space-y-3">
        <p>
          Yes. The Four Quarters is available at ₹49 per month through a
          recurring monthly subscription.
        </p>
        <p>
          Your subscription provides ongoing access to the quarterly development
          component of the Leadership Compass, helping you translate your vision
          into action, review your progress and maintain consistency in your
          personal and professional development.
        </p>
        <p>
          The Four Quarters subscription is separate from the annual Inner
          Compass access.
        </p>
      </div>
    ),
  },
  {
    number: '08',
    question:
      'How does the Leadership Compass help with personal and professional growth?',
    answer: (
      <div className="space-y-3">
        <p>
          Personal and professional growth requires more than setting goals. It
          requires understanding your current patterns, making intentional
          choices and consistently reviewing your progress.
        </p>
        <p>The Leadership Compass provides a guided framework to help you:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Develop greater self-awareness and identify personal blind spots.</li>
          <li>Examine beliefs and behavioural patterns influencing your decisions.</li>
          <li>Build clarity around your personal and professional ambitions.</li>
          <li>Improve intentional decision-making.</li>
          <li>Translate long-term aspirations into actionable priorities.</li>
          <li>
            Review progress and maintain accountability through quarterly
            reflection.
          </li>
        </ul>
        <p>
          It is designed to help you approach leadership development as an
          ongoing process rather than a one-time activity.
        </p>
      </div>
    ),
  },
  {
    number: '09',
    question:
      'Is my personal information and reflection data private on the Leadership Compass?',
    answer: (
      <div className="space-y-3">
        <p>
          Yes. Your personal reflections and information entered into the
          Leadership Compass are intended to remain private to your individual
          account.
        </p>
        <p>
          Your personal information and responses are not sold to third parties
          or shared with third parties for their independent use.
        </p>
        <p>
          Your information is associated with your account to support your
          Leadership Compass experience. Please refer to the platform&apos;s
          Privacy Policy for further details about data handling and security.
        </p>
      </div>
    ),
  },
  {
    number: '10',
    question:
      'Is the Leadership Compass a leadership course, coaching programme or replacement for a mentor?',
    answer: (
      <div className="space-y-3">
        <p>
          The Leadership Compass is a guided digital self-development and
          leadership reflection platform. It is not a conventional online
          leadership course or a substitute for personalised coaching or
          mentoring.
        </p>
        <p>
          It provides structured frameworks, guided questions and reflection
          exercises to help you develop self-awareness, gain clarity and take
          ownership of your growth.
        </p>
        <p>
          While the Leadership Compass can support your ongoing leadership
          development, working with an experienced mentor or leadership coach can
          provide additional personalised insights, feedback and guidance.
        </p>
        <p>
          Think of the Leadership Compass as a structured companion for your
          continuous journey of self-leadership and personal evolution.
        </p>
      </div>
    ),
  },
];

export function LeadershipCompassFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="faq"
      className="py-12 sm:py-16 bg-[#FAF6F0] border-t border-[#E6DFD3]"
    >
      <div className="w-full max-w-4xl mx-auto px-6 sm:px-10">
        {/* Centered Header with Flanking Lines */}
        <div className="flex flex-col items-center text-center mb-10">
          <div className="flex items-center justify-center gap-4 sm:gap-7 mb-4">
            <div className="h-px w-12 sm:w-24 bg-[#8B6B2E]/40" />
            <span className="font-sans text-xs font-semibold tracking-[0.26em] text-[#8B6B2E] uppercase whitespace-nowrap">
              Frequently Asked Questions
            </span>
            <div className="h-px w-12 sm:w-24 bg-[#8B6B2E]/40" />
          </div>
          <h2 className="font-serif text-3xl sm:text-[2.25rem] !text-[#33302A] leading-[1.15] font-normal">
            Leadership Compass – Frequently Asked Questions
          </h2>
        </div>

        {/* Accordion List */}
        <div className="border-t border-b border-[#E6DFD3] divide-y divide-[#E6DFD3]">
          {LEADERSHIP_COMPASS_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.number} className="group">
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-start justify-between gap-4 py-5 text-left cursor-pointer transition-colors hover:bg-[#F5EFE6]/50 px-2 sm:px-3 -mx-2 sm:-mx-3 rounded-sm"
                >
                  <div className="flex items-baseline gap-3 sm:gap-4">
                    <span className="font-sans text-xs font-semibold tracking-[0.14em] text-[#8B6B2E] shrink-0">
                      {item.number}
                    </span>
                    <span className="font-serif text-lg sm:text-xl text-[#33302A] font-medium leading-snug">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-[#8B6B2E] shrink-0 mt-0.5 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  className={`grid transition-all duration-300 ease-out ${
                    isOpen
                      ? 'grid-rows-[1fr] opacity-100 pb-6'
                      : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="pl-7 sm:pl-9 pr-4 font-sans text-sm sm:text-[15px] text-[#4F4B43] leading-[1.7]">
                      {item.answer}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
