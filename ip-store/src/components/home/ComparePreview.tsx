import { useState } from 'react';
import { comparePreview, withPlaceholder } from '@/config/siteConfig';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';
import { ScrollableRail } from '@/components/ui/ScrollableRail';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { SmartLink } from '@/components/ui/SmartLink';
import { TiltCard } from '@/components/ui/Card3D';

type CompareView = 'table' | 'cards';

/** Section 9: side-by-side preview of the three options with interactive visual mode toggle. */
export function ComparePreview() {
  const [view, setView] = useState<CompareView>('table');

  return (
    <section id="compare" className="bg-fintech-mint scroll-mt-[84px] border-b border-slate-200/80 py-16 sm:py-24">
      <div className="shell">
        <Reveal className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">{comparePreview.eyebrow}</p>
            <h2 className="mt-3 h2">{comparePreview.h2}</h2>
            <p className="mt-4 body">{comparePreview.sub}</p>
          </div>

          <SlidingTabs
            ariaLabel="Comparison view mode"
            value={view}
            onChange={setView}
            options={[
              { id: 'table', label: 'Side-by-side table' },
              { id: 'cards', label: 'Visual spotlight' },
            ]}
          />
        </Reveal>

        {view === 'table' ? (
          <div
            key="compare-table"
            className="fade-in mt-10 max-w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_4px_20px_-2px_rgba(15,23,42,0.05)]"
          >
            <ScrollableRail
              ariaLabel="Compare options table"
              hint="Scroll table horizontally"
              controlsClassName="mb-0 border-b border-slate-200 bg-slate-50 px-4 py-2"
            >
              <table className="compare-table w-full min-w-[720px] border-collapse text-left text-[15px]">
                <thead>
                  <tr className="bg-slate-50/90">
                    <th scope="col" className="w-[180px] px-5 py-4" />
                    <th
                      scope="col"
                      className="border-l border-t-2 border-l-slate-200 border-t-emerald-600 bg-emerald-50/40 px-5 py-4"
                    >
                      <span className="block font-display text-[15px] font-semibold text-emerald-800">
                        {comparePreview.columns.product}
                      </span>
                      <span className="mt-1 block text-xs font-medium text-emerald-700">
                        Dedicated
                      </span>
                    </th>
                    <th scope="col" className="border-l border-slate-200 px-5 py-4">
                      <span className="block font-display text-[15px] font-semibold text-ink">
                        {comparePreview.columns.cloud}
                      </span>
                      <span className="mt-1 block text-xs font-medium text-slate-500">
                        Self-managed
                      </span>
                    </th>
                    <th scope="col" className="border-l border-slate-200 px-5 py-4">
                      <span className="block font-display text-[15px] font-semibold text-ink">
                        {comparePreview.columns.isp}
                      </span>
                      <span className="mt-1 block text-xs font-medium text-slate-500">
                        Router dependent
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {comparePreview.rows.map((row) => (
                    <tr
                      key={row.label}
                      className="border-t border-slate-200 transition-colors duration-150 ease-smooth hover:bg-slate-50/70"
                    >
                      <th
                        scope="row"
                        className="bg-slate-50/40 px-5 py-4 align-top font-display text-sm font-semibold text-slate-700"
                      >
                        {row.label}
                      </th>
                      <td className="border-l border-slate-200 bg-emerald-50/25 px-5 py-4 align-top font-medium text-ink num">
                        {row.product}
                      </td>
                      <td className="border-l border-slate-200 px-5 py-4 align-top text-slate-600 num">
                        {row.cloud}
                      </td>
                      <td className="border-l border-slate-200 px-5 py-4 align-top text-slate-600 num">
                        {row.isp}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </ScrollableRail>
          </div>
        ) : (
          <div key="compare-cards" className="pop-in mt-10 grid items-stretch gap-5 md:grid-cols-3">
            <TiltCard maxTilt={2.5} className="h-full">
              <article className="surface-dark flex h-full flex-col justify-between rounded-2xl bg-[#0B1215] p-6 text-white">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                    <span className="font-display text-base font-semibold text-white">
                      {comparePreview.columns.product}
                    </span>
                    <span className="font-mono text-xs font-semibold text-emerald-400">Dedicated</span>
                  </div>
                  <dl className="mt-4 space-y-3.5 text-sm">
                    {comparePreview.rows.map((row) => (
                      <div key={row.label}>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                          {row.label}
                        </dt>
                        <dd className="mt-1 font-medium text-white num">{row.product}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <p className="mt-5 border-t border-white/10 pt-3.5 font-mono text-xs text-emerald-300">
                  Ready in minutes · Works on hotspot
                </p>
              </article>
            </TiltCard>

            <TiltCard maxTilt={2.5} className="h-full">
              <article className="fx-card flex h-full flex-col justify-between bg-white p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
                    <span className="font-display text-base font-semibold text-ink">
                      {comparePreview.columns.cloud}
                    </span>
                    <span className="font-mono text-xs text-slate-500">Self-managed</span>
                  </div>
                  <dl className="mt-4 space-y-3.5 text-sm">
                    {comparePreview.rows.map((row) => (
                      <div key={row.label}>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                          {row.label}
                        </dt>
                        <dd className="mt-1 text-slate-700 num">{row.cloud}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <p className="mt-5 border-t border-slate-100 pt-3.5 font-mono text-xs text-slate-500">
                  Requires server setup &amp; upkeep
                </p>
              </article>
            </TiltCard>

            <TiltCard maxTilt={2.5} className="h-full">
              <article className="fx-card flex h-full flex-col justify-between bg-white p-6">
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3.5">
                    <span className="font-display text-base font-semibold text-ink">
                      {comparePreview.columns.isp}
                    </span>
                    <span className="font-mono text-xs text-slate-500">Router dependent</span>
                  </div>
                  <dl className="mt-4 space-y-3.5 text-sm">
                    {comparePreview.rows.map((row) => (
                      <div key={row.label}>
                        <dt className="font-mono text-[11px] uppercase tracking-wider text-slate-500">
                          {row.label}
                        </dt>
                        <dd className="mt-1 text-slate-700 num">{row.isp}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <p className="mt-5 border-t border-slate-100 pt-3.5 font-mono text-xs text-slate-500">
                  Tied to one router / broadband line
                </p>
              </article>
            </TiltCard>
          </div>
        )}

        <div className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl body-sm">{comparePreview.guidance}</p>
          <ButtonLink to={comparePreview.cta.to} size="md" className="shrink-0 self-start sm:self-auto">
            {comparePreview.cta.label}
          </ButtonLink>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-5">
          <p className="footnote">{withPlaceholder.priceFootnote()}</p>
          <SmartLink to={comparePreview.link.to} className="link-underline text-[14.5px]">
            {comparePreview.link.label}
          </SmartLink>
        </div>
      </div>
    </section>
  );
}
