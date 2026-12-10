'use client';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef } from 'react';
import RevealAnimation from '../animation/RevealAnimation';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const steps = [
  {
    id: '01',
    timeframe: 'Weeks 1–2',
    title: 'Understand Your Business',
    description: 'We look at your daily workflows and data to find where AI will save the most time and bring real value.',
    color: '#7E57FD',
  },
  {
    id: '02',
    timeframe: 'Weeks 2–3',
    title: 'Create a Clear Plan',
    description: 'We map out the right tools, budget, and timeline so you know exactly what we are building and why.',
    color: '#25CA22',
  },
  {
    id: '03',
    timeframe: 'Weeks 3–5',
    title: 'Get Your Data Ready',
    description: 'We organize and connect your existing files and systems so your AI tools have clean, accurate information.',
    color: '#7E57FD',
  },
  {
    id: '04',
    timeframe: 'Weeks 5–8',
    title: 'Build & Test Your AI Tools',
    description: 'We build your custom AI assistants and automations, testing them carefully to make sure they are reliable.',
    color: '#25CA22',
  },
  {
    id: '05',
    timeframe: 'Weeks 8–10',
    title: 'Launch Safely',
    description: 'We launch everything into your own secure environment so your team can start using it right away.',
    color: '#7E57FD',
  },
  {
    id: '06',
    timeframe: 'Ongoing',
    title: 'Improve & Train Your Team',
    description: 'We keep monitoring performance and costs while training your team to run and grow the tools with confidence.',
    color: '#25CA22',
  },
];

const Journey = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (lineRef.current) {
        gsap.to(lineRef.current, {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 50%',
            end: 'bottom 80%',
            scrub: 1,
          },
        });
      }
    },
    { scope: containerRef }
  );

  return (
    <section className="relative overflow-hidden bg-[#f4f5f8] py-16 md:py-20 lg:py-24" aria-label="AI Transformation Journey">
      
      {/* ── Background Noise ── */}
      <div className="absolute inset-0 z-0 bg-[url('/images/noise.png')] opacity-[0.03] mix-blend-multiply" />

      <div className="main-container relative z-10" ref={containerRef}>
        {/* Header */}
        <div className="mx-auto mb-12 max-w-[800px] text-center md:mb-16">
          <div className="space-y-6">
            <RevealAnimation delay={0.2}>
              <h2 className="text-4xl font-medium tracking-tight text-secondary md:text-5xl lg:text-[56px] lg:leading-[1.1]">
                How we bring AI into your business
              </h2>
            </RevealAnimation>
            <RevealAnimation delay={0.3}>
              <p className="mx-auto max-w-[650px] text-lg leading-relaxed text-secondary/70">
                A simple, clear process—from understanding your goals to launching working AI tools and training your team.
              </p>
            </RevealAnimation>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative mx-auto max-w-[850px]">
          
          {/* Background Track Line */}
          <div className="absolute left-[39px] top-[10px] bottom-[20px] hidden w-[2px] bg-secondary/10 md:block" />
          
          {/* Animated Fill Line */}
          <div 
            ref={lineRef}
            className="absolute left-[39px] top-[10px] bottom-[20px] hidden w-[2px] bg-[#25CA22] md:block origin-top scale-y-0" 
          />

          <div className="space-y-5 md:space-y-6">
            {steps.map((step, index) => {
              const isGreen = step.color === '#25CA22';
              const textHighlight = isGreen ? 'text-[#25CA22]' : 'text-[#7E57FD]';
              const borderHighlight = isGreen ? 'group-hover:border-[#25CA22]/30' : 'group-hover:border-[#7E57FD]/30';
              const shadowHighlight = isGreen ? 'group-hover:shadow-[0_15px_40px_rgba(37,202,34,0.15)]' : 'group-hover:shadow-[0_15px_40px_rgba(126,87,253,0.15)]';
              const indicatorBg = isGreen ? 'bg-[#25CA22]' : 'bg-[#7E57FD]';

              return (
                <RevealAnimation key={step.id} delay={0.2 + (index * 0.1)}>
                  <div className="group relative flex flex-col gap-6 md:flex-row md:items-stretch md:gap-12">
                    
                    {/* Desktop Node Indicator */}
                    <div className="relative z-10 hidden md:flex w-[80px] shrink-0 items-start justify-center pt-2">
                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-[#f4f5f8] bg-white text-lg font-bold text-secondary shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:shadow-md">
                        {step.id}
                        {/* Glow dot behind number on hover */}
                        <div className={`absolute inset-0 -z-10 rounded-xl opacity-0 blur-md transition-opacity duration-500 group-hover:opacity-40 ${indicatorBg}`} />
                      </div>
                    </div>

                    {/* Mobile Node Indicator */}
                    <div className="inline-flex w-fit items-center gap-2 rounded-full bg-white px-5 py-2 shadow-sm md:hidden">
                       <span className={`text-sm font-bold tracking-widest ${textHighlight}`}>STEP {step.id}</span>
                    </div>

                    {/* Content Card */}
                    <div className={`flex-grow rounded-[24px] border border-transparent bg-white p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-500 ease-out md:p-10 ${borderHighlight} ${shadowHighlight} hover:-translate-y-1`}>
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <h3 className="text-2xl font-semibold tracking-tight text-secondary md:text-[26px]">
                          {step.title}
                        </h3>
                        <span className={`rounded-full bg-[#f4f5f8] px-3 py-1 text-xs font-semibold tracking-wide ${textHighlight}`}>
                          {step.timeframe}
                        </span>
                      </div>
                      <p className="text-[17px] leading-relaxed text-secondary/70">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </RevealAnimation>
              );
            })}
          </div>
        </div>
        
      </div>
    </section>
  );
};

Journey.displayName = 'Journey';
export default Journey;
