'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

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
        Custom AI Software <br className="hidden md:block" />
        <span className="text-[#25CA22]">Built for Your Team</span>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">
        We build practical AI apps, smart assistants, and automated workflows that cut manual work and plug straight into the tools you already use.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/contact-us"
          className="inline-flex items-center justify-center rounded-full bg-[#25CA22] px-8 py-3.5 text-sm font-bold text-[#061225] transition-colors hover:bg-white hover:text-[#061225]">
          Book a Free AI Call
        </Link>
        <Link
          href="#what-we-build"
          className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-8 py-3.5 text-sm font-bold text-white transition-colors hover:border-white/30 hover:bg-white/10">
          See What We Build
        </Link>
      </div>
    </div>
  </section>
);

const WhatWeBuildSection = () => (
  <section id="what-we-build" className="bg-[#f4f5f8] py-14 md:py-20">
    <div className="main-container">
      <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between md:mb-12">
        <div className="max-w-2xl">
          <h2 className={sectionTitleClass}>What We Build</h2>
        </div>
        <p className={`${sectionTextClass} max-w-xl`}>
          Tailored AI software designed around your daily operations—simple for your team to use and reliable from day one.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[
          {
            title: 'Custom AI Apps',
            desc: 'Software built around your specific workflows to speed up daily tasks and reduce errors.',
            icon: 'ns-shape-8',
            color: 'text-[#7E57FD]',
          },
          {
            title: 'Team Assistants',
            desc: 'Smart helpers that assist your staff with writing, research, customer replies, and daily decisions.',
            icon: 'ns-shape-23',
            color: 'text-[#25CA22]',
          },
          {
            title: 'Task Automation',
            desc: 'AI agents that handle multi-step work automatically across your existing tools and data.',
            icon: 'ns-shape-41',
            color: 'text-[#7E57FD]',
          },
          {
            title: 'Company Knowledge Search',
            desc: 'Private AI search that finds accurate answers directly from your own files, docs, and policies.',
            icon: 'ns-shape-35',
            color: 'text-[#25CA22]',
          },
          {
            title: 'Document Processing',
            desc: 'Tools that read, sort, summarize, and pull key details out of PDFs, invoices, and forms automatically.',
            icon: 'ns-shape-42',
            color: 'text-[#7E57FD]',
          },
          {
            title: 'Tool Integrations',
            desc: 'Connect AI directly into your CRM, email, helpdesk, or internal software without switching platforms.',
            icon: 'ns-shape-33',
            color: 'text-[#25CA22]',
          },
        ].map((item, idx) => (
          <div
            key={idx}
            className="group flex flex-col justify-between rounded-[24px] border border-secondary/5 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-secondary/15 hover:shadow-md">
            <div>
              <span className={`${item.icon} ${item.color} mb-5 block text-3xl`} />
              <h3 className="text-xl font-semibold tracking-tight text-secondary">{item.title}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-secondary/70">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const IdeaToProductionSection = () => (
  <section className="relative z-0 overflow-hidden border-t border-white/5 bg-[#061225] py-14 md:py-20">
    <div className="main-container relative z-10">
      <div className="mb-12 text-center">
        <h2 className={`${sectionTitleDarkClass} mx-auto max-w-3xl`}>From Idea to Launch</h2>
        <p className={`${sectionTextDarkClass} mx-auto mt-4 max-w-2xl`}>
          A clear, four-step process to make sure your AI software is safe, accurate, and easy for your team to adopt.
        </p>
      </div>

      <div className="relative mx-auto max-w-4xl">
        <div className="absolute left-6 top-8 hidden h-[calc(100%-80px)] w-[2px] rounded-full bg-[#25CA22] md:block" />

        <div className="grid gap-6">
          {[
            {
              phase: 'Understand & Design',
              desc: 'We map out the workflow, talk to the people who will use it, and design a clear, simple solution.',
              accent: 'bg-[#7E57FD]',
              textAccent: 'text-[#7E57FD]',
            },
            {
              phase: 'Build & Connect',
              desc: 'We build the software and connect it safely to your existing tools, files, and databases.',
              accent: 'bg-[#25CA22]',
              textAccent: 'text-[#25CA22]',
            },
            {
              phase: 'Test & Secure',
              desc: 'We test every answer for accuracy, speed, and privacy so your team can rely on it.',
              accent: 'bg-[#7E57FD]',
              textAccent: 'text-[#7E57FD]',
            },
            {
              phase: 'Launch & Improve',
              desc: 'We roll it out to your team, train your staff, and keep refining performance over time.',
              accent: 'bg-[#25CA22]',
              textAccent: 'text-[#25CA22]',
            },
          ].map((item, index) => (
            <div
              key={item.phase}
              className="group relative z-10 grid gap-5 md:grid-cols-[56px_1fr] md:gap-8">
              <div className="hidden justify-center pt-2 md:flex">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold text-white ${item.accent}`}>
                  {index + 1}
                </div>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/[0.03] p-6 md:p-7 transition-all duration-300 hover:border-white/20 hover:bg-white/[0.05]">
                <div className="mb-3 flex items-center gap-3">
                  <span className={`text-xs font-bold uppercase tracking-wider ${item.textAccent}`}>
                    Step 0{index + 1}
                  </span>
                  <span className="h-px w-6 bg-white/20" />
                  <h3 className="text-xl font-bold tracking-tight text-white">{item.phase}</h3>
                </div>
                <p className="text-base leading-relaxed text-white/70">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const CapabilitiesSection = () => (
  <section className="bg-white py-14 md:py-20">
    <div className="main-container">
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Sticky Header */}
        <div className="lg:col-span-5 lg:sticky lg:top-32 lg:h-fit">
          <h2 className="text-3xl font-medium tracking-tight text-secondary md:text-5xl lg:leading-[1.1]">
            Software built to <br className="hidden lg:block" /> last and scale
          </h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-secondary/70">
            We combine solid software engineering with modern AI so your tools stay fast, accurate, and easy to maintain as your business grows.
          </p>

          <div className="mt-8 flex max-w-md flex-wrap gap-2 border-t border-secondary/10 pt-6">
            {['Python', 'TypeScript', 'OpenAI', 'Anthropic', 'AWS', 'Google Cloud', 'Azure'].map(
              (tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-secondary/10 bg-[#f4f5f8] px-3.5 py-1.5 text-xs font-semibold text-secondary/70">
                  {tech}
                </span>
              )
            )}
          </div>
        </div>

        {/* Right: 4 Clean Cards */}
        <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
          {[
            {
              title: 'Right AI for the Job',
              icon: 'ns-shape-23',
              items: ['Best model for your budget', 'No vendor lock-in', 'Custom tuning when needed'],
              color: 'text-[#7E57FD]',
              dot: 'bg-[#7E57FD]',
            },
            {
              title: 'Connected Workflows',
              icon: 'ns-shape-41',
              items: ['Plugs into your existing apps', 'Automated multi-step tasks', 'Human approval controls'],
              color: 'text-[#25CA22]',
              dot: 'bg-[#25CA22]',
            },
            {
              title: 'Safety & Accuracy',
              icon: 'ns-shape-8',
              items: ['Thorough accuracy testing', 'Private data protection', 'Clear usage monitoring'],
              color: 'text-[#7E57FD]',
              dot: 'bg-[#7E57FD]',
            },
            {
              title: 'Fast & Cost-Effective',
              icon: 'ns-shape-35',
              items: ['Quick response times', 'Smart cost controls', 'Easy for your team to own'],
              color: 'text-[#25CA22]',
              dot: 'bg-[#25CA22]',
            },
          ].map((category, idx) => (
            <div
              key={idx}
              className="rounded-[24px] border border-secondary/5 bg-[#f4f5f8]/70 p-7 transition-all duration-300 hover:border-secondary/15 hover:bg-white hover:shadow-md">
              <span className={`${category.icon} ${category.color} mb-4 block text-3xl`} />
              <h3 className="mb-4 text-lg font-bold tracking-tight text-secondary">
                {category.title}
              </h3>
              <ul className="space-y-2.5">
                {category.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5">
                    <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${category.dot}`} />
                    <span className="text-sm font-medium text-secondary/75">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const QorebitSection = () => (
  <section className="relative z-0 overflow-hidden bg-[#061225] py-14 md:py-20">
    <div className="main-container relative z-10">
      <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03]">
        <div className="grid gap-10 p-8 md:p-12 lg:grid-cols-2 lg:items-center">
          <div>
            <h3 className="text-3xl font-medium tracking-tight text-white md:text-4xl lg:leading-[1.15]">
              Built Faster With Our Own Platform:{' '}
              <span className="text-[#25CA22]">Qorebit AI</span>
            </h3>
            <p className="mt-5 text-base leading-relaxed text-white/75 md:text-lg">
              Qorebit AI is our own platform that brings AI models, private company data, and safety controls into one place—helping us build and launch reliable AI tools for your business faster.
            </p>

            <div className="mt-6 mb-8 flex flex-wrap gap-2.5">
              {['Model Switching', 'Private Data Search', 'Safety Controls', 'Live Monitoring'].map(
                (feature) => (
                  <span
                    key={feature}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-white/80">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#25CA22]" />
                    {feature}
                  </span>
                )
              )}
            </div>

            <Link
              href="/products/qorebit-ai"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25CA22] px-7 py-3.5 text-sm font-bold text-[#061225] transition-colors hover:bg-white hover:text-[#061225]">
              <span>Explore Qorebit AI</span>
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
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

          <div className="relative flex justify-center lg:justify-end">
            <div className="w-full max-w-[600px] overflow-hidden rounded-[24px] border border-white/10 bg-[#0a162b] shadow-2xl">
              <Image
                src="/images/qorebit-img.png"
                alt="Qorebit AI Platform"
                width={700}
                height={500}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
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
          Have an AI idea?{' '}
          <span className="text-secondary/45">Let&apos;s build it.</span>
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-secondary/70">
          Book a free 30-minute call with our team to talk through what you want to build and the fastest way to launch it.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact-us"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#25CA22] px-8 py-3.5 text-sm font-bold text-[#061225] transition-colors hover:bg-secondary hover:text-white">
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

const AIPoweredSoftwareDevelopmentPageContent = () => {
  return (
    <main>
      <HeroSection />
      <WhatWeBuildSection />
      <IdeaToProductionSection />
      <CapabilitiesSection />
      <QorebitSection />
      <FinalCTASection />
    </main>
  );
};

export default AIPoweredSoftwareDevelopmentPageContent;
