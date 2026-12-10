'use client';

import React from 'react';
import Link from 'next/link';

const sectionTitleClass =
  'text-3xl font-medium tracking-tight text-secondary md:text-5xl lg:leading-[1.1]';
const sectionTitleDarkClass =
  'text-3xl font-medium tracking-tight text-white md:text-5xl lg:leading-[1.1]';
const sectionTextClass = 'text-lg leading-relaxed text-secondary/70';
const sectionTextDarkClass = 'text-lg leading-relaxed text-white/70';

const HeroSection = () => (
  <section className="relative overflow-hidden bg-[#061225] pt-32 pb-16 md:pt-40 md:pb-20">
    <div className="main-container relative z-10 text-center">
      <h1 className="mx-auto max-w-4xl text-4xl font-medium tracking-tight text-white md:text-6xl lg:text-[68px] lg:leading-[1.08]">
        Data Engineering <br className="hidden md:block" />
        <span className="text-[#25CA22]">&amp; Analytics</span>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">
        We build reliable data pipelines, central data warehouses, and live analytics dashboards so your business and AI tools always run on accurate data.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/contact-us"
          className="inline-flex items-center justify-center rounded-full bg-[#25CA22] px-8 py-3.5 text-sm font-bold text-[#061225] transition-colors hover:bg-white hover:text-[#061225]">
          Book a Free Data Call
        </Link>
        <Link
          href="#the-challenge"
          className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-bold text-white transition-colors hover:border-white/30 hover:bg-white/10">
          See How It Works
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
          <h2 className={sectionTitleClass}>Why Most AI Projects Stall</h2>
        </div>
        <p className={`${sectionTextClass} max-w-xl`}>
          AI is only as good as the data behind it. Most teams get stuck on the same four data problems.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            title: 'Scattered Data',
            desc: 'Important information is spread across disconnected apps, files, and old systems.',
            icon: 'ns-shape-42',
            color: 'text-[#7E57FD]',
          },
          {
            title: 'Conflicting Numbers',
            desc: 'Different teams pull different reports and cannot agree on which numbers are right.',
            icon: 'ns-shape-23',
            color: 'text-[#25CA22]',
          },
          {
            title: 'Manual Spreadsheets',
            desc: 'Staff spend hours every week copying and pasting data just to build basic reports.',
            icon: 'ns-shape-33',
            color: 'text-[#7E57FD]',
          },
          {
            title: 'Not Ready for AI',
            desc: 'AI tools give unreliable answers because the underlying data is messy or incomplete.',
            icon: 'ns-shape-8',
            color: 'text-[#25CA22]',
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="rounded-[24px] border border-secondary/5 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-secondary/15 hover:shadow-md">
            <span className={`${item.icon} ${item.color} mb-5 block text-3xl`} />
            <h3 className="text-xl font-bold tracking-tight text-secondary">{item.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-secondary/70">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const WhatWeDoSection = () => (
  <section className="relative z-0 overflow-hidden border-t border-white/5 bg-[#061225] py-14 md:py-20">
    <div className="main-container relative z-10">
      <div className="mb-12 text-center">
        <h2 className={`${sectionTitleDarkClass} mx-auto max-w-3xl`}>
          Data Engineering Built for Growth
        </h2>
        <p className={`${sectionTextDarkClass} mx-auto mt-4 max-w-2xl`}>
          We engineer dependable data pipelines, warehouses, and analytics systems that power both everyday reporting and AI tools.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[
          {
            title: 'Data Integration',
            desc: 'Connect your CRM, accounting software, databases, APIs, and cloud files into one reliable system.',
            icon: 'ns-shape-41',
            color: 'text-[#7E57FD]',
          },
          {
            title: 'Automated Data Pipelines',
            desc: 'Build dependable data pipelines that move, clean, and update your data automatically—no manual exports.',
            icon: 'ns-shape-35',
            color: 'text-[#25CA22]',
          },
          {
            title: 'Data Warehousing',
            desc: 'Design a fast, secure central data warehouse that gives your entire company one trusted source of truth.',
            icon: 'ns-shape-23',
            color: 'text-[#7E57FD]',
          },
          {
            title: 'Data Modeling & Cleanup',
            desc: 'Turn raw, messy records into clean, well-structured tables ready for reporting and AI.',
            icon: 'ns-shape-8',
            color: 'text-[#25CA22]',
          },
          {
            title: 'Analytics & Dashboards',
            desc: 'Give your team clear, live dashboards and reports so everyone can make faster, better decisions.',
            icon: 'ns-shape-33',
            color: 'text-[#7E57FD]',
          },
          {
            title: 'Data Quality Monitoring',
            desc: 'Automated checks catch missing or broken data early so your reports and AI stay accurate.',
            icon: 'ns-shape-42',
            color: 'text-[#25CA22]',
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="flex flex-col justify-between rounded-[24px] border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]">
            <div>
              <span className={`${item.icon} ${item.color} mb-5 block text-3xl`} />
              <h3 className="text-xl font-semibold tracking-tight text-white">{item.title}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-white/70">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const DataFlowSection = () => (
  <section className="bg-white py-14 md:py-20">
    <div className="main-container">
      <div className="mb-12 text-center">
        <h2 className={`${sectionTitleClass} mx-auto max-w-3xl`}>How Your Data Flows</h2>
        <p className={`${sectionTextClass} mx-auto mt-4 max-w-2xl`}>
          From scattered files to clear answers and working AI—in five simple stages.
        </p>
      </div>

      <div className="relative mx-auto max-w-[1160px]">
        {/* Background Connecting Line (Desktop Only) */}
        <div className="absolute left-[10%] top-[2.75rem] hidden h-[2px] w-[80%] rounded-full bg-[#25CA22]/30 lg:block" />

        <div className="relative z-10 grid gap-8 lg:grid-cols-5 lg:gap-5">
          {[
            {
              title: 'Your Tools',
              icon: 'ns-shape-42',
              items: ['Spreadsheets', 'CRM & Sales', 'Apps & Files', 'Databases'],
              accent: 'text-[#7E57FD]',
            },
            {
              title: 'Auto Sync',
              icon: 'ns-shape-41',
              items: ['Automatic Updates', 'Live Feeds', 'Scheduled Sync', 'Safe Transfers'],
              accent: 'text-[#25CA22]',
            },
            {
              title: 'Central Hub',
              icon: 'ns-shape-23',
              items: ['One Source of Truth', 'Organized Tables', 'Access Controls', 'Private Storage'],
              accent: 'text-[#7E57FD]',
            },
            {
              title: 'Dashboards',
              icon: 'ns-shape-33',
              items: ['Live Reports', 'Team Metrics', 'Easy Self-Serve', 'Clear Tracking'],
              accent: 'text-[#25CA22]',
            },
            {
              title: 'AI & Automation',
              icon: 'ns-shape-8',
              items: ['AI Assistants', 'Company Search', 'Forecasts', 'Smart Workflows'],
              accent: 'text-[#7E57FD]',
            },
          ].map((step, idx) => (
            <div key={idx} className="relative flex flex-col items-center">
              {/* Node Icon */}
              <div className="relative z-10 mb-5 flex h-[88px] w-[88px] shrink-0 items-center justify-center rounded-full border-4 border-white bg-[#f4f5f8] shadow-sm">
                <span className={`${step.icon} ${step.accent} text-[32px]`} />
              </div>

              {/* Connecting line (Mobile/Tablet Only) */}
              {idx !== 4 && (
                <div className="absolute top-[88px] bottom-[-32px] left-1/2 w-[2px] -translate-x-1/2 bg-secondary/10 lg:hidden" />
              )}

              {/* Content Card */}
              <div className="relative z-10 w-full rounded-[20px] border border-secondary/5 bg-[#f4f5f8]/60 p-5 text-center">
                <h3 className="mb-3 text-base font-bold tracking-tight text-secondary">
                  {step.title}
                </h3>
                <div className="mb-3 h-px w-full bg-secondary/10" />
                <ul className="space-y-2">
                  {step.items.map((item) => (
                    <li key={item} className="text-[13px] font-medium text-secondary/70">
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const FinalCTASection = () => (
  <section className="relative overflow-hidden border-t border-secondary/5 bg-white py-14 md:py-20">
    <div className="main-container relative z-10">
      <div className="mx-auto max-w-3xl rounded-[32px] border border-secondary/10 bg-[#f4f5f8] p-8 text-center md:p-14">
        <h2 className="text-3xl font-medium tracking-tight text-secondary md:text-5xl lg:leading-[1.1]">
          Ready to get your data <br className="hidden md:block" />
          <span className="text-secondary/45">organized for AI?</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-secondary/70">
          Book a free 30-minute call with our team. We will look at how your data is set up today and show you the simplest way to clean and connect it.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25CA22] px-8 py-3.5 text-sm font-bold text-[#061225] transition-colors hover:bg-secondary hover:text-white">
            <span>Book a Free Data Call</span>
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
            className="inline-flex items-center justify-center rounded-full border border-secondary/20 bg-white px-8 py-3.5 text-sm font-bold text-secondary transition-colors hover:border-secondary/40">
            See All Services
          </Link>
        </div>
      </div>
    </div>
  </section>
);

const DataEngineeringAnalyticsPageContent = () => {
  return (
    <main>
      <HeroSection />
      <TheChallengeSection />
      <WhatWeDoSection />
      <DataFlowSection />
      <FinalCTASection />
    </main>
  );
};

export default DataEngineeringAnalyticsPageContent;
