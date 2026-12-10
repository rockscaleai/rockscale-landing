'use client';
import reviews from '@/data/json/testimonials/testimonials.json';
import Image from 'next/image';
import RevealAnimation from '../animation/RevealAnimation';

const outcomeLabels = [
  '70% Faster Contract Review',
  '12 Weeks to Production',
  'Board-Ready AI Strategy',
];

const Testimonial = () => {
  return (
    <section className="relative overflow-hidden bg-[#061225] py-24 md:py-32 lg:py-40">
      <div className="main-container relative z-10">
        {/* Header */}
        <div className="mx-auto mb-16 flex max-w-[800px] flex-col items-center text-center md:mb-20">
          <RevealAnimation delay={0.1}>
            <div className="mb-6">
              <span className="badge badge-green-v2">Testimonials</span>
            </div>
          </RevealAnimation>

          <RevealAnimation delay={0.2}>
            <h2 className="mb-6 text-4xl font-medium tracking-tight text-white md:text-5xl lg:text-[56px] lg:leading-[1.1]">
              Trusted by businesses building with AI.
            </h2>
          </RevealAnimation>

          <RevealAnimation delay={0.3}>
            <p className="mx-auto max-w-[650px] text-lg leading-relaxed text-white/70">
              From fast-moving startups to regulated enterprises, our clients trust RockScale to architect and accelerate their AI initiatives.
            </p>
          </RevealAnimation>
        </div>

        {/* Clean 3-Column Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {reviews.map((review, index) => {
            const isGreen = index % 2 === 0;
            const borderColor = isGreen ? 'hover:border-[#25CA22]/40' : 'hover:border-[#7E57FD]/40';
            const pillColor = isGreen
              ? 'border-[#25CA22]/25 bg-[#25CA22]/10 text-[#25CA22]'
              : 'border-[#7E57FD]/25 bg-[#7E57FD]/10 text-[#7E57FD]';

            return (
              <RevealAnimation key={review.id} delay={0.2 + index * 0.1}>
                <div
                  className={`group relative flex h-full flex-col overflow-hidden rounded-[24px] border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.05] ${borderColor}`}>
                  {/* Outcome Pill */}
                  <div className="mb-6">
                    <span className={`inline-flex rounded-full border px-3.5 py-1 text-xs font-semibold tracking-wide ${pillColor}`}>
                      {outcomeLabels[index] ?? 'Verified Outcome'}
                    </span>
                  </div>

                  {/* Review Text */}
                  <div className="flex-grow">
                    <p className="text-[16px] leading-relaxed text-white/80">
                      &quot;{review.quote}&quot;
                    </p>
                  </div>

                  {/* Author Info */}
                  <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                    <figure className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full ring-2 ring-white/10">
                      <Image
                        src={review.avatar}
                        fill
                        sizes="48px"
                        alt={review.name}
                        className="object-cover"
                      />
                    </figure>
                    <div>
                      <p className="text-[16px] font-semibold text-white">{review.name}</p>
                      <p className="text-[13px] text-white/50">{review.position}</p>
                    </div>
                  </div>
                </div>
              </RevealAnimation>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
