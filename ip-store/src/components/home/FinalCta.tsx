import { finalCta } from '@/config/siteConfig';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

/** Section 12: the closing call to action, left-aligned like every section. */
export function FinalCta() {
  return (
    <section className="border-b border-line bg-[#F4F5F7] py-14 sm:py-20">
      <div className="shell">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl border border-emerald-200/80 bg-gradient-to-br from-white via-[#F8FAFC] to-mint/80 px-6 py-10 shadow-card transition-all duration-200 ease-out hover:border-emerald-500/60 hover:shadow-md sm:px-10 sm:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-emerald-200/35 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 left-1/3 h-64 w-64 rounded-full border border-emerald-500/15"
            />

            <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl">
                <p className="eyebrow">{finalCta.eyebrow}</p>
                <h2 className="h2 mt-4 max-w-[26ch]">{finalCta.h2}</h2>
                <p className="body mt-3">{finalCta.sub}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 lg:shrink-0">
                <ButtonLink to={finalCta.primary.to} size="lg">
                  {finalCta.primary.label}
                </ButtonLink>
                <ButtonLink to={finalCta.secondary.to} variant="outline" size="lg">
                  {finalCta.secondary.label}
                </ButtonLink>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
