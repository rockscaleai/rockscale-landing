'use client';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';

const services = [
  {
    id: 's1',
    number: '01',
    icon: 'ns-shape-8',
    title: 'AI Strategy & Roadmap',
    href: '/services/ai-strategy',
    description:
      'Find where AI can save time and money in your business, with a clear step-by-step plan and budget.',
    color: 'bg-[#7E57FD]/10 text-[#7E57FD]',
    accentText: 'text-[#7E57FD]',
    hoverBorder: 'hover:border-[#7E57FD]/40',
  },
  {
    id: 's2',
    number: '02',
    icon: 'ns-shape-23',
    title: 'AI Software & Automation',
    href: '/services/ai-powered-software-development',
    description:
      'Custom AI tools, smart assistants, and automated workflows that plug straight into how your team works.',
    color: 'bg-[#25CA22]/10 text-[#25CA22]',
    accentText: 'text-[#25CA22]',
    hoverBorder: 'hover:border-[#25CA22]/40',
  },
  {
    id: 's3',
    number: '03',
    icon: 'ns-shape-41',
    title: 'Data Engineering & Analytics',
    href: '/services/data-engineering-analytics',
    description:
      'Build reliable data pipelines, central data warehouses, and clear analytics dashboards so your team and AI tools always have accurate data.',
    color: 'bg-[#7E57FD]/10 text-[#7E57FD]',
    accentText: 'text-[#7E57FD]',
    hoverBorder: 'hover:border-[#7E57FD]/40',
  },
  {
    id: 's4',
    number: '04',
    icon: 'ns-shape-35',
    title: 'Dedicated AI Engineers',
    href: '/services/forward-deployed-engineer',
    description:
      'Add experienced AI engineers directly to your team to build faster, solve tough problems, and train your staff.',
    color: 'bg-[#25CA22]/10 text-[#25CA22]',
    accentText: 'text-[#25CA22]',
    hoverBorder: 'hover:border-[#25CA22]/40',
  },
];

const CoreServices = () => {
  return (
    <section
      id="services"
      className="relative z-0 overflow-hidden bg-[#061225] py-16 md:py-20"
      aria-labelledby="core-services-heading">
      <div className="main-container relative z-10">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-[700px] space-y-4 text-center">
          <RevealAnimation delay={0.1}>
            <h2
              id="core-services-heading"
              className="text-4xl font-medium tracking-tight text-white md:text-5xl lg:leading-[1.1]">
              Four clear ways we help you
            </h2>
          </RevealAnimation>
          <RevealAnimation delay={0.2}>
            <p className="mx-auto max-w-[580px] text-lg leading-relaxed text-white/70">
              Start with one service or combine them—everything is built to fit your team and budget.
            </p>
          </RevealAnimation>
        </div>

        {/* Simple 2x2 Cards Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <RevealAnimation key={service.id} delay={0.1 + (index % 2) * 0.1}>
              <Link href={service.href} className="group block h-full outline-none">
                <div
                  className={`flex h-full flex-col rounded-[24px] border border-white/10 bg-white/[0.03] p-8 transition-all duration-300 hover:-translate-y-1 hover:bg-white/[0.05] ${service.hoverBorder}`}>
                  <div className="mb-6 flex items-center justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl ${service.color}`}>
                      <span className={`${service.icon} text-[24px]`} />
                    </div>
                    <span className="text-sm font-bold text-white/25">{service.number}</span>
                  </div>

                  <h3 className="mb-3 text-2xl font-semibold tracking-tight text-white">
                    {service.title}
                  </h3>

                  <p className="flex-grow text-base leading-relaxed text-white/70">
                    {service.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-5 text-sm font-semibold text-white/80 transition-colors group-hover:text-white">
                    <span>Learn more</span>
                    <svg
                      className={`h-4 w-4 transition-transform group-hover:translate-x-1 ${service.accentText}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </div>
                </div>
              </Link>
            </RevealAnimation>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CoreServices;
