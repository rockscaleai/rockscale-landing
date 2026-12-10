'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const caseStudies = [
  {
    id: '2',
    projectName: 'AI Document Review Tool',
    industry: 'Financial Services',
    category: 'Automation',
    description:
      'Automatically reads, sorts, and checks data from complex financial documents and forms.',
    businessOutcome: 'Cut manual document review time by 85% with higher accuracy.',
  },
  {
    id: '3',
    projectName: 'Company Knowledge Assistant',
    industry: 'Professional Services',
    category: 'AI Assistant',
    description:
      'A private internal assistant connected to company handbooks, wikis, and files for instant answers.',
    businessOutcome: 'Saved staff an average of 4 hours every week searching for information.',
  },
  {
    id: '4',
    projectName: 'Retail Sales & Inventory Dashboard',
    industry: 'Retail',
    category: 'Data Engineering & Analytics',
    description:
      'A live dashboard bringing together sales, inventory, and customer trends across all store channels.',
    businessOutcome: 'Helped teams plan stock smarter, reducing out-of-stock items by 30%.',
  },
  {
    id: '5',
    projectName: 'Customer Support Assistant',
    industry: 'Technology',
    category: 'AI Assistant',
    description:
      'Helps support teams reply faster by drafting accurate answers using company help docs.',
    businessOutcome: 'Cut average customer response time by 40% while raising satisfaction.',
  },
  {
    id: '6',
    projectName: 'Sales Lead & Retention Tracker',
    industry: 'B2B SaaS',
    category: 'Analytics',
    description:
      'Scores incoming leads and flags at-risk accounts early based on real product usage.',
    businessOutcome: 'Lifted sales conversion rates by 25% by focusing on top leads first.',
  },
  {
    id: '7',
    projectName: 'Supply Chain Visibility Hub',
    industry: 'Manufacturing',
    category: 'Data Engineering & Analytics',
    description:
      'A central data hub tracking shipments, bottlenecks, and equipment health in real time.',
    businessOutcome: 'Spotted delays early and lowered annual logistics costs by 15%.',
  },
];

const HeroSection = () => (
  <section className="relative overflow-hidden bg-[#061225] pt-32 pb-16 md:pt-40 md:pb-20">
    <div className="main-container relative z-10 text-center">
      <h1 className="mx-auto max-w-4xl text-4xl font-medium tracking-tight text-white md:text-6xl lg:text-[68px] lg:leading-[1.08]">
        Real Work, <span className="text-[#25CA22]">Real Results</span>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">
        See how we help businesses organize their data, cut manual work, and build practical AI tools that pay off.
      </p>
    </div>
  </section>
);

const CaseStudyGrid = () => (
  <section className="bg-[#f4f5f8] py-14 md:py-20">
    <div className="main-container">
      {/* Featured: Qorebit AI */}
      <div className="mb-8">
        <Link
          href="#"
          className="group relative flex flex-col overflow-hidden rounded-[28px] border border-secondary/10 bg-white shadow-xs transition-all duration-300 hover:shadow-md lg:flex-row">
          <div className="flex flex-col justify-center p-8 md:p-12 lg:w-1/2">
            <h3 className="mb-4 text-3xl font-bold tracking-tight text-secondary md:text-4xl">
              Qorebit AI
            </h3>
            <p className="mb-6 text-base leading-relaxed text-secondary/70 md:text-lg">
              Our own AI platform that connects leading models (OpenAI, Anthropic, Google) in one place—making it faster and safer for businesses to build, manage, and control AI tools.
            </p>
            <div className="flex flex-wrap gap-2">
              {['Next.js', 'Node.js', 'OpenAI', 'Anthropic', 'PostgreSQL'].map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-[#f4f5f8] px-3.5 py-1 text-xs font-semibold text-secondary/75">
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="relative min-h-[280px] overflow-hidden bg-[#061225] p-6 md:p-8 lg:w-1/2 flex items-center justify-center">
            <div className="w-full max-w-md overflow-hidden rounded-2xl border border-white/10 shadow-2xl">
              <Image
                src="/images/qorebit-img.png"
                alt="Qorebit AI Platform"
                width={600}
                height={420}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </Link>
      </div>

      {/* Grid of remaining case studies */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {caseStudies.map((study) => (
          <Link
            key={study.id}
            href="#"
            className="flex flex-col justify-between overflow-hidden rounded-[24px] border border-secondary/10 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md">
            <div>
              <div className="mb-5 flex flex-wrap gap-2">
                <span className="rounded-full border border-secondary/10 bg-[#f4f5f8] px-3 py-1 text-[11px] font-semibold text-secondary/70">
                  {study.industry}
                </span>
                <span className="rounded-full border border-secondary/10 bg-[#f4f5f8] px-3 py-1 text-[11px] font-semibold text-secondary/70">
                  {study.category}
                </span>
              </div>
              <h3 className="mb-2.5 text-xl font-bold tracking-tight text-secondary">
                {study.projectName}
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-secondary/70">
                {study.description}
              </p>
            </div>

            <div className="mt-auto border-t border-secondary/10 pt-5">
              <p className="mb-1 text-xs font-bold uppercase tracking-wider text-[#25CA22]">
                Result
              </p>
              <p className="text-sm font-medium text-secondary/90">{study.businessOutcome}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  </section>
);

const FinalCTASection = () => (
  <section className="relative overflow-hidden bg-[#061225] py-16 md:py-24">
    <div className="main-container relative z-10 text-center">
      <h2 className="mx-auto max-w-3xl text-3xl font-medium tracking-tight text-white md:text-5xl lg:text-[60px] lg:leading-[1.08]">
        Let&apos;s build your next <br className="hidden md:block" />
        <span className="text-[#25CA22]">success story</span>
      </h2>
      <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-white/70">
        Book a free 30-minute call with our team to talk through your goals and see what AI can do for your business.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/contact-us"
          className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25CA22] px-8 py-3.5 text-sm font-bold text-[#061225] transition-colors hover:bg-white hover:text-[#061225]">
          <span>Book a Free AI Call</span>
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
      </div>
    </div>
  </section>
);

const CaseStudiesPageContent = () => {
  return (
    <div className="bg-white">
      <HeroSection />
      <CaseStudyGrid />
      <FinalCTASection />
    </div>
  );
};

export default CaseStudiesPageContent;
