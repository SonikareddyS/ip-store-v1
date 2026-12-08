import { dashboardCopy, dashboardPreview } from '@/config/siteConfig';
import { ButtonLink } from '@/components/ui/Button';
import { Badge, Dot } from '@/components/ui/Badge';

const calloutIcons = [
  'M8 2.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 3v3l2 1.5',
  'M2.5 4.5h7v7h-7zM12.5 4.5h1v7h-1',
  'M8 3v10M3 8h10',
  'M8 2.5v7m0 0 2.5-2.5M8 9.5 5.5 7M3 12.5h10',
];

/** Section 10: what the dashboard does, illustrated with a real-looking row. */
export function DashboardPreview() {
  return (
    <section id="dashboard-preview" className="relative scroll-mt-[88px] overflow-x-clip overflow-y-visible bg-navy py-16 text-white sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-emerald-500/15 blur-[100px]"
      />
      <div className="shell relative">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-12">
          <div className="min-w-0">
            <p className="eyebrow text-green-300">{dashboardPreview.eyebrow}</p>
            <h2 className="mt-3 h2 text-white">
              {dashboardPreview.h2}
            </h2>
            <p className="mt-4 w-full max-w-md text-[16px] leading-relaxed text-white/85">{dashboardPreview.sub}</p>

            <ul className="mt-7 grid gap-2.5 sm:grid-cols-2">
              {dashboardPreview.callouts.map((callout, index) => (
                <li
                  key={callout}
                  className="flex min-w-0 items-center gap-2.5 rounded-lg border border-white/15 bg-white/[0.07] px-3.5 py-2.5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-400/50 hover:bg-white/[0.12] hover:shadow-md"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-md bg-green-400/20 text-green-300">
                    <svg width="12" height="12" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path d={calloutIcons[index]} stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                  <span className="text-[15px] text-white/95">{callout}</span>
                </li>
              ))}
            </ul>

            <ButtonLink to={dashboardPreview.cta.to} variant="accent" size="lg" className="mt-7">
              {dashboardPreview.cta.label}
            </ButtonLink>
          </div>

          <div className="min-w-0 max-w-full rounded-2xl border border-white/15 bg-navy-800 p-4 shadow-lift transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-white/25 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
              <span className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-white/85">
                {dashboardCopy.h1}
              </span>
              <span className="text-sm text-white/85 num">3 selected</span>
            </div>

            <div className="space-y-2.5">
              {[
                { ip: '103.87.14.22', badge: dashboardCopy.badges.expiring, tone: 'amber' as const, plan: 'IPv4' },
                { ip: '103.87.14.23', badge: dashboardCopy.badges.active, tone: 'green' as const, plan: 'IPv4' },
                { ip: '2401:4900:1a2b:9f01::42', badge: dashboardCopy.badges.grace, tone: 'red' as const, plan: 'IPv6' },
              ].map((row) => (
                <div
                  key={row.ip}
                  className="flex flex-col gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-3.5 py-2.5 transition-all duration-200 ease-out hover:border-emerald-400/40 hover:bg-white/[0.11] sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="h-3.5 w-3.5 shrink-0 rounded border border-white/30 bg-green-400/25" />
                    <span className="break-anywhere font-mono text-sm text-white/95 num sm:truncate">{row.ip}</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pl-6 sm:shrink-0 sm:justify-end sm:gap-2.5 sm:pl-0">
                    <span className="text-sm text-white/85">{row.plan}</span>
                    <Badge tone={row.tone === 'green' ? 'mint' : row.tone === 'amber' ? 'amber' : 'red'}>
                      <Dot tone={row.tone} />
                      {row.badge}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5 border-t border-white/15 pt-3">
              <span className="text-sm text-white/85">{dashboardCopy.actions.renewSelected}</span>
              <span className="rounded-md bg-white/10 px-3 py-1 text-sm text-white/90">
                {dashboardCopy.actions.invoice}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
