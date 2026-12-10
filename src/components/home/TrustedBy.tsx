'use client';
import RevealAnimation from '../animation/RevealAnimation';

const ecosystemPlatforms = [
  'OpenAI',
  'Anthropic',
  'Google Cloud',
  'AWS',
  'Microsoft Azure',
  'Databricks',
  'Snowflake',
  'Kubernetes',
];

const securityPillars = [
  'Your Data Stays Private',
  'Works With Your Existing Tools',
  'No Vendor Lock-In',
  'Built for Security',
];

const TrustedBy = () => {
  return (
    <section
      className="border-b border-stroke-3 bg-background-3 py-12 md:py-14"
      aria-labelledby="trusted-by-heading">
      <div className="main-container relative">
        <RevealAnimation delay={0.1}>
          <div className="mb-7 flex flex-col items-center gap-3 text-center">
            <h2
              id="trusted-by-heading"
              className="text-xl font-medium text-secondary md:text-2xl">
              Built on reliable tools your team already trusts
            </h2>
          </div>
        </RevealAnimation>

        <RevealAnimation delay={0.2}>
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4">
            {ecosystemPlatforms.map((platform) => (
              <span
                key={platform}
                className="rounded-full border border-secondary/10 bg-white px-5 py-2.5 text-sm font-semibold tracking-tight text-secondary/80 shadow-xs">
                {platform}
              </span>
            ))}
          </div>
        </RevealAnimation>

        <RevealAnimation delay={0.3}>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 border-t border-secondary/10 pt-6 text-xs font-semibold uppercase tracking-wider text-secondary/60">
            {securityPillars.map((pillar) => (
              <span key={pillar} className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-[#25CA22]" />
                {pillar}
              </span>
            ))}
          </div>
        </RevealAnimation>
      </div>
    </section>
  );
};

TrustedBy.displayName = 'TrustedBy';
export default TrustedBy;
