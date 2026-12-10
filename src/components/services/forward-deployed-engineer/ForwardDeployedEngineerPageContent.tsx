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
        Dedicated AI <br className="hidden md:block" />
        <span className="text-[#25CA22]">Engineers</span>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">
        Experienced AI engineers who work directly inside your team to build faster, solve tough technical problems, and launch reliable tools.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/contact-us"
          className="inline-flex items-center justify-center rounded-full bg-[#25CA22] px-8 py-3.5 text-sm font-bold text-[#061225] transition-colors hover:bg-white hover:text-[#061225]">
          Request an Engineer
        </Link>
        <Link
          href="#the-difference"
          className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-bold text-white transition-colors hover:border-white/30 hover:bg-white/10">
          How It Works
        </Link>
      </div>
    </div>
  </section>
);

const TheDifferenceSection = () => (
  <section id="the-difference" className="bg-[#f4f5f8] py-14 md:py-20">
    <div className="main-container">
      <div className="mb-10 text-center md:mb-12">
        <h2 className={`${sectionTitleClass} mx-auto max-w-3xl`}>
          Not Just Another Contractor
        </h2>
        <p className={`${sectionTextClass} mx-auto mt-4 max-w-2xl`}>
          Our dedicated engineers don&apos;t wait for detailed tickets. They work alongside your team to figure out the right solution and see it through to launch.
        </p>
      </div>

      <div className="mx-auto max-w-5xl overflow-hidden rounded-[28px] border border-secondary/10 bg-white shadow-xs">
        <div className="hidden grid-cols-2 border-b border-secondary/10 bg-secondary/[0.02] sm:grid">
          <div className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-secondary/50 md:px-8">
            Traditional Outsourcing
          </div>
          <div className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#25CA22] md:px-8">
            RockScale Dedicated Engineer
          </div>
        </div>

        <div className="divide-y divide-secondary/10">
          {[
            {
              trad: 'Waits for detailed tasks and instructions',
              fde: 'Works with your team to find and solve the real problem',
            },
            {
              trad: 'Only handles one narrow part of the job',
              fde: 'Covers AI, software, data, and cloud setup together',
            },
            {
              trad: 'Focuses only on writing code',
              fde: 'Owns the final result and business impact',
            },
            {
              trad: 'Works separately from your daily team',
              fde: 'Joins your team, tools, and daily meetings directly',
            },
            {
              trad: 'Measured by hours logged',
              fde: 'Measured by working tools launched and time saved',
            },
          ].map((row, idx) => (
            <div key={idx} className="grid grid-cols-1 sm:grid-cols-2">
              <div className="flex items-start gap-3.5 border-b border-secondary/5 p-5 sm:border-r sm:border-b-0 md:p-6">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-500/10 text-rose-500">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </span>
                <p className="text-sm font-medium text-secondary/65 md:text-base">{row.trad}</p>
              </div>
              <div className="flex items-start gap-3.5 bg-[#25CA22]/[0.02] p-5 md:p-6">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#25CA22]/15 text-[#25CA22]">
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <p className="text-sm font-semibold text-secondary md:text-base">{row.fde}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const CapabilitiesSection = () => (
  <section className="relative z-0 overflow-hidden border-t border-white/5 bg-[#061225] py-14 md:py-20">
    <div className="main-container relative z-10">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Sticky Header */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 lg:h-fit">
          <h2 className="text-3xl font-medium tracking-tight text-white md:text-5xl lg:leading-[1.1]">
            Everything Needed <br className="hidden lg:block" /> to Ship
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/70">
            Instead of hiring four different specialists, you get experienced engineers who can handle the full build from start to finish.
          </p>
        </div>

        {/* Right: Grid of Capabilities */}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {[
            {
              title: 'AI & Automation',
              desc: 'Build custom AI assistants, smart workflows, and tools that save your team hours every week.',
              icon: 'ns-shape-23',
              color: 'text-[#25CA22]',
            },
            {
              title: 'Software & Apps',
              desc: 'Build clean web apps, internal dashboards, and smooth integrations with your existing tools.',
              icon: 'ns-shape-41',
              color: 'text-[#7E57FD]',
            },
            {
              title: 'Clean Data Setup',
              desc: 'Connect and organize your company files and databases so your AI tools give accurate answers.',
              icon: 'ns-shape-35',
              color: 'text-[#25CA22]',
            },
            {
              title: 'Cloud & Security',
              desc: 'Set up safe, private cloud hosting and train your team so you stay in full control.',
              icon: 'ns-shape-8',
              color: 'text-[#7E57FD]',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="rounded-[24px] border border-white/10 bg-white/[0.03] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05]">
              <span className={`${item.icon} ${item.color} mb-4 block text-3xl`} />
              <h3 className="text-xl font-bold tracking-tight text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const WhenToUseSection = () => (
  <section className="bg-white py-14 md:py-20">
    <div className="main-container">
      <div className="mb-10 text-center md:mb-12">
        <h2 className={`${sectionTitleClass} mx-auto max-w-3xl`}>
          When a Dedicated Engineer Helps Most
        </h2>
        <p className={`${sectionTextClass} mx-auto mt-4 max-w-2xl`}>
          Common situations where adding an experienced AI engineer speeds everything up.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {[
          {
            title: 'Your AI demo needs to become a real tool',
            desc: 'Turn an early prototype into a reliable, secure system your team and customers can actually use every day.',
            accent: 'bg-[#7E57FD]',
          },
          {
            title: 'Your current team is stretched thin',
            desc: 'Add experienced AI and software skills right away without spending months trying to hire full-time.',
            accent: 'bg-[#25CA22]',
          },
          {
            title: 'You want AI inside your existing software',
            desc: 'Connect AI directly into the apps, spreadsheets, and workflows your business already runs on.',
            accent: 'bg-[#7E57FD]',
          },
          {
            title: 'You want your team to learn as we build',
            desc: 'Our engineers pair directly with your staff, share clean documentation, and hand everything over smoothly.',
            accent: 'bg-[#25CA22]',
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="rounded-[24px] border border-secondary/5 bg-[#f4f5f8]/70 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-secondary/15 hover:bg-white hover:shadow-md md:p-8">
            <div className="flex items-start gap-4">
              <div className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${item.accent}`} />
              <div>
                <h3 className="mb-2.5 text-xl font-bold leading-snug tracking-tight text-secondary">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-secondary/70 md:text-base">{item.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const FinalCTASection = () => (
  <section className="relative overflow-hidden border-t border-secondary/5 bg-white py-14 md:py-20">
    <div className="main-container relative z-10">
      <div className="mx-auto max-w-3xl rounded-[32px] border border-secondary/10 bg-[#f4f5f8] p-8 text-center md:p-14">
        <h2 className="text-3xl font-medium tracking-tight text-secondary md:text-5xl lg:leading-[1.1]">
          Need extra engineering <br className="hidden md:block" />
          <span className="text-secondary/45">power on your team?</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-secondary/70">
          Skip long hiring cycles. Book a free 30-minute call to tell us what you are building and get matched with the right engineer.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25CA22] px-8 py-3.5 text-sm font-bold text-[#061225] transition-colors hover:bg-secondary hover:text-white">
            <span>Book a Free Call</span>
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

const ForwardDeployedEngineerPageContent = () => {
  return (
    <main>
      <HeroSection />
      <TheDifferenceSection />
      <CapabilitiesSection />
      <WhenToUseSection />
      <FinalCTASection />
    </main>
  );
};

export default ForwardDeployedEngineerPageContent;
