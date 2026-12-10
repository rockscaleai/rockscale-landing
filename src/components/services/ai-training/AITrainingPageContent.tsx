'use client';

import React from 'react';
import Link from 'next/link';

const sectionTitleClass =
  'text-3xl font-medium tracking-tight text-secondary md:text-5xl lg:leading-[1.1]';
const sectionTextClass = 'text-lg leading-relaxed text-secondary/70';

const HeroSection = () => (
  <section className="relative overflow-hidden bg-[#061225] pt-32 pb-16 md:pt-40 md:pb-20">
    <div className="main-container relative z-10 text-center">
      <h1 className="mx-auto max-w-4xl text-4xl font-medium tracking-tight text-white md:text-6xl lg:text-[68px] lg:leading-[1.08]">
        Practical AI Training <br className="hidden md:block" />
        <span className="text-[#25CA22]">for Your Team</span>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">
        Give your staff, engineers, and leaders the hands-on skills to use AI safely, save hours every week, and build better workflows.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/contact-us"
          className="inline-flex items-center justify-center rounded-full bg-[#25CA22] px-8 py-3.5 text-sm font-bold text-[#061225] transition-colors hover:bg-white hover:text-[#061225]">
          Plan Your Training
        </Link>
        <Link
          href="#curriculum"
          className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-bold text-white transition-colors hover:border-white/30 hover:bg-white/10">
          See What We Cover
        </Link>
      </div>
    </div>
  </section>
);

const TheChallengeSection = () => (
  <section id="the-challenge" className="bg-[#f4f5f8] py-14 md:py-20">
    <div className="main-container">
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between md:mb-12">
        <div className="max-w-2xl">
          <h2 className={sectionTitleClass}>Why AI Adoption Stalls</h2>
        </div>
        <p className={`${sectionTextClass} max-w-xl`}>
          Buying AI tools is easy. Helping your team use them well and safely every day is the real challenge.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: 'Unsure Where to Start',
            desc: 'Staff hear about AI every day but don’t know how to apply it to their actual daily tasks.',
            icon: 'ns-shape-42',
            color: '#7E57FD',
          },
          {
            title: 'Privacy Mistakes',
            desc: 'Team members accidentally paste private company or customer data into public AI tools.',
            icon: 'ns-shape-23',
            color: '#25CA22',
          },
          {
            title: 'Stuck at Demos',
            desc: 'Developers can build a quick test, but struggle to make it reliable enough for daily use.',
            icon: 'ns-shape-33',
            color: '#7E57FD',
          },
          {
            title: 'No Shared Plan',
            desc: 'Leaders and teams lack a common playbook for picking the right AI tools and measuring results.',
            icon: 'ns-shape-8',
            color: '#25CA22',
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="rounded-[24px] border border-secondary/5 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-secondary/15 hover:shadow-md">
            <div
              className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl"
              style={{ backgroundColor: `${item.color}15` }}>
              <span className={`${item.icon} text-[24px]`} style={{ color: item.color }} />
            </div>
            <h3 className="mb-2 text-lg font-bold tracking-tight text-secondary">{item.title}</h3>
            <p className="text-sm leading-relaxed text-secondary/70">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const CurriculumSection = () => (
  <section
    id="curriculum"
    className="relative z-0 overflow-hidden border-t border-white/5 bg-[#061225] py-14 md:py-20">
    <div className="main-container relative z-10">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Sticky Header */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 lg:h-fit">
          <h2 className="text-3xl font-medium tracking-tight text-white md:text-5xl lg:leading-[1.1]">
            Training Tailored <br className="hidden lg:block" /> to Every Role
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/70">
            No generic webinars. Each session is built around what your specific team actually does every day.
          </p>
        </div>

        {/* Right: 4 Role Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {[
            {
              title: 'Software Developers',
              desc: 'Building reliable AI features, writing strong prompts, connecting company data safely, and testing accuracy.',
              icon: 'ns-shape-41',
              color: '#25CA22',
            },
            {
              title: 'Data & Ops Teams',
              desc: 'Organizing company files for AI search, automating reports, and keeping data clean and accurate.',
              icon: 'ns-shape-35',
              color: '#7E57FD',
            },
            {
              title: 'Product & Business Staff',
              desc: 'Using AI assistants safely for research, writing, customer support, and speeding up daily workflows.',
              icon: 'ns-shape-8',
              color: '#7E57FD',
            },
            {
              title: 'Leaders & Managers',
              desc: 'Choosing high-value AI projects, deciding whether to buy or build, managing privacy, and setting clear policies.',
              icon: 'ns-shape-23',
              color: '#25CA22',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-[24px] border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/5">
                <span className={`${item.icon} text-[22px]`} style={{ color: item.color }} />
              </div>
              <h3 className="mb-2 text-xl font-bold tracking-tight text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-white/70">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const ApproachSection = () => (
  <section className="bg-white py-14 md:py-20">
    <div className="main-container">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Sticky Header */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 lg:h-fit">
          <h2 className={`${sectionTitleClass} max-w-xl`}>How We Teach</h2>
          <p className={`${sectionTextClass} mt-5 max-w-md`}>
            Our workshops are hands-on, practical, and built directly around the tools and work your team already does.
          </p>
        </div>

        {/* Right: Vertical Stack */}
        <div className="flex flex-col gap-5 lg:col-span-7">
          {[
            {
              num: '01',
              title: 'Hands-On Practice',
              desc: 'No boring slide decks. Your team builds real workflows and practices live during every session.',
              color: '#25CA22',
            },
            {
              num: '02',
              title: 'Your Own Real Work',
              desc: 'We customize examples around your actual documents, tools, and daily bottlenecks—not generic demos.',
              color: '#7E57FD',
            },
            {
              num: '03',
              title: 'Safe & Practical',
              desc: 'We teach clear habits for data privacy, fact-checking AI outputs, and keeping costs under control.',
              color: '#25CA22',
            },
            {
              num: '04',
              title: 'Works With Any Tool',
              desc: 'We teach skills that transfer across ChatGPT, Claude, Gemini, and custom tools as technology evolves.',
              color: '#7E57FD',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="relative overflow-hidden rounded-[24px] border border-secondary/5 bg-[#f4f5f8]/60 p-6 md:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/15 hover:bg-white hover:shadow-md">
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
      <h2 className="mx-auto max-w-3xl text-3xl font-medium tracking-tight text-white md:text-5xl lg:text-[60px] lg:leading-[1.08]">
        Help Your Team Use AI <br className="hidden md:block" />
        <span className="text-[#25CA22]">With Confidence</span>
      </h2>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/70">
        Book a free 30-minute call to design a practical AI workshop tailored to your team&apos;s roles and goals.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/contact-us"
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25CA22] px-8 py-3.5 text-sm font-bold text-[#061225] transition-colors hover:bg-white hover:text-[#061225]">
          <span>Plan Your Training</span>
          <svg
            className="h-4 w-4"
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
        <Link
          href="/services"
          className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-bold text-white transition-colors hover:border-white/30 hover:bg-white/10">
          See All Services
        </Link>
      </div>
    </div>
  </section>
);

const AITrainingPageContent = () => {
  return (
    <main className="bg-white">
      <HeroSection />
      <TheChallengeSection />
      <CurriculumSection />
      <ApproachSection />
      <FinalCTASection />
    </main>
  );
};

export default AITrainingPageContent;
