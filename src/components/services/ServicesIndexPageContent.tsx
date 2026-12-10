'use client';

import React from 'react';
import Link from 'next/link';
import CoreServices from '@/components/services/CoreServices';

const HeroSection = () => (
  <section className="relative overflow-hidden bg-[#061225] pt-32 pb-16 md:pt-40 md:pb-20">
    <div className="main-container relative z-10 text-center">
      <h1 className="mx-auto max-w-4xl text-4xl font-medium tracking-tight text-white md:text-6xl lg:text-[68px] lg:leading-[1.08]">
        Practical AI Services <br className="hidden md:block" />
        <span className="text-[#25CA22]">Built for Your Business</span>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
        From planning where AI fits to building custom tools and supporting your team—we make AI simple, reliable, and useful.
      </p>
    </div>
  </section>
);

const ValuePropositionSection = () => (
  <section className="border-b border-secondary/5 bg-[#f4f5f8] py-14 md:py-16">
    <div className="main-container">
      <div className="rounded-[28px] border border-secondary/10 bg-white p-8 shadow-[0_12px_36px_rgba(6,18,37,0.04)] md:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Core Message */}
          <div className="lg:col-span-7">
            <h2 className="text-3xl font-medium tracking-tight text-secondary md:text-4xl lg:text-[42px] lg:leading-[1.15]">
              AI that works in daily life,{' '}
              <span className="text-secondary/45">not just in demos.</span>
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-secondary/70 md:text-lg">
              We handle the data, setup, and security so your team gets practical tools that save time and deliver real results.
            </p>
          </div>

          {/* Right: 3 Simple Visual Pillars */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
            {[
              {
                title: 'Clean Data',
                desc: 'Organized and connected so AI gives accurate answers.',
                color: 'bg-[#25CA22]/10 text-[#25CA22]',
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4"
                  />
                ),
              },
              {
                title: 'Smooth Setup',
                desc: 'Plugs directly into the tools your team already uses.',
                color: 'bg-[#7E57FD]/10 text-[#7E57FD]',
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                ),
              },
              {
                title: 'Private & Secure',
                desc: 'Your company data stays safe and under your control.',
                color: 'bg-[#25CA22]/10 text-[#25CA22]',
                icon: (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.8}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                ),
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-secondary/5 bg-[#f4f5f8]/70 p-4">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    {item.icon}
                  </svg>
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-secondary">{item.title}</h3>
                  <p className="mt-0.5 text-xs leading-relaxed text-secondary/65">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

const MethodologySection = () => (
  <section className="relative z-0 overflow-hidden border-t border-secondary/5 bg-white py-16 md:py-20">
    <div className="main-container relative z-10">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Sticky Header */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 lg:h-fit">
          <h2 className="text-4xl font-medium tracking-tight text-secondary md:text-5xl lg:leading-[1.1]">
            Simple, clear <br className="hidden lg:block" /> delivery
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-secondary/70">
            Four straightforward steps to take you from an idea to a working AI tool your team owns and trusts.
          </p>
        </div>

        {/* Right: Vertical Stack */}
        <div className="flex flex-col gap-5 lg:col-span-7">
          {[
            {
              num: '01',
              title: 'Understand & Plan',
              desc: 'We review your workflows and data, then agree on clear goals, timeline, and budget before we build.',
              color: '#25CA22',
            },
            {
              num: '02',
              title: 'Build a Working Version',
              desc: 'We pick the right tools and build an early working version fast so your team can test it right away.',
              color: '#7E57FD',
            },
            {
              num: '03',
              title: 'Connect & Secure',
              desc: 'We connect everything to your existing systems, add safety checks, and make sure your data stays private.',
              color: '#25CA22',
            },
            {
              num: '04',
              title: 'Launch & Train Your Team',
              desc: 'No vendor lock-in. We hand over clean documentation and train your staff to use and manage the tools.',
              color: '#7E57FD',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="group relative overflow-hidden rounded-[24px] border border-secondary/5 bg-[#f4f5f8]/60 p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/10 hover:bg-white hover:shadow-[0_16px_32px_rgba(6,18,37,0.06)]">
              <div
                className="absolute left-0 top-0 z-10 h-full w-1.5"
                style={{ backgroundColor: item.color }}
              />
              <div className="relative z-20 flex flex-col items-start gap-5 sm:flex-row sm:gap-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-secondary/5 bg-white shadow-xs">
                  <span className="text-lg font-black" style={{ color: item.color }}>
                    {item.num}
                  </span>
                </div>
                <div>
                  <h3 className="mb-2 text-xl font-bold tracking-tight text-secondary">
                    {item.title}
                  </h3>
                  <p className="max-w-lg text-[15px] leading-relaxed text-secondary/70">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const FinalCTASection = () => (
  <section className="relative overflow-hidden bg-[#061225] py-16 md:py-24">
    <div className="main-container relative z-10 text-center">
      <h2 className="mx-auto max-w-3xl text-4xl font-medium tracking-tight text-white md:text-5xl lg:text-[60px] lg:leading-[1.08]">
        Ready to put AI to work <br className="hidden md:block" />
        <span className="text-[#25CA22]">in your business?</span>
      </h2>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/70">
        Book a free 30-minute call. We will look at your workflows and show you the simplest ways AI can save you time.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/contact-us"
          className="group relative inline-flex items-center justify-center gap-3 rounded-full bg-[#25CA22] px-8 py-4 text-[15px] font-bold text-secondary transition-all hover:-translate-y-1 hover:bg-white hover:text-secondary">
          <span>Book a Free AI Call</span>
          <svg
            className="h-5 w-5 transition-transform group-hover:translate-x-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </Link>
      </div>
    </div>
  </section>
);

const ServicesIndexPageContent = () => {
  return (
    <div className="bg-white">
      <HeroSection />
      <ValuePropositionSection />
      <CoreServices />
      <MethodologySection />
      <FinalCTASection />
    </div>
  );
};

export default ServicesIndexPageContent;
