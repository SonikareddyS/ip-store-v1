import { sebiPage, seo, withPlaceholder } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { RoutingDiagram } from '@/components/ui/RoutingDiagram';
import { ScrollableRail } from '@/components/ui/ScrollableRail';

/** /sebi-static-ip-rule — the full rule explainer. */
export function SebiRulePage() {
  useDocumentMeta(seo.sebiRule);

  return (
    <>
      <PageHeader
        eyebrow="SEBI rules"
        title={sebiPage.h1}
        intro={
          <>
            <p>{sebiPage.intro}</p>
            <p className="mt-3 small">{withPlaceholder.lastUpdated()}</p>
          </>
        }
        aside={
          <div className="rounded-xl border border-mint-300 bg-mint/80 p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md">
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-green-700">
              {sebiPage.shortVersion.title}
            </p>
            <ul className="mt-3 space-y-2.5">
              {sebiPage.shortVersion.points.map((point) => (
                <li key={point} className="flex gap-2.5 text-base leading-relaxed text-slate-700">
                  <span aria-hidden="true" className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-green-700" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        }
      />

      <section className="border-b border-line bg-[#F8FAFC] py-8 sm:py-10">
        <div className="shell">
          <RoutingDiagram variant="tinted" />
        </div>
      </section>

      {/* Where the rule comes from */}
      <section className="border-b border-line bg-white py-14 sm:py-16">
        <div className="shell">
          <h2 className="h2">{sebiPage.sources.title}</h2>
          <p className="mt-3 max-w-2xl body">{sebiPage.sources.intro}</p>

          <div className="mt-7 max-w-full overflow-hidden rounded-xl border border-line bg-white shadow-card">
            <ScrollableRail
              ariaLabel="SEBI and NSE source documents table"
              hint="Scroll table horizontally"
              controlsClassName="mb-0 border-b border-line bg-paper/80 px-4 py-2"
            >
              <table className="doc-table">
                <thead>
                  <tr>
                    {sebiPage.sources.columns.map((column) => (
                      <th key={column} scope="col">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sebiPage.sources.rows.map((row) => (
                    <tr key={row.document}>
                      <td className="break-anywhere font-medium text-ink">
                        {row.url ? (
                          <a
                            href={row.url}
                            target="_blank"
                            rel="noreferrer noopener"
                            className="link-underline break-anywhere"
                          >
                            {row.document}
                          </a>
                        ) : (
                          row.document
                        )}
                      </td>
                      <td className="whitespace-nowrap">{row.issuer}</td>
                      <td className="whitespace-nowrap num">{row.date}</td>
                      <td>{row.summary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollableRail>
          </div>
        </div>
      </section>

      {/* Point by point */}
      <section className="border-b border-line bg-paper py-14 sm:py-16">
        <div className="shell">
          <h2 className="h2">{sebiPage.points.title}</h2>
          <p className="mt-3 max-w-2xl body">{sebiPage.points.intro}</p>

          <ol className="mt-8 space-y-3">
            {sebiPage.points.items.map((item, index) => (
              <li
                key={item.title}
                id={item.title === 'For you and your family only' ? 'family-accounts' : undefined}
                className="group card scroll-mt-[88px] p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-md bg-paper font-mono text-[13px] font-semibold text-muted transition-colors duration-200 ease-out num group-hover:bg-emerald-600 group-hover:text-white">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0">
                    <h3 className="h4">{item.title}</h3>
                    <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                      <div>
                        <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-subtle">
                          What it says
                        </dt>
                        <dd className="mt-1 body-sm">{item.what}</dd>
                      </div>
                      <div className="sm:border-l sm:border-line sm:pl-4">
                        <dt className="text-[12px] font-semibold uppercase tracking-[0.08em] text-green-700">
                          For you
                        </dt>
                        <dd className="mt-1 body-sm">{item.forYou}</dd>
                      </div>
                    </dl>
                    <p className="mt-3 border-t border-line pt-2.5 footnote">
                      Source: {item.source}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Checklist */}
      <section className="border-b border-line bg-white py-14 sm:py-16">
        <div className="shell">
          <h2 className="h2">{sebiPage.checklist.title}</h2>
          <ul className="mt-7 divide-y divide-line border-y border-line">
            {sebiPage.checklist.items.map((item) => (
              <li key={item.condition} className="flex flex-col gap-2 py-4 transition-colors duration-200 ease-out hover:bg-mint/30 sm:flex-row sm:items-start sm:gap-5">
                <Badge
                  tone={item.verdict === 'yes' ? 'green' : 'neutral'}
                  className="mt-0.5 w-fit shrink-0 uppercase"
                >
                  {item.verdict === 'yes' ? 'Yes' : 'No'}
                </Badge>
                <div className="min-w-0">
                  <p className="text-[16px] font-medium leading-snug text-ink">{item.condition}</p>
                  <p className="mt-1 body-sm">{item.answer}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Mapping */}
      <section className="border-b border-line bg-[#F8FAFC] py-14 sm:py-16">
        <div className="shell">
          <h2 className="h2">{sebiPage.mapping.title}</h2>
          <div className="mt-7 max-w-full overflow-hidden rounded-xl border border-line bg-white shadow-card">
            <ScrollableRail
              ariaLabel="SEBI rule to setup mapping table"
              hint="Scroll table horizontally"
              controlsClassName="mb-0 border-b border-line bg-paper/80 px-4 py-2"
            >
              <table className="doc-table">
                <thead>
                  <tr>
                    {sebiPage.mapping.columns.map((column) => (
                      <th key={column} scope="col">
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {sebiPage.mapping.rows.map((row) => (
                    <tr key={row.asks}>
                      <th scope="row">{row.asks}</th>
                      <td>{row.meets}</td>
                      <td className="whitespace-nowrap small">{row.reference}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollableRail>
          </div>
        </div>
      </section>

      {/* What we are / aren't */}
      <section className="border-b border-line bg-white py-14 sm:py-16">
        <div className="shell">
          <div className="max-w-full rounded-2xl border border-line bg-paper/60 p-5 sm:p-9">
            <h2 className="h2">{sebiPage.disclaimer.title}</h2>
            <div className="mt-5 space-y-3.5">
              {sebiPage.disclaimer.paragraphs.map((paragraph) => (
                <p key={paragraph} className="max-w-3xl body">
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="max-w-xl body-sm">{sebiPage.closing}</p>
              <p className="mt-2 footnote">{withPlaceholder.lastChecked()}</p>
            </div>
            <ButtonLink to={sebiPage.cta.to} size="lg" className="shrink-0 self-start sm:self-auto">
              {sebiPage.cta.label}
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
