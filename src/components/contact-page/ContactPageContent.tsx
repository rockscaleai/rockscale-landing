'use client';

import React, { useState } from 'react';

const HeroSection = () => (
  <section className="relative overflow-hidden bg-[#061225] pt-32 pb-16 md:pt-40 md:pb-20">
    <div className="main-container relative z-10 text-center">
      <h1 className="mx-auto max-w-4xl text-4xl font-medium tracking-tight text-white md:text-6xl lg:text-[68px] lg:leading-[1.08]">
        Get in <span className="text-[#25CA22]">Touch</span>
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-white/75 md:text-xl">
        Whether you have a project in mind or just want to see how AI can help your business, our team is ready to talk.
      </p>
    </div>
  </section>
);

const ContactSection = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="bg-[#f4f5f8] py-14 md:py-20">
      <div className="main-container max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Side: Contact Info & Process */}
          <div className="lg:col-span-5">
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-secondary">
              Let&apos;s talk about your goals.
            </h2>
            <p className="mb-8 text-base leading-relaxed text-secondary/70 md:text-lg">
              Fill out the form to book a free 30-minute call. We typically reply within 24 hours.
            </p>

            <div className="mb-10 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-secondary/5 bg-white shadow-xs">
                  <span className="ns-shape-8 text-lg text-[#25CA22]" />
                </div>
                <div>
                  <p className="mb-0.5 text-[15px] font-bold text-secondary">Email Us</p>
                  <a
                    href="mailto:hello@rockscale.ai"
                    className="text-sm text-secondary/70 transition-colors hover:text-[#25CA22]">
                    hello@rockscale.ai
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-secondary/5 bg-white shadow-xs">
                  <span className="ns-shape-41 text-lg text-[#7E57FD]" />
                </div>
                <div>
                  <p className="mb-0.5 text-[15px] font-bold text-secondary">Where We Work</p>
                  <p className="text-sm text-secondary/70">
                    Serving clients across the US, UK, and Nigeria.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[24px] border border-secondary/5 bg-white p-7 shadow-xs">
              <p className="mb-5 text-xs font-bold uppercase tracking-wider text-secondary/60">
                What happens next?
              </p>

              <div className="relative space-y-5 border-l-2 border-secondary/10 pl-6">
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-[#25CA22]" />
                  <p className="text-[14px] font-bold text-secondary">1. Free 30-Minute Call</p>
                  <p className="mt-0.5 text-[13px] text-secondary/65">
                    We listen to your goals and daily workflows.
                  </p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-[#7E57FD]" />
                  <p className="text-[14px] font-bold text-secondary">2. Clear Plan</p>
                  <p className="mt-0.5 text-[13px] text-secondary/65">
                    We map out the simplest solution, timeline, and budget.
                  </p>
                </div>
                <div className="relative">
                  <div className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-[#25CA22]" />
                  <p className="text-[14px] font-bold text-secondary">3. Build &amp; Launch</p>
                  <p className="mt-0.5 text-[13px] text-secondary/65">
                    We build, test, and launch cleanly with your team.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="lg:col-span-7">
            <div className="rounded-[28px] border border-secondary/5 bg-white p-8 shadow-sm md:p-10">
              {submitted ? (
                <div className="py-12 text-center">
                  <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#25CA22]/15 text-[#25CA22]">
                    <svg
                      className="h-7 w-7"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h3 className="mb-2 text-2xl font-bold text-secondary">Message Sent</h3>
                  <p className="mx-auto mb-8 max-w-md text-secondary/70">
                    Thank you for reaching out. Someone from our team will reply within 24 hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-full border border-secondary/20 px-6 py-2.5 text-sm font-semibold text-secondary transition-colors hover:border-secondary/40">
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="ml-1 text-xs font-bold uppercase tracking-wider text-secondary/60">
                        First Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Jane"
                        className="w-full rounded-xl border border-secondary/10 bg-[#f4f5f8]/60 px-4 py-3 text-sm text-secondary outline-none transition-all focus:border-[#25CA22] focus:bg-white focus:ring-1 focus:ring-[#25CA22]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label className="ml-1 text-xs font-bold uppercase tracking-wider text-secondary/60">
                        Last Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Smith"
                        className="w-full rounded-xl border border-secondary/10 bg-[#f4f5f8]/60 px-4 py-3 text-sm text-secondary outline-none transition-all focus:border-[#25CA22] focus:bg-white focus:ring-1 focus:ring-[#25CA22]"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <label className="ml-1 text-xs font-bold uppercase tracking-wider text-secondary/60">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="jane@company.com"
                        className="w-full rounded-xl border border-secondary/10 bg-[#f4f5f8]/60 px-4 py-3 text-sm text-secondary outline-none transition-all focus:border-[#25CA22] focus:bg-white focus:ring-1 focus:ring-[#25CA22]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="ml-1 text-xs font-bold uppercase tracking-wider text-secondary/60">
                        Company
                      </label>
                      <input
                        type="text"
                        placeholder="Company Name"
                        className="w-full rounded-xl border border-secondary/10 bg-[#f4f5f8]/60 px-4 py-3 text-sm text-secondary outline-none transition-all focus:border-[#25CA22] focus:bg-white focus:ring-1 focus:ring-[#25CA22]"
                      />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="ml-1 text-xs font-bold uppercase tracking-wider text-secondary/60">
                      What can we help with?
                    </label>
                    <select
                      defaultValue=""
                      className="w-full rounded-xl border border-secondary/10 bg-[#f4f5f8]/60 px-4 py-3 text-sm text-secondary outline-none transition-all focus:border-[#25CA22] focus:bg-white focus:ring-1 focus:ring-[#25CA22]">
                      <option value="">Select a topic (optional)</option>
                      <option value="strategy">AI Strategy &amp; Roadmap</option>
                      <option value="software">AI Software &amp; Automation</option>
                      <option value="data">Data Engineering &amp; Analytics</option>
                      <option value="engineer">Dedicated AI Engineers</option>
                      <option value="training">AI Training for Teams</option>
                      <option value="other">Something Else / Not Sure Yet</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="ml-1 text-xs font-bold uppercase tracking-wider text-secondary/60">
                      Tell us about your goals *
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="What are you looking to automate, build, or explore with AI?"
                      className="w-full resize-none rounded-xl border border-secondary/10 bg-[#f4f5f8]/60 px-4 py-3 text-sm text-secondary outline-none transition-all focus:border-[#25CA22] focus:bg-white focus:ring-1 focus:ring-[#25CA22]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="mt-2 inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-[#25CA22] px-8 py-4 text-[15px] font-bold text-[#061225] transition-colors hover:bg-secondary hover:text-white">
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ContactPageContent = () => {
  return (
    <div className="bg-white">
      <HeroSection />
      <ContactSection />
    </div>
  );
};

export default ContactPageContent;
