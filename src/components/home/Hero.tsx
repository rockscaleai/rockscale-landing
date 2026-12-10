'use client';

import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';
import heroBg from '@public/images/rockscale-hero-bg.jpg';

const Hero = () => {
  return (
    <section
      className="relative z-0 overflow-hidden pt-36 pb-20 md:pt-44 md:pb-24 lg:pt-48 lg:pb-28"
      id="home-hero">
      
      {/* ── Background Image & Overlays ── */}
      <div className="absolute inset-0 -z-20">
        <Image
          src={heroBg}
          alt="Enterprise AI Architecture"
          fill
          priority
          className="object-cover"
          quality={100}
        />
      </div>
      
      {/* Dark overlay to ensure text readability */}
      <div className="absolute inset-0 -z-10 bg-secondary/80" />

      {/* ── Main Content (Center Aligned) ── */}
      <div className="main-container relative z-10 flex flex-col items-center text-center">
        <RevealAnimation delay={0.2}>
          <h1 className="mx-auto mb-8 max-w-[900px] text-5xl font-medium tracking-tight text-white md:text-6xl lg:text-7xl xl:text-[84px] xl:leading-[1.05]">
            Build Practical AI <br className="hidden md:block" />
            <span className="text-[#25CA22]">That Works for Your Business.</span>
          </h1>
        </RevealAnimation>

        <RevealAnimation delay={0.3}>
          <p className="mx-auto mb-10 max-w-[700px] text-lg leading-relaxed text-white/80 md:text-xl">
            We help businesses use AI to save time, cut manual work, and make better decisions—without the complexity.
          </p>
        </RevealAnimation>

        <RevealAnimation delay={0.4}>
          <div className="flex w-full flex-col items-center justify-center gap-4 sm:flex-row">
            <LinkButton
              href="/contact-us"
              className="btn btn-md w-full border-none bg-[#25CA22] font-semibold text-secondary transition-colors duration-300 hover:bg-white hover:text-secondary sm:w-auto"
            >
              Book a Free AI Call
            </LinkButton>
            <LinkButton
              href="/services"
              className="btn btn-md w-full border border-white/20 bg-white/5 text-white transition-colors duration-300 hover:border-white/30 hover:bg-white/10 sm:w-auto"
            >
              See Our Services
            </LinkButton>
          </div>
        </RevealAnimation>
        
        {/* ── Sub-trust indicators (Center Aligned) ── */}
        <RevealAnimation delay={0.6}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-white/60">
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 text-[#25CA22]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              Custom AI Tools &amp; Automation
            </span>
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 text-[#25CA22]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              Clean &amp; Reliable Data
            </span>
            <span className="flex items-center gap-2">
              <svg className="h-4 w-4 text-[#25CA22]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              Safe &amp; Private Setup
            </span>
          </div>
        </RevealAnimation>
      </div>

      {/* ── Wave Transition ── */}
      <div className="absolute bottom-0 left-0 w-full translate-y-px">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="h-12 w-full md:h-20" fill="none">
          <path d="M0 80 L0 40 Q360 0 720 40 Q1080 80 1440 40 L1440 80 Z" className="fill-background-3 dark:fill-background-7" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
