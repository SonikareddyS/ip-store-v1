import { reliabilityPage, seo } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { RoutingDiagram } from '@/components/ui/RoutingDiagram';

/** /reliability-and-security — the five failures and the seven guarantees. */
export function ReliabilityPage() {
  useDocumentMeta(seo.reliability);

  return (
    <>
      <PageHeader eyebrow="Reliability and security" title={reliabilityPage.h1} intro={<p>{reliabilityPage.intro}</p>} />

      <section className="border-b border-line bg-[#F8FAFC] py-8 sm:py-10">
        <div className="shell">
          <RoutingDiagram variant="tinted" />
        </div>
      </section>

      <section className="border-b border-line bg-white py-14 sm:py-16">
        <div className="shell">
          <h2 className="max-w-3xl h2">
            {reliabilityPage.reliability.title}
          </h2>

          <ol className="mt-8 space-y-3">
            {reliabilityPage.reliability.items.map((item, index) => (
              <li
                key={item.title}
                className="group card p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md bg-paper font-mono text-[13px] font-semibold text-muted transition-colors duration-200 ease-out num group-hover:bg-emerald-600 group-hover:text-white">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="h3">{item.title}</h3>
                    {item.problem ? (
                      <p className="mt-2 body-sm">{item.problem}</p>
                    ) : null}
                    <p className="mt-2.5 rounded-lg bg-mint/60 px-3.5 py-2.5 body-sm">
                      <span className="font-semibold text-green-700">What we do: </span>
                      {item.response}
                    </p>
                    {item.footnotes?.length ? (
                      <ul className="mt-2.5 space-y-1">
                        {item.footnotes.map((note) => (
                          <li key={note} className="footnote">
                            {note}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-6 grid gap-3 rounded-xl border border-line bg-paper/60 p-5 sm:grid-cols-[auto_1fr_1fr] sm:items-center">
            <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-subtle">
              {reliabilityPage.reliability.whereWeRun.label}
            </span>
            <p className="body-sm">{reliabilityPage.reliability.whereWeRun.dataCentre}</p>
            <p className="body-sm">
              {reliabilityPage.reliability.whereWeRun.latency}
            </p>
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 sm:py-16">
        <div className="shell">
          <h2 className="max-w-3xl h2">{reliabilityPage.security.title}</h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {reliabilityPage.security.items.map((item, index) => (
              <article
                key={item.title}
                className="rounded-xl border border-line bg-white p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md"
              >
                <div className="flex items-center gap-2.5">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-mint text-green-700">
                    <svg width="11" height="11" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d="M8 1.8 13.2 4v4.1c0 3-2.2 5.1-5.2 6.1-3-1-5.2-3.1-5.2-6.1V4L8 1.8Z"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <h3 className="h4">{item.title}</h3>
                </div>
                <p className="mt-2.5 body-sm">{item.body}</p>
                <span className="mt-3 block font-mono text-sm text-slate-600 num">
                  {String(index + 1).padStart(2, '0')} / 07
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
