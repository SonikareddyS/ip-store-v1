import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { brokerCheck, routes, seo } from '@/config/siteConfig';
import { brokers } from '@/config/brokers';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { BrokerCheck } from '@/components/home/BrokerCheck';
import { ComparePreview } from '@/components/home/ComparePreview';
import { Badge } from '@/components/ui/Badge';
import { BrokerLogo } from '@/components/ui/BrokerLogo';
import { TiltCard } from '@/components/ui/Card3D';
import { Reveal } from '@/components/ui/Reveal';
import { RoutingDiagram } from '@/components/ui/RoutingDiagram';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { cn } from '@/lib/cn';

type ProtocolFilter = 'all' | 'verified' | 'check';
type RouteSimMode = 'ipv4' | 'ipv6' | 'dynamic';

const routeModes: {
  id: RouteSimMode;
  label: string;
  ip: string;
  brokerOutcome: string;
  statusNote: string;
  detail: string;
  allowed: boolean;
}[] = [
  {
    id: 'ipv4',
    label: 'Static IPv4 · ₹350/mo',
    ip: '103.87.14.22',
    brokerOutcome: 'Whitelisted · Works everywhere',
    statusNote: 'Static · Fixed exit',
    detail: 'Works with every listed broker even if your home Wi-Fi or hotspot changes mid-session.',
    allowed: true,
  },
  {
    id: 'ipv6',
    label: 'Static IPv6 · ₹150/mo',
    ip: '2401:4900::42',
    brokerOutcome: 'Whitelisted · Supported brokers',
    statusNote: 'Static · Fixed exit',
    detail: 'Accepted on modern IPv6-ready brokers including Zerodha.',
    allowed: true,
  },
  {
    id: 'dynamic',
    label: 'Home Wi-Fi (Dynamic)',
    ip: '49.36.x.x (rotates)',
    brokerOutcome: 'Blocked on IP mismatch',
    statusNote: 'Unstable · Rotates',
    detail: 'Router restarts or SIM tower switches change your IP and fail the broker whitelist check.',
    allowed: false,
  },
];


/** /brokers — visual routing flow, protocol simulator, search, and filterable broker list. */
export function BrokersPage() {
  useDocumentMeta({ title: seo.brokers.title, description: seo.home.description });
  const [filter, setFilter] = useState<ProtocolFilter>('all');
  const [routeMode, setRouteMode] = useState<RouteSimMode>('ipv4');
  const [hoveredDirectoryId, setHoveredDirectoryId] = useState<string | null>(null);

  const activeRoute = routeModes.find((m) => m.id === routeMode) ?? routeModes[0];

  const filteredBrokers = useMemo(() => {
    if (filter === 'verified') return brokers.filter((b) => Boolean(b.protocols?.length));
    if (filter === 'check') return brokers.filter((b) => !b.protocols?.length);
    return brokers;
  }, [filter]);

  return (
    <>
      <PageHeader
        eyebrow="Brokers"
        title={brokerCheck.label}
        intro={<p>Search your broker below to check protocol support and open its step-by-step setup guide.</p>}
        aside={
          <TiltCard maxTilt={3.2} float>
            <div className="surface-dark relative overflow-hidden rounded-xl p-5 text-white">
              <div
                aria-hidden="true"
                className="flow-beam pointer-events-none absolute -top-20 left-0 h-40 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
              />
              <p className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-emerald-400">
                How brokers verify your orders
              </p>
              <div className="mt-4 flex items-center justify-between gap-2 text-center text-xs">
                <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2.5">
                  <span className="block font-medium text-slate-200">Your Device</span>
                  <span className="mt-0.5 block font-mono text-[10px] text-slate-400">Home / VPS</span>
                </div>
                <span aria-hidden="true" className="font-mono text-emerald-400">→</span>
                <div className="flex-1 rounded-lg border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-2.5">
                  <span className="block font-medium text-emerald-200">Static IP</span>
                  <span className="mt-0.5 block font-mono text-[10px] text-emerald-300">103.x.x.x</span>
                </div>
                <span aria-hidden="true" className="font-mono text-emerald-400">→</span>
                <div className="flex-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-2.5">
                  <span className="block font-medium text-slate-200">Broker API</span>
                  <span className="mt-0.5 block font-mono text-[10px] text-emerald-400">Accepted ✓</span>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                Your broker sees only your registered static IP, even if your home Wi-Fi restarts.
              </p>
            </div>
          </TiltCard>
        }
      />

      <section className="bg-fintech-mint border-b border-slate-200 py-10 sm:py-12">
        <div className="shell space-y-6">
          <Reveal>
            <RoutingDiagram variant="light" />
          </Reveal>

          <Reveal className="reveal-stagger grid items-stretch gap-4 md:grid-cols-3">
            {[
              {
                num: '01',
                title: 'Search your broker',
                body: 'Check right below whether your broker accepts IPv4, IPv6, or both.',
              },
              {
                num: '02',
                title: 'Get your dedicated IP',
                body: 'IPv4 works everywhere (₹350/mo + GST); IPv6 starts at ₹150/mo + GST.',
              },
              {
                num: '03',
                title: 'Whitelist once in API settings',
                body: 'Paste the IP in your broker portal. Switch or add brokers for ₹50.',
              },
            ].map((step) => (
              <TiltCard key={step.num} maxTilt={3} className="h-full">
                <div className="fx-card flex h-full flex-col justify-between p-6">
                  <div>
                    <span className="font-mono text-xs font-semibold text-emerald-700 num">{step.num}</span>
                    <h2 className="h4 mt-2.5 text-ink">{step.title}</h2>
                    <p className="body-sm mt-2">{step.body}</p>
                  </div>
                </div>
              </TiltCard>
            ))}
          </Reveal>

          {/* Split Interactive Protocol & Route Simulator */}
          <Reveal delay={80} className="fx-card bg-white p-5 sm:p-7">
            <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)]">
              <div className="min-w-0">
                <p className="eyebrow">Interactive route simulator</p>
                <h2 className="h3 mt-2 text-ink">Compare how brokers see each route</h2>
                <p className="body-sm mt-2">
                  Switch between a dedicated IP Store address and a standard home internet connection.
                </p>

                <div
                  role="tablist"
                  aria-label="Select route type to simulate"
                  className="mt-5 grid gap-2.5 sm:grid-cols-3 lg:grid-cols-1"
                >
                  {routeModes.map((mode) => {
                    const active = mode.id === routeMode;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setRouteMode(mode.id)}
                        className={cn(
                          'flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all duration-200 ease-smooth',
                          active
                            ? mode.allowed
                              ? 'border-emerald-600 bg-gradient-to-r from-[#ECFDF5] to-[#EEF2FF]/60 ring-2 ring-emerald-500/25'
                              : 'border-rose-400 bg-rose-50/70 ring-2 ring-rose-400/20'
                            : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50',
                        )}
                      >
                        <span className="min-w-0 font-display text-sm font-semibold text-ink">{mode.label}</span>
                        <span
                          className={cn(
                            'whitespace-nowrap shrink-0 font-mono text-xs font-medium num',
                            mode.allowed ? 'text-emerald-700' : 'text-rose-700',
                          )}
                        >
                          {mode.statusNote}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <TiltCard maxTilt={2.2} className="min-w-0">
                <div className="surface-dark relative overflow-hidden rounded-2xl p-6 text-white">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                    <span className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-emerald-400">
                      Broker API check
                    </span>
                    <span
                      className={cn(
                        'font-mono text-xs font-semibold',
                        activeRoute.allowed ? 'text-emerald-300' : 'text-rose-300',
                      )}
                    >
                      {activeRoute.brokerOutcome}
                    </span>
                  </div>

                  <div key={activeRoute.id} className="mt-5 fade-in">
                    <svg viewBox="0 0 380 120" className="h-auto w-full" fill="none" aria-hidden="true">
                      <rect x="4" y="24" width="96" height="72" rx="10" fill="rgba(255,255,255,0.05)" stroke="rgba(226,232,240,0.2)" />
                      <text x="52" y="53" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                        Your App
                      </text>
                      <text x="52" y="72" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="DM Sans, sans-serif">
                        Wi-Fi / 5G
                      </text>

                      <path
                        d="M102 60h34"
                        stroke={activeRoute.allowed ? '#34D399' : '#FB7185'}
                        strokeWidth="2"
                        className={activeRoute.allowed ? 'packet-flow' : undefined}
                        strokeDasharray={activeRoute.allowed ? undefined : '4 4'}
                      />

                      <rect
                        x="138"
                        y="16"
                        width="120"
                        height="88"
                        rx="11"
                        fill={activeRoute.allowed ? 'rgba(16,185,129,0.14)' : 'rgba(244,63,94,0.14)'}
                        stroke={activeRoute.allowed ? 'rgba(52,211,153,0.5)' : 'rgba(251,113,133,0.5)'}
                      />
                      <text
                        x="198"
                        y="40"
                        textAnchor="middle"
                        fill={activeRoute.allowed ? '#6EE7B7' : '#FDA4AF'}
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {activeRoute.allowed ? 'SEEN BY BROKER' : 'UNREGISTERED'}
                      </text>
                      <text x="198" y="64" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
                        {activeRoute.ip}
                      </text>
                      <text x="198" y="84" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="DM Sans, sans-serif">
                        {activeRoute.allowed ? 'Dedicated to you' : 'Changes on reconnect'}
                      </text>

                      <path
                        d="M260 60h26"
                        stroke={activeRoute.allowed ? '#34D399' : '#FB7185'}
                        strokeWidth="2"
                        className={activeRoute.allowed ? 'packet-flow' : undefined}
                        strokeDasharray={activeRoute.allowed ? undefined : '4 4'}
                      />

                      <rect x="288" y="24" width="88" height="72" rx="10" fill="rgba(255,255,255,0.06)" stroke="rgba(226,232,240,0.22)" />
                      <text x="332" y="53" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                        Broker
                      </text>
                      <text
                        x="332"
                        y="73"
                        textAnchor="middle"
                        fill={activeRoute.allowed ? '#34D399' : '#FDA4AF'}
                        fontSize="10.5"
                        fontWeight="700"
                        fontFamily="DM Sans, sans-serif"
                      >
                        {activeRoute.allowed ? 'Accepted ✓' : 'Blocked ✕'}
                      </text>
                    </svg>

                    <p className="mt-3.5 text-sm leading-relaxed text-slate-300">{activeRoute.detail}</p>
                  </div>
                </div>
              </TiltCard>
            </div>
          </Reveal>
        </div>
      </section>

      <BrokerCheck />

      <section className="bg-fintech-warm border-b border-slate-200/80 py-14 sm:py-16">
        <div className="shell">
          <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow">Directory</p>
              <h2 className="h3 mt-2">Supported brokers ({filteredBrokers.length})</h2>
            </div>

            <SlidingTabs
              role="group"
              ariaLabel="Filter brokers by protocol support"
              value={filter}
              onChange={setFilter}
              options={[
                { id: 'all', label: 'All brokers' },
                { id: 'verified', label: 'IPv4 · IPv6' },
                { id: 'check', label: 'Broker-specific check' },
              ]}
            />
          </Reveal>

          {filteredBrokers.length > 1 ? (
            <div
              key={filter}
              className="flow-marquee pop-in mt-6 py-4"
              aria-label="Supported brokers directory"
              onMouseLeave={() => setHoveredDirectoryId(null)}
            >
              <div className="flow-marquee-track flow-marquee-track--slow">
                {[0, 1].map((copyIdx) => (
                  <ul
                    key={copyIdx}
                    aria-hidden={copyIdx === 1 || undefined}
                    className={cn(
                      'flow-marquee-group',
                      copyIdx === 1 && 'flow-marquee-duplicate',
                    )}
                  >
                    {filteredBrokers.map((broker) => {
                      const isHovered = hoveredDirectoryId === broker.id;
                      const hasHover = hoveredDirectoryId !== null;
                      return (
                        <li key={`${copyIdx}-${broker.id}`} className="w-[300px] shrink-0 sm:w-[335px]">
                          <Link
                            to={`${routes.brokers}/${broker.id}`}
                            tabIndex={copyIdx === 1 ? -1 : undefined}
                            onMouseEnter={() => setHoveredDirectoryId(broker.id)}
                            onFocus={() => setHoveredDirectoryId(broker.id)}
                            onBlur={() => setHoveredDirectoryId(null)}
                            className={cn(
                              'group flex h-full flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-300 ease-smooth',
                              isHovered
                                ? 'z-10 -translate-y-1.5 scale-[1.03] border-emerald-400/55 bg-gradient-to-br from-[#070D16] via-[#0B1926] to-[#0C2B27] text-white shadow-[0_24px_48px_-16px_rgba(7,13,22,0.68)]'
                                : hasHover
                                  ? 'scale-[0.97] border-slate-200/60 bg-white/60 opacity-40 grayscale-[35%] shadow-none'
                                  : 'border-slate-200/75 bg-white/75 opacity-80 shadow-xs',
                            )}
                          >
                            <div>
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex min-w-0 items-center gap-3">
                                  <BrokerLogo
                                    id={broker.id}
                                    size="md"
                                    className={cn(
                                      'transition-transform duration-300',
                                      isHovered && 'scale-105 shadow-md',
                                    )}
                                  />
                                  <span
                                    className={cn(
                                      'truncate font-display text-[16px] font-semibold transition-colors duration-300',
                                      isHovered ? 'text-white' : 'text-ink',
                                    )}
                                  >
                                    {broker.name}
                                  </span>
                                </div>
                                <span className="flex shrink-0 items-center gap-1.5">
                                  {broker.protocols ? (
                                    broker.protocols.map((p) => (
                                      <Badge
                                        key={p}
                                        tone={p === 'ipv6' ? 'mint' : 'neutral'}
                                        className={cn(
                                          isHovered && 'border-emerald-400/35 bg-emerald-500/20 text-emerald-200',
                                        )}
                                      >
                                        {p === 'ipv4' ? 'IPv4' : 'IPv6'}
                                      </Badge>
                                    ))
                                  ) : (
                                    <Badge
                                      tone="neutral"
                                      className={cn(isHovered && 'border-white/20 bg-white/10 text-slate-200')}
                                    >
                                      Check broker
                                    </Badge>
                                  )}
                                </span>
                              </div>

                              <p
                                className={cn(
                                  'mt-4 text-[13.5px] leading-relaxed transition-colors duration-300',
                                  isHovered ? 'text-slate-300' : 'text-slate-600',
                                )}
                              >
                                {broker.protocols?.includes('ipv6')
                                  ? 'Supports dedicated IPv4 and IPv6 static IPs for API order whitelisting.'
                                  : 'Dedicated IPv4 static IP with step-by-step API whitelist setup guide.'}
                              </p>
                            </div>

                            <div
                              className={cn(
                                'mt-5 flex items-center justify-between border-t pt-3.5 text-xs transition-colors duration-300',
                                isHovered ? 'border-white/10' : 'border-slate-100',
                              )}
                            >
                              <span
                                className={cn(
                                  'font-medium transition-colors duration-300',
                                  isHovered ? 'text-emerald-300' : 'text-slate-500',
                                )}
                              >
                                View {broker.name} setup guide
                              </span>
                              <span
                                aria-hidden="true"
                                className={cn(
                                  'font-mono font-semibold transition-all duration-300 ease-smooth',
                                  isHovered ? 'translate-x-1 text-emerald-400' : 'text-slate-400',
                                )}
                              >
                                →
                              </span>
                            </div>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                ))}
              </div>
            </div>
          ) : (
            <ul key={filter} className="pop-in mt-6 grid max-w-md grid-cols-1">
              {filteredBrokers.map((broker) => {
                const isHovered = hoveredDirectoryId === broker.id;
                return (
                  <li key={broker.id}>
                    <Link
                      to={`${routes.brokers}/${broker.id}`}
                      onMouseEnter={() => setHoveredDirectoryId(broker.id)}
                      onMouseLeave={() => setHoveredDirectoryId(null)}
                      className={cn(
                        'group flex h-full flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-300 ease-smooth',
                        isHovered
                          ? '-translate-y-1.5 scale-[1.02] border-emerald-400/55 bg-gradient-to-br from-[#070D16] via-[#0B1926] to-[#0C2B27] text-white shadow-[0_24px_48px_-16px_rgba(7,13,22,0.68)]'
                          : 'border-slate-200/80 bg-white/80 opacity-85 shadow-xs',
                      )}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3">
                            <BrokerLogo id={broker.id} size="md" />
                            <span className={cn('truncate font-display text-[16px] font-semibold', isHovered ? 'text-white' : 'text-ink')}>
                              {broker.name}
                            </span>
                          </div>
                          <span className="flex shrink-0 items-center gap-1.5">
                            {broker.protocols?.map((p) => (
                              <Badge
                                key={p}
                                tone={p === 'ipv6' ? 'mint' : 'neutral'}
                                className={cn(isHovered && 'border-emerald-400/35 bg-emerald-500/20 text-emerald-200')}
                              >
                                {p === 'ipv4' ? 'IPv4' : 'IPv6'}
                              </Badge>
                            ))}
                          </span>
                        </div>
                        <p className={cn('mt-4 text-[13.5px] leading-relaxed', isHovered ? 'text-slate-300' : 'text-slate-600')}>
                          Supports dedicated IPv4 and IPv6 static IPs for API order whitelisting.
                        </p>
                      </div>
                      <div className={cn('mt-5 flex items-center justify-between border-t pt-3.5 text-xs', isHovered ? 'border-white/10' : 'border-slate-100')}>
                        <span className={cn('font-medium', isHovered ? 'text-emerald-300' : 'text-slate-500')}>
                          View {broker.name} setup guide
                        </span>
                        <span aria-hidden="true" className={cn('font-mono font-semibold', isHovered ? 'text-emerald-400' : 'text-slate-400')}>
                          →
                        </span>
                      </div>
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>

      <ComparePreview />
    </>
  );
}
