import { comparePage, seo, withPlaceholder } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { RoutingDiagram } from '@/components/ui/RoutingDiagram';
import { ScrollableRail } from '@/components/ui/ScrollableRail';

/** /compare — the honest three-way comparison. */
export function ComparePage() {
  useDocumentMeta(seo.compare);

  return (
    <>
      <PageHeader eyebrow="Compare" title={comparePage.h1} intro={<p>{comparePage.intro}</p>} />

      <section className="border-b border-line bg-[#F8FAFC] py-8 sm:py-10">
        <div className="shell">
          <RoutingDiagram variant="tinted" />
        </div>
      </section>

      <section className="border-b border-line bg-white py-14 sm:py-16">
        <div className="shell">
          <h2 className="h2">{comparePage.whichIsRight.title}</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {comparePage.whichIsRight.scenarios.map((scenario, index) => (
              <article
                key={scenario.title}
                className="group rounded-xl border border-line bg-paper/50 p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md"
              >
                <span className="mb-3 grid h-8 w-8 place-items-center rounded-md bg-mint font-mono text-[13px] font-semibold text-green-700 transition-colors duration-200 ease-out num group-hover:bg-emerald-600 group-hover:text-white">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3 className="h4">{scenario.title}</h3>
                <p className="mt-2 body-sm">{scenario.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-paper py-14 sm:py-16">
        <div className="shell">
          <h2 className="h2">{comparePage.table.title}</h2>

          <div className="mt-7 max-w-full overflow-hidden rounded-xl border border-line bg-white shadow-card">
            <ScrollableRail
              ariaLabel="Full comparison table"
              hint="Scroll table horizontally"
              controlsClassName="mb-0 border-b border-line bg-paper/80 px-4 py-2"
            >
              <table className="doc-table min-w-[900px]">
                <thead>
                  <tr>
                    <th scope="col" className="w-[190px]" />
                    <th scope="col" className="bg-mint/60 text-green-700">
                      <span className="block">{comparePage.table.columns.product}</span>
                      <span className="mt-1 inline-flex rounded-full border border-emerald-200 bg-white px-2 py-0.5 text-[10px] font-medium normal-case tracking-normal text-green-700">
                        Dedicated
                      </span>
                    </th>
                    <th scope="col">
                      <span className="block">{comparePage.table.columns.cloud}</span>
                      <span className="mt-1 inline-flex rounded-full border border-line bg-white px-2 py-0.5 text-[10px] font-medium normal-case tracking-normal text-slate-600">
                        Self-managed
                      </span>
                    </th>
                    <th scope="col">
                      <span className="block">{comparePage.table.columns.isp}</span>
                      <span className="mt-1 inline-flex rounded-full border border-line bg-white px-2 py-0.5 text-[10px] font-medium normal-case tracking-normal text-slate-600">
                        Router dependent
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparePage.table.rows.map((row) => (
                    <tr key={row.label}>
                      <th scope="row" className="text-sm font-semibold text-slate-700 sm:text-[15px]">
                        {row.label}
                      </th>
                      <td className="bg-mint/40 font-medium text-slate-900 num">{row.product}</td>
                      <td className="num">{row.cloud}</td>
                      <td className="num">{row.isp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollableRail>
          </div>

          <p className="mt-6 w-full max-w-full rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3.5 text-base leading-relaxed text-amber-900 sm:max-w-4xl">
            {comparePage.costNote}
          </p>
        </div>
      </section>

      <section className="border-b border-line bg-white py-14 sm:py-16">
        <div className="shell">
          <h2 className="h2">{comparePage.whatEachInvolves.title}</h2>
          <div className="mt-7 grid gap-4 md:grid-cols-3">
            {comparePage.whatEachInvolves.options.map((option) => (
              <div
                key={option.title}
                className="rounded-xl border border-line bg-white p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md"
              >
                <h3 className="h4">{option.title}</h3>
                <ol className="mt-3.5 space-y-2.5">
                  {option.steps.map((step, index) => (
                    <li key={step} className="flex gap-2.5 body-sm">
                      <span className="mt-[4px] grid h-5 w-5 shrink-0 place-items-center rounded-full bg-paper font-mono text-[12px] text-muted">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>

          <div className="mt-9 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl footnote">
              {withPlaceholder.compareFootnote()}
            </p>
            <ButtonLink to={comparePage.cta.to} size="lg" className="shrink-0 self-start sm:self-auto">
              {comparePage.cta.label}
            </ButtonLink>
          </div>
          <p className="mt-4 footnote">{comparePage.sourcesLine}</p>
        </div>
      </section>
    </>
  );
}
