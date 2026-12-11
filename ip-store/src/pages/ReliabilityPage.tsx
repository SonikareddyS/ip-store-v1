import { useState } from 'react';
import { reliabilityPage, seo } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { TiltCard } from '@/components/ui/Card3D';
import { Reveal } from '@/components/ui/Reveal';
import { RoutingDiagram } from '@/components/ui/RoutingDiagram';
import { cn } from '@/lib/cn';

const reliabilityIcons = [
  'M4.5 9.5a11 11 0 0 1 15 0M7.5 13a6.8 6.8 0 0 1 9 0M12 17h.01',
  'M4 7h12M12 3l4 4-4 4M20 17H8m4-4-4 4 4 4',
  'M4 5h16v6H4zM4 13h16v6H4zM8 8h.01M8 16h.01',
  'M3 6h12v9H3zM9 18h6M18 9h3v10h-5',
  'M8 2.5v3M16 2.5v3M4 8.5h16M5 5h14a1.5 1.5 0 0 1 1.5 1.5v12A1.5 1.5 0 0 1 19 20H5a1.5 1.5 0 0 1-1.5-1.5v-12A1.5 1.5 0 0 1 5 5Z',
];

function SafeguardGraphic({ index }: { index: number }) {
  return (
    <div aria-hidden="true" className="mt-5 rounded-xl border border-white/10 bg-[#050810]/90 p-4">
      <svg viewBox="0 0 340 74" className="h-auto w-full" fill="none">
        {index === 0 ? (
          <>
            <rect x="4" y="14" width="96" height="46" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(226,232,240,0.2)" />
            <text x="52" y="34" textAnchor="middle" fill="#E2E8F0" fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif">
              Home Wi-Fi drops
            </text>
            <text x="52" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="DM Sans, sans-serif">
              Hotspot on
            </text>
            <path d="M104 37h26" stroke="#34D399" strokeWidth="2" className="packet-flow" />
            <rect x="132" y="14" width="98" height="46" rx="8" fill="rgba(16,185,129,0.16)" stroke="rgba(52,211,153,0.5)" />
            <text x="181" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="JetBrains Mono, monospace">
              103.x.x.x
            </text>
            <text x="181" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="DM Sans, sans-serif">
              Unchanged
            </text>
            <path d="M234 37h18" stroke="#34D399" strokeWidth="2" className="packet-flow" />
            <rect x="254" y="14" width="82" height="46" rx="8" fill="rgba(16,185,129,0.22)" stroke="#34D399" />
            <text x="295" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif">
              Orders OK ✓
            </text>
          </>
        ) : index === 1 ? (
          <>
            <rect x="4" y="6" width="110" height="28" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(226,232,240,0.2)" />
            <text x="59" y="24" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
              Primary path A
            </text>
            <rect x="4" y="40" width="110" height="28" rx="6" fill="rgba(16,185,129,0.16)" stroke="#34D399" />
            <text x="59" y="58" textAnchor="middle" fill="#6EE7B7" fontSize="10.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
              Secondary route B
            </text>
            <path d="M118 20c22 0 22 17 44 17" stroke="#64748B" strokeWidth="1.5" strokeDasharray="3 3" />
            <path d="M118 54c22 0 22-17 44-17" stroke="#34D399" strokeWidth="2" className="packet-flow" />
            <rect x="166" y="14" width="170" height="46" rx="8" fill="rgba(16,185,129,0.16)" stroke="rgba(52,211,153,0.5)" />
            <text x="251" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif">
              Same registered IP held
            </text>
            <text x="251" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="JetBrains Mono, monospace">
              Automatic failover
            </text>
          </>
        ) : index === 2 ? (
          <>
            <rect x="4" y="14" width="100" height="46" rx="8" fill="rgba(244,63,94,0.14)" stroke="rgba(251,113,133,0.5)" />
            <text x="54" y="34" textAnchor="middle" fill="#FDA4AF" fontSize="10.5" fontWeight="700" fontFamily="DM Sans, sans-serif">
              Hardware fault
            </text>
            <text x="54" y="50" textAnchor="middle" fill="#CBD5E1" fontSize="10" fontFamily="DM Sans, sans-serif">
              Node swapped
            </text>
            <path d="M108 37h26" stroke="#34D399" strokeWidth="2" className="packet-flow" />
            <rect x="136" y="14" width="200" height="46" rx="8" fill="rgba(16,185,129,0.16)" stroke="rgba(52,211,153,0.5)" />
            <text x="236" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif">
              Same static IP address stays yours
            </text>
            <text x="236" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="DM Sans, sans-serif">
              No need to re-whitelist
            </text>
          </>
        ) : index === 3 ? (
          <>
            <rect x="4" y="14" width="98" height="46" rx="8" fill="rgba(255,255,255,0.05)" stroke="rgba(226,232,240,0.2)" />
            <text x="53" y="34" textAnchor="middle" fill="#E2E8F0" fontSize="10.5" fontWeight="600" fontFamily="DM Sans, sans-serif">
              Broker 1 &amp; 2
            </text>
            <text x="53" y="50" textAnchor="middle" fill="#94A3B8" fontSize="10" fontFamily="DM Sans, sans-serif">
              Registered IPs
            </text>
            <path d="M106 37h26" stroke="#34D399" strokeWidth="2" className="packet-flow" />
            <rect x="134" y="14" width="202" height="46" rx="8" fill="rgba(16,185,129,0.16)" stroke="rgba(52,211,153,0.5)" />
            <text x="235" y="34" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700" fontFamily="DM Sans, sans-serif">
              1 backup IP supported by NSE
            </text>
            <text x="235" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="10" fontFamily="DM Sans, sans-serif">
              No login / trading password needed
            </text>
          </>
        ) : (
          <>
            {['−7d', '−3d', '−1d', 'Grace'].map((step, i) => {
              const x = 6 + i * 84;
              const isGrace = i === 3;
              return (
                <g key={step}>
                  <rect
                    x={x}
                    y="14"
                    width="74"
                    height="46"
                    rx="8"
                    fill={isGrace ? 'rgba(245,158,11,0.16)' : 'rgba(16,185,129,0.14)'}
                    stroke={isGrace ? 'rgba(251,191,36,0.5)' : 'rgba(52,211,153,0.45)'}
                  />
                  <text
                    x={x + 37}
                    y="35"
                    textAnchor="middle"
                    fill={isGrace ? '#FDE68A' : '#6EE7B7'}
                    fontSize="11.5"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {step}
                  </text>
                  <text
                    x={x + 37}
                    y="50"
                    textAnchor="middle"
                    fill="#E2E8F0"
                    fontSize="9.5"
                    fontFamily="DM Sans, sans-serif"
                  >
                    {isGrace ? '3d window' : 'Reminder'}
                  </text>
                </g>
              );
            })}
          </>
        )}
      </svg>
    </div>
  );
}

/** /reliability-and-security — interactive 5-safeguard showcase and 7 security guarantees. */
export function ReliabilityPage() {
  useDocumentMeta(seo.reliability);
  const [activeSafeguard, setActiveSafeguard] = useState(0);
  const currentSafeguard =
    reliabilityPage.reliability.items[activeSafeguard] ?? reliabilityPage.reliability.items[0];

  return (
    <>
      <PageHeader
        eyebrow="Reliability and security"
        title={reliabilityPage.h1}
        intro={<p>{reliabilityPage.intro}</p>}
      />

      <section className="bg-fintech-indigo border-b border-slate-200/80 py-8 sm:py-10">
        <Reveal className="shell">
          <RoutingDiagram variant="light" />
        </Reveal>
      </section>

      <section className="bg-fintech-warm border-b border-slate-200/80 py-14 sm:py-16">
        <div className="shell">
          <Reveal>
            <p className="eyebrow">Failure safeguards</p>
            <h2 className="mt-2 max-w-3xl h2">
              {reliabilityPage.reliability.title}
            </h2>
          </Reveal>

          <Reveal className="mt-8 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            {/* Left interactive 5-safeguard selector */}
            <div
              role="tablist"
              aria-label="Select reliability safeguard"
              className="grid gap-3"
            >
              {reliabilityPage.reliability.items.map((item, index) => {
                const selected = index === activeSafeguard;
                return (
                  <button
                    key={item.title}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveSafeguard(index)}
                    className={cn(
                      'group fx-card flex items-center justify-between gap-4 bg-white p-5 text-left transition-all duration-200 ease-spring',
                      selected
                        ? 'border-emerald-600 bg-gradient-to-r from-[#ECFDF5] via-[#EEF2FF]/45 to-white ring-2 ring-emerald-500/35'
                        : 'hover:border-emerald-500/40',
                    )}
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span
                        className={cn(
                          'grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-colors duration-200 ease-smooth',
                          selected
                            ? 'border-emerald-600 bg-emerald-600 text-white'
                            : 'border-emerald-200 bg-[#ECFDF5] text-emerald-700 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
                        )}
                      >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                          <path
                            d={reliabilityIcons[index] ?? reliabilityIcons[0]}
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <span className="font-display text-[15.5px] font-semibold leading-snug text-ink">
                        {item.title}
                      </span>
                    </div>
                    <span
                      className={cn(
                        'shrink-0 font-mono text-xs font-semibold num',
                        selected ? 'text-emerald-700' : 'text-slate-400',
                      )}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Right: Morphing obsidian safeguard architecture detail panel */}
            <TiltCard maxTilt={3.2} className="lg:sticky lg:top-24">
              <div
                key={currentSafeguard.title}
                className="surface-dark fade-in relative overflow-hidden rounded-2xl p-6 text-white sm:p-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="flow-beam pointer-events-none absolute -top-20 left-0 h-44 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
                />
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3.5">
                  <span className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-emerald-400">
                    Safeguard architecture
                  </span>
                  <span className="font-mono text-xs text-slate-400 num">
                    {String(activeSafeguard + 1).padStart(2, '0')} / 05
                  </span>
                </div>

                <h3 className="h3 mt-4 text-white">{currentSafeguard.title}</h3>
                {currentSafeguard.problem ? (
                  <p className="mt-2.5 text-[15px] leading-relaxed text-slate-300">
                    {currentSafeguard.problem}
                  </p>
                ) : null}

                <SafeguardGraphic index={activeSafeguard} />

                <div className="mt-5 rounded-xl border border-emerald-400/30 bg-emerald-500/10 p-4">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    What we do
                  </p>
                  <p className="mt-1.5 text-[15px] leading-relaxed text-white">
                    {currentSafeguard.response}
                  </p>
                </div>

                {currentSafeguard.footnotes?.length ? (
                  <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4">
                    {currentSafeguard.footnotes.map((note) => (
                      <li key={note} className="text-xs leading-relaxed text-slate-400">
                        {note}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </TiltCard>
          </Reveal>

          <TiltCard maxTilt={2.2} className="mt-8">
            <div className="surface-dark grid grid-cols-1 gap-4 rounded-2xl p-5 text-white sm:grid-cols-[auto_minmax(0,1fr)_minmax(0,1fr)] sm:items-center sm:gap-6 sm:p-6">
              <span className="font-display text-[12px] font-semibold uppercase tracking-[0.08em] text-emerald-400">
                {reliabilityPage.reliability.whereWeRun.label}
              </span>
              <p className="text-sm leading-relaxed text-slate-200">
                {reliabilityPage.reliability.whereWeRun.dataCentre}
              </p>
              <p className="text-sm leading-relaxed text-slate-300">
                {reliabilityPage.reliability.whereWeRun.latency}
              </p>
            </div>
          </TiltCard>
        </div>
      </section>

      <section className="bg-fintech-mint py-14 sm:py-16">
        <div className="shell">
          <Reveal>
            <h2 className="max-w-3xl h2">{reliabilityPage.security.title}</h2>
          </Reveal>

          <Reveal className="reveal-stagger mt-8 grid items-stretch gap-4 md:grid-cols-2">
            {reliabilityPage.security.items.map((item, index) => (
              <TiltCard key={item.title} maxTilt={3} className="h-full">
                <article className="group fx-card flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-emerald-200 bg-[#ECFDF5] text-emerald-700 transition-colors duration-200 ease-smooth group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white">
                        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                          <path
                            d="M8 1.8 13.2 4v4.1c0 3-2.2 5.1-5.2 6.1-3-1-5.2-3.1-5.2-6.1V4L8 1.8Z"
                            stroke="currentColor"
                            strokeWidth="1.4"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                      <h3 className="h4">{item.title}</h3>
                    </div>
                    <p className="mt-3 body-sm">{item.body}</p>
                  </div>
                  <span className="mt-4 block border-t border-slate-100 pt-3 font-mono text-xs text-slate-500 num">
                    {String(index + 1).padStart(2, '0')} / 07
                  </span>
                </article>
              </TiltCard>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}
