'use client';
import { useState } from 'react';
import Link from 'next/link';
import RevealAnimation from '../animation/RevealAnimation';

const faqItems = [
  {
    id: '1',
    question: 'What kind of AI tools do you build?',
    answer:
      'We build custom AI assistants, document search and review tools, automated workflows, and smart business apps. We choose the best AI models for your budget and privacy needs—including OpenAI, Anthropic, Google, and open-source options.',
  },
  {
    id: '2',
    question: 'How do you keep our company data private and secure?',
    answer:
      'Your data stays private and is never used to train public AI models. We set up strict access controls, encryption, and private cloud environments tailored to your industry compliance requirements.',
  },
  {
    id: '3',
    question: 'Can you work with the software and data tools we already use?',
    answer:
      'Yes. We connect directly to your existing spreadsheets, databases, CRMs, cloud storage, and dashboards (like AWS, Google Cloud, Azure, Snowflake, or Power BI) so you do not have to start from scratch.',
  },
  {
    id: '4',
    question: 'How long does a typical AI project take?',
    answer:
      'Planning and discovery usually take 1–2 weeks. A first working version is typically ready in 4–6 weeks, with full launch and team training completed in 8–10 weeks depending on scope.',
  },
  {
    id: '5',
    question: 'Do you support and improve the tools after launch?',
    answer:
      'Yes. We offer ongoing support to monitor accuracy, manage costs, and add new features as your business grows—or we can train your internal team to run everything independently.',
  },
  {
    id: '6',
    question: 'What is it like to work with RockScale?',
    answer:
      'We work closely alongside your team with clear timelines, plain-English updates, and zero lock-in. Every project starts with a free 30-minute call to understand your goals and see if AI is the right fit.',
  },
];

const Faq = () => {
  const [openId, setOpenId] = useState<string | null>('1');

  const toggle = (id: string) => {
    if (openId === id) {
      setOpenId(null);
    } else {
      setOpenId(id);
    }
  };

  return (
    <section className="bg-white py-14 md:py-20" aria-labelledby="faq-heading">
      <div className="main-container">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          
          {/* Left Column (Sticky Header) */}
          <div className="lg:col-span-4 xl:col-span-5">
            <div className="sticky top-32">
              <RevealAnimation delay={0.2}>
                <h2 id="faq-heading" className="mb-5 text-4xl font-medium tracking-tight text-secondary md:text-5xl lg:leading-[1.1]">
                  Common questions
                </h2>
              </RevealAnimation>
              <RevealAnimation delay={0.3}>
                <p className="mb-8 text-lg leading-relaxed text-secondary/70">
                  Clear, straightforward answers to the questions businesses ask most before starting an AI project.
                </p>
              </RevealAnimation>
              <RevealAnimation delay={0.4}>
                <div className="flex flex-col items-start gap-4 sm:flex-row">
                  <Link
                    href="/contact-us"
                    className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-secondary px-8 py-3.5 font-medium text-white transition-all duration-300 hover:bg-[#25CA22] hover:text-secondary"
                  >
                    <span>Book a Free AI Call</span>
                    <svg
                      className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </div>
              </RevealAnimation>
            </div>
          </div>

          {/* Right Column (Accordion) */}
          <div className="lg:col-span-8 xl:col-span-7">
            <RevealAnimation delay={0.3}>
              <div className="divide-y divide-stroke-3 border-y border-stroke-3">
                {faqItems.map((item) => {
                  const isOpen = openId === item.id;
                  
                  return (
                    <div key={item.id} className="py-6 sm:py-8">
                      <button
                        onClick={() => toggle(item.id)}
                        className="group flex w-full items-center justify-between text-left transition-colors"
                        aria-expanded={isOpen}
                      >
                        <h3 className={`text-xl font-medium tracking-tight transition-colors duration-300 md:text-[22px] lg:pr-8 ${isOpen ? 'text-[#25CA22]' : 'text-secondary group-hover:text-secondary/80'}`}>
                          {item.question}
                        </h3>
                        <div className={`ml-4 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${isOpen ? 'border-[#25CA22] bg-[#25CA22] text-white shadow-md' : 'border-stroke-3 bg-white text-secondary group-hover:bg-[#f4f5f8]'}`}>
                          <svg
                            className={`h-5 w-5 transition-transform duration-500 ease-[cubic-bezier(0.87,_0,_0.13,_1)] ${isOpen ? 'rotate-180' : 'rotate-0'}`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={2}
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </button>
                      
                      <div
                        className={`grid transition-all duration-500 ease-[cubic-bezier(0.87,_0,_0.13,_1)] ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="pt-5 text-lg leading-relaxed text-secondary/70 lg:pr-14">
                            {item.answer}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </RevealAnimation>
          </div>
          
        </div>
      </div>
    </section>
  );
};

Faq.displayName = 'Faq';
export default Faq;
