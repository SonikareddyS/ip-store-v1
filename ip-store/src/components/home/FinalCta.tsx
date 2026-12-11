import { finalCta } from '@/config/siteConfig';
import { ButtonLink } from '@/components/ui/Button';
import { TiltCard } from '@/components/ui/Card3D';
import { Reveal } from '@/components/ui/Reveal';

/** Section 12: high-contrast obsidian closing call to action, left-aligned. */
export function FinalCta() {
  return (
    <section className="bg-fintech-sky border-b border-slate-200/80 py-16 sm:py-20">
      <div className="shell">
        <Reveal>
          <TiltCard maxTilt={2.5} float tone="dark">
            <div className="surface-dark bg-fintech-grid-dark relative overflow-hidden rounded-2xl px-6 py-12 text-white sm:px-12 sm:py-14">
              <div
                aria-hidden="true"
                className="ambient-glow drift-aura -right-12 -top-12 h-60 w-60 bg-emerald-400/25"
              />
              <div
                aria-hidden="true"
                className="flow-beam pointer-events-none absolute -top-24 left-0 h-48 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />

              <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <p className="eyebrow text-emerald-400">{finalCta.eyebrow}</p>
                  <h2 className="h2 mt-4 max-w-[26ch] text-white">{finalCta.h2}</h2>
                  <p className="mt-3 text-[16px] leading-relaxed text-slate-300">{finalCta.sub}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
                  <ButtonLink to={finalCta.primary.to} variant="accent" size="lg">
                    {finalCta.primary.label}
                  </ButtonLink>
                  <ButtonLink to={finalCta.secondary.to} variant="inverse" size="lg">
                    {finalCta.secondary.label}
                  </ButtonLink>
                </div>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
