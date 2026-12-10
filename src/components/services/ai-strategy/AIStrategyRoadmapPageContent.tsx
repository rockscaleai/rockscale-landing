'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import CTA from '@/components/shared/cta/CTA';
import Image from 'next/image';
import Link from 'next/link';

const phases = [
  {
    num: '1',
    title: 'Review Your Business',
    desc: 'We look at your daily workflows, tools, and data to see what is working and where AI can help most.',
    highlight: false,
  },
  {
    num: '2',
    title: 'Pick the Best Ideas',
    desc: 'We rank the best AI opportunities by time saved, cost, and ease of launch so you focus on quick wins first.',
    highlight: false,
  },
  {
    num: '3',
    title: 'Choose the Right Tools',
    desc: 'We recommend the simplest, safest AI models and software for your budget—with no vendor lock-in.',
    highlight: false,
  },
  {
    num: '4',
    title: 'Build Your Action Plan',
    desc: 'You get a clear step-by-step roadmap with realistic timelines, budget estimates, and next steps.',
    highlight: true,
  },
];

const deliverables = [
  {
    title: 'Ranked List of AI Ideas',
    desc: 'A clear list of where AI will save the most time and money in your business, ordered by impact.',
  },
  {
    title: 'Tool & Security Plan',
    desc: 'Straightforward recommendations on which AI tools to use and how to keep your company data private.',
  },
  {
    title: 'Data Health Check',
    desc: 'An honest look at your current files and systems, plus what needs to be organized before building.',
  },
  {
    title: 'Step-by-Step Timeline & Budget',
    desc: 'A practical plan showing how to go from first test to full launch—with clear costs at every stage.',
  },
];

const AIStrategyRoadmapPageContent = () => {
  return (
    <main className="bg-white">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-[#061225] pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="main-container relative z-10 flex flex-col items-center text-center">
          <RevealAnimation delay={0.1}>
            <h1 className="mb-6 max-w-4xl text-4xl font-medium tracking-tight text-white md:text-6xl lg:text-[68px] lg:leading-[1.08]">
              Turn AI Ideas Into <br />
              <span className="text-[#25CA22]">Real Business Results</span>
            </h1>
          </RevealAnimation>

          <RevealAnimation delay={0.2}>
            <p className="mx-auto mb-8 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">
              Most AI projects stall because teams start with tools instead of goals. We help you choose the right use cases and build a clear, practical plan before you spend a dollar building.
            </p>
          </RevealAnimation>

          <RevealAnimation delay={0.3}>
            <Link
              href="/contact-us"
              className="btn btn-md rounded-full border-none bg-[#25CA22] px-8 py-3.5 font-semibold text-[#061225] transition-colors hover:bg-white hover:text-[#061225]"
            >
              Book a Free Strategy Call
            </Link>
          </RevealAnimation>
        </div>
      </section>

      {/* 2. The Core Challenge */}
      <section className="bg-[#f4f5f8] py-14 md:py-20">
        <div className="main-container max-w-5xl">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <RevealAnimation delay={0.15} direction="right">
              <div className="relative aspect-square overflow-hidden rounded-[28px] shadow-xl">
                <Image
                  src="/images/premium_ai_consulting_enterprise.jpg"
                  alt="AI Strategy Consulting"
                  fill
                  className="object-cover"
                />
              </div>
            </RevealAnimation>

            <RevealAnimation delay={0.25} direction="left">
              <div>
                <h2 className="mb-5 text-3xl font-bold leading-tight text-secondary md:text-4xl">
                  Good AI starts with a <span className="text-[#25CA22]">clear plan.</span>
                </h2>
                <p className="mb-5 text-[17px] leading-relaxed text-secondary/70">
                  Many companies rush to buy AI tools without knowing if their data is ready or which workflows will actually save time.
                </p>
                <p className="text-[17px] leading-relaxed text-secondary/70">
                  Our AI Strategy service keeps you focused on what matters. We make sure every dollar you invest in AI solves a real problem and pays off for your team.
                </p>
              </div>
            </RevealAnimation>
          </div>
        </div>
      </section>

      {/* 3. The 4-Step Plan */}
      <section className="bg-white py-14 md:py-20">
        <div className="main-container">
          <RevealAnimation delay={0.15} direction="up">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight text-secondary md:text-5xl">
                Our 4-Step Strategy Plan
              </h2>
              <p className="text-lg text-secondary/70">
                A simple, practical process to find the best AI opportunities and map out how to launch them.
              </p>
            </div>
          </RevealAnimation>

          <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2">
            {phases.map((phase, idx) => (
              <RevealAnimation key={phase.num} delay={0.15 + idx * 0.08} direction="up">
                <div className="h-full rounded-[24px] border border-secondary/5 bg-[#f4f5f8] p-8 transition-all hover:border-[#25CA22]/30 hover:shadow-md">
                  <div className="mb-5 flex items-center gap-4">
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-lg font-bold ${
                        phase.highlight
                          ? 'bg-[#25CA22] text-secondary'
                          : 'bg-secondary text-white'
                      }`}
                    >
                      {phase.num}
                    </div>
                    <h3 className="text-xl font-bold text-secondary md:text-2xl">{phase.title}</h3>
                  </div>
                  <p className="leading-relaxed text-secondary/70">{phase.desc}</p>
                </div>
              </RevealAnimation>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Deliverables */}
      <section className="overflow-hidden bg-[#061225] py-16 text-white md:py-20">
        <div className="main-container max-w-4xl">
          <RevealAnimation delay={0.15}>
            <h2 className="mb-10 text-center text-3xl font-bold md:text-4xl">
              What You Walk Away With
            </h2>
          </RevealAnimation>

          <div className="space-y-4">
            {deliverables.map((item, index) => (
              <div
                key={index}
                className="flex flex-col gap-4 rounded-[20px] border border-white/10 bg-white/5 p-6 md:flex-row md:items-center md:gap-6"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25CA22]/20 text-[#25CA22]">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <div>
                  <h4 className="mb-1 text-lg font-bold text-white md:text-xl">{item.title}</h4>
                  <p className="text-white/75">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CTA */}
      <CTA
        className="bg-white py-14 md:py-20"
        ctaHeading="Ready to build your AI plan?"
        description="Stop guessing and start building with confidence. Book a free call with our team to map out your next steps."
        ctaBtnText="Book a Free Strategy Call"
        btnClass="hover:bg-black"
      />
    </main>
  );
};

export default AIStrategyRoadmapPageContent;
