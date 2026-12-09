import { useMemo, useState } from 'react';
import { dashboardCopy, dashboardPreview } from '@/config/siteConfig';
import { ButtonLink } from '@/components/ui/Button';
import { TiltCard } from '@/components/ui/Card3D';
import { Reveal } from '@/components/ui/Reveal';
import { Badge, Dot } from '@/components/ui/Badge';
import { SlidingTabs } from '@/components/ui/SlidingTabs';

const calloutIcons = [
  'M8 2.5a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11Zm0 3v3l2 1.5',
  'M2.5 4.5h7v7h-7zM12.5 4.5h1v7h-1',
  'M8 3v10M3 8h10',
  'M8 2.5v7m0 0 2.5-2.5M8 9.5 5.5 7M3 12.5h10',
];

type ConsoleFilter = 'all' | 'active' | 'expiring' | 'grace';

const sampleRows = [
  { id: 'r1', ip: '103.87.14.22', status: 'expiring' as const, badge: dashboardCopy.badges.expiring, tone: 'amber' as const, plan: 'IPv4' },
  { id: 'r2', ip: '103.87.14.23', status: 'active' as const, badge: dashboardCopy.badges.active, tone: 'green' as const, plan: 'IPv4' },
  { id: 'r3', ip: '2401:4900:1a2b:9f01::42', status: 'grace' as const, badge: dashboardCopy.badges.grace, tone: 'red' as const, plan: 'IPv6' },
];

/** Section 10: what the dashboard does, illustrated with an interactive IP console preview. */
export function DashboardPreview() {
  const [filter, setFilter] = useState<ConsoleFilter>('all');

  const visibleRows = useMemo(
    () => (filter === 'all' ? sampleRows : sampleRows.filter((row) => row.status === filter)),
    [filter],
  );

  return (
    <section
      id="dashboard-preview"
      className="bg-fintech-grid-dark relative scroll-mt-[84px] overflow-x-clip bg-gradient-to-br from-[#070D19] via-[#0B1B2B] to-[#0D2B26] py-16 text-white sm:py-24"
    >
      <div className="shell relative">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">
          <Reveal className="min-w-0">
            <p className="eyebrow text-emerald-400">{dashboardPreview.eyebrow}</p>
            <h2 className="mt-3 h2 text-white">
              {dashboardPreview.h2}
            </h2>
            <p className="mt-4 w-full max-w-md text-[16px] leading-relaxed text-slate-300">
              {dashboardPreview.sub}
            </p>

            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {dashboardPreview.callouts.map((callout, index) => (
                <li
                  key={callout}
                  className="fx-card-dark flex min-w-0 items-center gap-3 px-3.5 py-3"
                >
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-emerald-500/15 text-emerald-400">
                    <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <path
                        d={calloutIcons[index]}
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-[14.5px] font-medium text-slate-100">{callout}</span>
                </li>
              ))}
            </ul>

            <ButtonLink to={dashboardPreview.cta.to} variant="accent" size="lg" className="mt-8">
              {dashboardPreview.cta.label}
            </ButtonLink>
          </Reveal>

          <Reveal delay={120} className="relative min-w-0">
            <div
              aria-hidden="true"
              className="ambient-glow drift-aura -right-8 -top-8 h-60 w-60 bg-emerald-400/25"
            />
            <TiltCard maxTilt={3.5} float className="min-w-0">
              <div className="surface-dark relative min-w-0 max-w-full overflow-hidden rounded-2xl bg-[#0B1215] p-5 sm:p-6">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="flow-beam pointer-events-none absolute -top-24 left-0 h-48 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                  <span className="font-display text-[12px] font-semibold uppercase tracking-[0.08em] text-slate-300">
                    {dashboardCopy.h1}
                  </span>
                  <span className="font-mono text-xs text-slate-400 num">
                    {visibleRows.length} selected
                  </span>
                </div>

                <div className="mt-3.5">
                  <SlidingTabs
                    ariaLabel="Filter sample console rows"
                    tone="dark"
                    value={filter}
                    onChange={setFilter}
                    options={[
                      { id: 'all', label: 'All' },
                      { id: 'active', label: dashboardCopy.badges.active },
                      { id: 'expiring', label: dashboardCopy.badges.expiring },
                      { id: 'grace', label: dashboardCopy.badges.grace },
                    ]}
                  />
                </div>

                <div key={filter} className="pop-in mt-4 space-y-2.5">
                  {visibleRows.map((row) => (
                    <div
                      key={row.ip}
                      className="flex flex-col gap-2 rounded-lg border border-white/10 bg-[#050810]/70 px-3.5 py-3 transition-all duration-200 ease-smooth hover:-translate-y-0.5 hover:border-emerald-400/35 sm:flex-row sm:items-center sm:justify-between sm:gap-3"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span className="h-3.5 w-3.5 shrink-0 rounded border border-emerald-400/50 bg-emerald-500/20" />
                        <span className="break-anywhere font-mono text-sm text-white num sm:truncate">{row.ip}</span>
                      </div>
                      <div className="flex flex-wrap items-center justify-between gap-2.5 pl-6 sm:shrink-0 sm:justify-end sm:pl-0">
                        <span className="font-mono text-xs text-slate-400">{row.plan}</span>
                        <Badge tone={row.tone === 'green' ? 'mint' : row.tone === 'amber' ? 'amber' : 'red'}>
                          <Dot tone={row.tone} />
                          {row.badge}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 pt-3.5">
                  <span className="text-xs font-medium text-emerald-400">{dashboardCopy.actions.renewSelected}</span>
                  <span className="rounded-md border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200">
                    {dashboardCopy.actions.invoice}
                  </span>
                </div>
              </div>
            </TiltCard>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
