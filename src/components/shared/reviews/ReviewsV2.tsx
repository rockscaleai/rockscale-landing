'use client';

import RevealAnimation from '@/components/animation/RevealAnimation';
import LinkButton from '@/components/ui/button/LinkButton';
import reviews from '@/data/json/testimonials/testimonials.json';
import Image from 'next/image';
import 'swiper/css';
import { Autoplay } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import GradientOverlay from './GradientOverlay';

const AVATAR_COLORS = [
  'bg-[#FFB9A2]',
  'bg-[#83E7EE]',
  'bg-[#C6F56F]',
  'bg-[#FFD6A5]',
];
const pickAvatarColor = (i: number) => AVATAR_COLORS[i % AVATAR_COLORS.length];

type Review = {
  id?: string | number;
  name: string;
  title?: string;
  quote: string;
  avatar?: string;
  position?: string;
};

const ReviewsV2 = () => {
  return (
    <section className="py-16 md:py-[90px] lg:py-[100px]">
      <div className="main-container">
        <div className="space-y-10 md:space-y-[70px]">
          <div className="space-y-3 text-center">
            <RevealAnimation delay={0.2}>
              <span className="badge badge-cyan mb-5">Customer Success</span>
            </RevealAnimation>

            <RevealAnimation delay={0.1}>
              <h2>Real people. Real results.</h2>
            </RevealAnimation>
            <RevealAnimation delay={0.2}>
              <p className="mx-auto max-w-[472px] md:w-full">
                “Nextsaas delivered our entire platform ahead of schedule—flawless execution and real partnership.”
              </p>
            </RevealAnimation>
          </div>

          <RevealAnimation delay={0.4}>
            <div className="relative">
              <Swiper
                spaceBetween={30}
                slidesPerView={3}
                centeredSlides={true}
                loop={true}
                speed={1500}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                }}
                modules={[Autoplay]}
                navigation={false}
                pagination={false}
                scrollbar={false}
                className="swiper reviews-swiper">
                <div className="swiper-wrapper">
                  {reviews.map((review: Review, i: number) => {
                    const figureBg = pickAvatarColor(i);

                    return (
                      <SwiperSlide className="swiper-slide" key={review.id ?? `${review.name}-${i}`}>
                        <div className="dark:bg-background-6 relative z-0 flex flex-col gap-y-8 overflow-hidden rounded-[20px] bg-white p-8">
                          {/* Gradient overlay for active slide */}
                          <GradientOverlay />

                          <figure className={`inline-block size-14 rounded-full ${figureBg} relative overflow-hidden`}>
                            <Image
                              src={review.avatar ?? 'images/ns-avatar-1.png'}
                              alt={review.name ?? 'avatar'}
                              className="max-w-full"
                              width={56}
                              height={56}
                            />
                          </figure>

                          <p className="text-secondary/60 dark:text-accent/60 review-text line-clamp-2">{`"${review.quote}"`}</p>

                          <div>
                            <p className="text-secondary dark:text-accent review-name text-lg leading-[1.5] font-medium">
                              {review.name}
                            </p>
                            {review.position && (
                              <p className="text-secondary/60 dark:text-accent/60 text-tagline-2 review-title">
                                {review.position}
                              </p>
                            )}
                          </div>
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </div>
              </Swiper>
            </div>
          </RevealAnimation>
        </div>

        <RevealAnimation delay={0.5}>
          <div className="mt-10 text-center lg:mt-14">
            <LinkButton
              href="/testimonial"
              className="btn btn-md btn-secondary dark:btn-transparent hover:btn-white w-full sm:w-auto">
              View all reviews
            </LinkButton>
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

export default ReviewsV2;
