import { comparePreview, withPlaceholder } from '@/config/siteConfig';
import { ButtonLink } from '@/components/ui/Button';
import { ScrollableRail } from '@/components/ui/ScrollableRail';
import { SmartLink } from '@/components/ui/SmartLink';

/** Section 9: side-by-side preview of the three options. */
export function ComparePreview() {
  return (
    <section id="compare" className="scroll-mt-[88px] border-b border-line bg-white py-16 sm:py-20">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="eyebrow">{comparePreview.eyebrow}</p>
          <h2 className="mt-3 h2">{comparePreview.h2}</h2>
          <p className="mt-4 body">{comparePreview.sub}</p>
        </div>

        <div className="mt-9 max-w-full overflow-hidden rounded-xl border border-line shadow-card">
          <ScrollableRail
            ariaLabel="Compare options table"
            hint="Scroll table horizontally"
            controlsClassName="mb-0 border-b border-line bg-paper/80 px-4 py-2"
          >
            <table className="compare-table w-full min-w-[720px] border-collapse text-left text-[15px] sm:text-base">
              <thead>
                <tr className="bg-paper/70">
                  <th scope="col" className="w-[180px] px-4 py-3.5" />
                  <th scope="col" className="border-l border-line px-4 py-3.5 text-sm font-semibold text-green-700 sm:text-[15px]">
                    <span className="block">{comparePreview.columns.product}</span>
                    <span className="mt-1 inline-flex rounded-full border border-emerald-200 bg-mint/70 px-2 py-0.5 text-[11px] font-medium text-green-700">
                      Dedicated
                    </span>
                  </th>
                  <th scope="col" className="border-l border-line px-4 py-3.5 text-sm font-semibold text-slate-800 sm:text-[15px]">
                    <span className="block">{comparePreview.columns.cloud}</span>
                    <span className="mt-1 inline-flex rounded-full border border-line bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      Self-managed
                    </span>
                  </th>
                  <th scope="col" className="border-l border-line px-4 py-3.5 text-sm font-semibold text-slate-800 sm:text-[15px]">
                    <span className="block">{comparePreview.columns.isp}</span>
                    <span className="mt-1 inline-flex rounded-full border border-line bg-white px-2 py-0.5 text-[11px] font-medium text-slate-600">
                      Router dependent
                    </span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparePreview.rows.map((row) => (
                  <tr key={row.label} className="border-t border-line transition-colors duration-200 ease-out hover:bg-mint/30">
                    <th scope="row" className="bg-paper/40 px-4 py-4 align-top text-sm font-semibold text-slate-700 sm:text-[15px]">
                      {row.label}
                    </th>
                    <td className="border-l border-line bg-mint/40 px-4 py-4 align-top font-medium text-slate-900 num">
                      {row.product}
                    </td>
                    <td className="border-l border-line px-4 py-4 align-top text-slate-700 num">{row.cloud}</td>
                    <td className="border-l border-line px-4 py-4 align-top text-slate-700 num">{row.isp}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </ScrollableRail>
        </div>

        <div className="mt-6 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl body-sm">{comparePreview.guidance}</p>
          <ButtonLink to={comparePreview.cta.to} size="md" className="shrink-0 self-start sm:self-auto">
            {comparePreview.cta.label}
          </ButtonLink>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <p className="footnote">{withPlaceholder.priceFootnote()}</p>
          <SmartLink to={comparePreview.link.to} className="link-underline text-[15px]">
            {comparePreview.link.label}
          </SmartLink>
        </div>
      </div>
    </section>
  );
}
