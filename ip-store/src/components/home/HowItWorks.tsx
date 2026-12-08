import { howItWorks, withPlaceholder } from '@/config/siteConfig';
import { DeveloperTab } from '@/components/ui/CodeBlock';
import { Reveal } from '@/components/ui/Reveal';
import { RoutingDiagram } from '@/components/ui/RoutingDiagram';
import { ScrollableRail } from '@/components/ui/ScrollableRail';

/** Section 7: four steps, the collapsible developer tab, and support hours. */
export function HowItWorks() {
  return (
    <section id="how-it-works" className="scroll-mt-[88px] border-b border-line bg-white py-16 sm:py-20">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="eyebrow">{howItWorks.eyebrow}</p>
          <h2 className="mt-3 h2">{howItWorks.h2}</h2>
        </div>

        <ScrollableRail
          className="mt-8 pb-1 sm:overflow-visible"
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
                className="group relative w-[82%] max-w-[300px] shrink-0 snap-start rounded-xl border border-line/80 bg-white p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:bg-slate-50/90 hover:shadow-md sm:w-auto sm:max-w-none"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-green-700/25 bg-mint text-[14px] font-semibold text-green-700 transition-all duration-200 ease-out num group-hover:scale-105 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white">
                    {index + 1}
                  </span>
                  {index < howItWorks.steps.length - 1 ? (
                    <span aria-hidden="true" className="hidden h-px flex-1 bg-line lg:block" />
                  ) : null}
                </div>
                <h3 className="mt-4 h4">{step.title}</h3>
                <p className="mt-1.5 body-sm">{step.body}</p>
              </li>
            ))}
          </Reveal>
        </ScrollableRail>

        <RoutingDiagram className="mt-10" variant="tinted" />

        <DeveloperTab
          label={howItWorks.developerTab.label}
          caption={howItWorks.developerTab.caption}
          code={howItWorks.developerTab.code}
          copyLabel={howItWorks.developerTab.copyLabel}
          copiedLabel={howItWorks.developerTab.copiedLabel}
        />

        <p className="mt-6 small">{withPlaceholder.supportHours()}</p>
      </div>
    </section>
  );
}
