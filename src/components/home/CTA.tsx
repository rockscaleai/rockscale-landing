'use client';
import RevealAnimation from '../animation/RevealAnimation';
import LinkButton from '../ui/button/LinkButton';

const CTA = () => {
  return (
    <section className="relative overflow-hidden border-t border-secondary/10 bg-[#f4f5f8] py-16 md:py-20">
      
      {/* ── Background Noise & Subtle Accents ── */}
      <div className="absolute inset-0 z-0 bg-[url('/images/noise.png')] opacity-[0.03] mix-blend-multiply" />
      
      {/* Subtle abstract geometric lines in the background */}
      <div className="absolute left-0 top-0 z-0 h-full w-full opacity-30">
        <svg className="absolute left-[-10%] top-[-20%] h-[150%] w-[120%]" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,100 C30,70 70,30 100,0 L100,100 Z" fill="#7E57FD" opacity="0.04" />
          <path d="M0,0 C30,40 70,80 100,100 L0,100 Z" fill="#25CA22" opacity="0.03" />
        </svg>
      </div>

      <div className="main-container relative z-10">
        <div className="mx-auto flex max-w-[800px] flex-col items-center text-center">
          <RevealAnimation delay={0.2}>
            <h2 className="mb-6 text-4xl font-medium tracking-tight text-secondary md:text-5xl lg:text-[56px] lg:leading-[1.1]">
              Ready to put AI to work in your business?
            </h2>
          </RevealAnimation>
          
          <RevealAnimation delay={0.3}>
            <p className="mx-auto mb-10 max-w-[680px] text-lg leading-relaxed text-secondary/70">
              Book a free 30-minute call with our team. We will look at your daily workflows and show you the simplest, fastest ways AI can save you time and money.
            </p>
          </RevealAnimation>
          
          <RevealAnimation delay={0.4}>
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <LinkButton
                href="/contact-us"
                className="btn btn-md bg-[#25CA22] font-semibold text-secondary transition-all hover:-translate-y-1 hover:bg-[#20b21e] hover:text-white hover:shadow-[0_10px_20px_rgba(37,202,34,0.3)] sm:w-auto"
              >
                Book a Free AI Call
              </LinkButton>
              <LinkButton
                href="/services"
                className="btn btn-md border-2 border-secondary/10 bg-transparent font-semibold text-secondary transition-all hover:-translate-y-1 hover:border-secondary/30 hover:bg-white hover:shadow-sm sm:w-auto"
              >
                See Our Services
              </LinkButton>
            </div>
          </RevealAnimation>
          
          {/* Trust signals */}
          <RevealAnimation delay={0.5}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 border-t border-secondary/10 pt-6">
              <p className="flex items-center text-[15px] font-medium text-secondary/60">
                <span className="mr-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#25CA22]/20 text-[10px] text-[#25CA22]">✓</span>
                No commitment required
              </p>
              <p className="flex items-center text-[15px] font-medium text-secondary/60">
                <span className="mr-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#25CA22]/20 text-[10px] text-[#25CA22]">✓</span>
                Response within 24 hours
              </p>
              <p className="flex items-center text-[15px] font-medium text-secondary/60">
                <span className="mr-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#25CA22]/20 text-[10px] text-[#25CA22]">✓</span>
                Strict confidentiality
              </p>
            </div>
          </RevealAnimation>

        </div>
      </div>
    </section>
  );
};

export default CTA;
