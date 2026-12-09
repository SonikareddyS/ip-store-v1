import { howItWorks, withPlaceholder } from '@/config/siteConfig';
import { DeveloperTab } from '@/components/ui/CodeBlock';
import { TiltCard } from '@/components/ui/Card3D';
import { Reveal } from '@/components/ui/Reveal';
import { RoutingDiagram } from '@/components/ui/RoutingDiagram';
import { ScrollableRail } from '@/components/ui/ScrollableRail';

/** Section 7: four steps, the collapsible developer tab, and support hours. */
export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-fintech-indigo scroll-mt-[84px] border-b border-slate-200/80 py-16 sm:py-24">
      <div className="shell">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">{howItWorks.eyebrow}</p>
          <h2 className="mt-3 h2">{howItWorks.h2}</h2>
        </Reveal>

        <ScrollableRail
          className="mt-10 pb-1 sm:overflow-visible"
          ariaLabel="How it works steps"
          hint="Swipe steps"
        >
          <Reveal
            as="ol"
            className="reveal-stagger flex snap-x snap-mandatory gap-4 sm:grid sm:grid-cols-2 sm:gap-5 lg:grid-cols-4"
          >
            {howItWorks.steps.map((step, index) => (
              <li
                key={step.title}
                className="w-[82%] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none"
              >
                <TiltCard maxTilt={3.5} className="h-full">
                  <div className="group fx-card relative h-full p-5">
                    <div className="flex items-center gap-3">
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg border border-emerald-200 bg-emerald-50 font-mono text-xs font-semibold text-emerald-700 num transition-colors duration-200 ease-smooth group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      {index < howItWorks.steps.length - 1 ? (
                        <span aria-hidden="true" className="hidden h-px flex-1 bg-slate-200 lg:block" />
                      ) : null}
                    </div>
                    <h3 className="mt-4 h4">{step.title}</h3>
                    <p className="mt-2 body-sm">{step.body}</p>
                  </div>
                </TiltCard>
              </li>
            ))}
          </Reveal>
        </ScrollableRail>

        <Reveal delay={80}>
          <RoutingDiagram className="mt-10" variant="tinted" />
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
