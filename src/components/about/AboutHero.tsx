'use client';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';
import Image from 'next/image';
import aboutHeroBg from '@public/images/rockscale-about-hero-bg.jpg';

const AboutHero = () => {
  return (
    <section
      className="relative z-0 overflow-hidden bg-secondary pt-36 pb-20 md:pt-44 md:pb-24 lg:pt-48 lg:pb-28"
      aria-labelledby="about-hero-heading"
    >
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 -z-20">
        <Image
          src={aboutHeroBg}
          alt="RockScale AI team and engineering"
          fill
          priority
          className="object-cover opacity-80"
          quality={100}
        />
      </div>
      <div className="absolute inset-0 -z-10 bg-secondary/80" />

      {/* Main Content */}
      <div className="main-container relative z-10">
        <div className="mx-auto max-w-[860px] text-center">
          <RevealAnimation delay={0.1}>
            <h1
              id="about-hero-heading"
              className="mb-6 text-5xl font-medium tracking-tight text-white md:text-6xl lg:text-7xl xl:leading-[1.08]"
            >
              Building Practical AI <br className="hidden sm:block" />
              <span className="text-[#25CA22]">With Real Impact</span>
            </h1>
          </RevealAnimation>

          <RevealAnimation delay={0.2}>
            <p className="mx-auto mb-10 max-w-[660px] text-lg leading-relaxed text-white/80 md:text-xl">
              We are an AI consulting and software engineering company helping businesses plan, build, and launch practical AI tools that save time and drive real growth.
            </p>
          </RevealAnimation>

          <RevealAnimation delay={0.3}>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <LinkButton
                href="/contact-us"
                className="btn btn-md w-[85%] border-none bg-[#25CA22] font-semibold text-secondary transition-colors duration-300 hover:bg-white hover:text-secondary sm:w-auto"
              >
                Book a Free AI Call
              </LinkButton>
              <LinkButton
                href="/services"
                className="btn btn-md w-[85%] border border-white/20 bg-white/5 text-white transition-colors duration-300 hover:border-white/30 hover:bg-white/10 sm:w-auto"
              >
                See Our Services
              </LinkButton>
            </div>
          </RevealAnimation>
        </div>
      </div>

      {/* Wave Transition */}
      <div className="absolute bottom-0 left-0 w-full translate-y-px">
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="h-12 w-full md:h-20" fill="none">
          <path d="M0 80 L0 40 Q360 0 720 40 Q1080 80 1440 40 L1440 80 Z" className="fill-background-3 dark:fill-background-7" />
        </svg>
      </div>
    </section>
  );
};

AboutHero.displayName = 'AboutHero';
export default AboutHero;
