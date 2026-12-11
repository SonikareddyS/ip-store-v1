import { howItWorks, withPlaceholder } from '@/config/siteConfig';
import { DeveloperTab } from '@/components/ui/CodeBlock';
import { Reveal } from '@/components/ui/Reveal';
import { RoutingDiagram } from '@/components/ui/RoutingDiagram';
import { ScrollableRail } from '@/components/ui/ScrollableRail';

/** Section 7: open connected step track with oversized numerals, dark routing console, developer tab, and support hours. */
export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-fintech-mint scroll-mt-[84px] border-b border-slate-200/80 py-16 sm:py-24">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{howItWorks.eyebrow}</p>
          <h2 className="mt-3 h2">{howItWorks.h2}</h2>
        </Reveal>

        {/* Open horizontal step track with oversized numerals & connecting hairline rail */}
        <ScrollableRail
          className="mt-12 pb-1 sm:overflow-visible"
          ariaLabel="How it works steps"
          hint="Swipe steps"
        >
          <div className="relative">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-4 right-4 top-[19px] hidden h-px bg-gradient-to-r from-emerald-600/45 via-slate-300 to-emerald-600/45 lg:block"
            />
            <Reveal
              as="ol"
              className="reveal-stagger flex items-stretch snap-x snap-mandatory gap-6 sm:grid sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-7"
            >
              {howItWorks.steps.map((step, index) => (
                <li
                  key={step.title}
                  className="group relative w-[82%] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                >
                  <div className="relative flex items-center justify-between gap-3">
                    <span className="relative z-10 inline-flex h-10 items-center rounded-full border border-emerald-600/30 bg-white px-3.5 font-mono text-xs font-bold text-emerald-800 shadow-xs transition-colors duration-200 ease-smooth group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white num">
                      Step {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-display text-4xl font-bold leading-none tracking-[-0.04em] text-emerald-950/15 transition-colors duration-300 ease-smooth group-hover:text-emerald-700/35 num"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-5 h4 text-ink">{step.title}</h3>
                  <p className="mt-2 body-sm text-slate-600">{step.body}</p>
                </li>
              ))}
            </Reveal>
          </div>
        </ScrollableRail>

        {/* Deep Obsidian-Emerald live routing anchor */}
        <Reveal delay={80}>
          <RoutingDiagram className="mt-12" variant="dark" />
        </Reveal>

        <Reveal delay={120}>
          <DeveloperTab
            label={howItWorks.developerTab.label}
            caption={howItWorks.developerTab.caption}
            code={howItWorks.developerTab.code}
            copyLabel={howItWorks.developerTab.copyLabel}
            copiedLabel={howItWorks.developerTab.copiedLabel}
          />
        </Reveal>

        <p className="mt-6 small">{withPlaceholder.supportHours()}</p>
      </div>
    </section>
  );
}
