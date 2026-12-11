import { useEffect, useState } from 'react';
import { pickSetup } from '@/config/siteConfig';
import { SmartLink } from '@/components/ui/SmartLink';
import { TiltCard } from '@/components/ui/Card3D';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';
import { calculateQuote, formatInr } from '@/lib/pricing';

const CYCLE_MS = 4600;

/** Illustrative desk order, priced by the same engine as checkout (₹350/month + GST per IPv4). */
const deskQuote = calculateQuote({ protocol: 'ipv4', months: 1, quantity: 10, extraBrokers: 0 });

/** Mini SVG glyph shown inside each persona card. */
function PersonaGlyph({ index, active }: { index: number; active: boolean }) {
  const stroke = active ? '#047857' : '#64748B';
  const fill = active ? '#ECFDF5' : '#F8FAFC';
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid h-9 w-9 shrink-0 place-items-center rounded-lg border transition-colors duration-200 ease-smooth',
        active ? 'border-emerald-300 bg-emerald-50' : 'border-slate-200 bg-white',
      )}
    >
      <svg width="19" height="19" viewBox="0 0 24 24" fill="none">
        {index === 0 ? (
          <>
            <rect x="2.5" y="4" width="19" height="16" rx="3" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <path d="m8.5 10-2.5 2 2.5 2M15.5 10l2.5 2-2.5 2M13 9l-2 6" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : index === 1 ? (
          <>
            <rect x="2.5" y="4" width="19" height="16" rx="3" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <path d="M6 9.5h12M6 14.5h12" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="9" cy="9.5" r="1.8" fill="#fff" stroke={stroke} strokeWidth="1.5" />
            <circle cx="15" cy="14.5" r="1.8" fill="#fff" stroke={stroke} strokeWidth="1.5" />
          </>
        ) : index === 2 ? (
          <>
            <circle cx="12" cy="7" r="3" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <circle cx="5.5" cy="16" r="2.5" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <circle cx="18.5" cy="16" r="2.5" fill={fill} stroke={stroke} strokeWidth="1.5" />
            <path d="M10 9.5 7 14M14 9.5l3 4.5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          </>
        ) : (
          <>
            {[0, 1, 2].map((r) =>
              [0, 1, 2].map((c) => (
                <rect
                  key={`${r}-${c}`}
                  x={3 + c * 6.5}
                  y={3 + r * 6.5}
                  width="5"
                  height="5"
                  rx="1.2"
                  fill={r === 0 && c === 0 ? stroke : fill}
                  stroke={stroke}
                  strokeWidth="1.3"
                />
              )),
            )}
          </>
        )}
      </svg>
    </span>
  );
}

function StageFrame({
  activeIndex,
  onUserInteract,
}: {
  activeIndex: number;
  onUserInteract: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [proxyEnabled, setProxyEnabled] = useState(true);
  const [selectedFamily, setSelectedFamily] = useState(0);

  const codeSnippet = `PROXY_URL = "http://USERNAME:PASSWORD@103.87.14.22:443"\nsession.proxies = {"http": PROXY_URL, "https": PROXY_URL}`;

  const handleCopy = async () => {
    onUserInteract();
    try {
      await navigator.clipboard.writeText(codeSnippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  if (activeIndex === 0) {
    return (
      <div key="stage-code" className="fade-in space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-xs text-slate-300">trade_bot.py</span>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 font-mono text-[11px] font-medium text-white transition-colors hover:bg-white/15"
          >
            {copied ? 'Copied ✓' : 'Copy snippet'}
          </button>
        </div>

        <div className="overflow-x-auto rounded-lg border border-white/10 bg-[#050810] p-4 font-mono text-xs leading-relaxed text-slate-200 sm:text-[13px]">
          <div className="text-slate-500"># Send every order through your static IP</div>
          <div className="mt-1 text-emerald-300">
            PROXY_URL = &quot;http://USER:PASS@103.87.14.22:443&quot;
          </div>
          <div className="text-sky-200">
            session.proxies = &#123;&quot;http&quot;: PROXY_URL, &quot;https&quot;: PROXY_URL&#125;
          </div>
          <div className="mt-2 text-slate-300">
            res = session.post(&quot;https://api.broker.in/orders&quot;, json=order)
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-2.5 text-xs text-emerald-200">
          <span className="font-mono num">Source IP: 103.87.14.22</span>
          <span className="font-medium">Python · Node · Any HTTP client</span>
        </div>
      </div>
    );
  }

  if (activeIndex === 1) {
    return (
      <div key="stage-tool" className="fade-in space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">
            Algo Tool Connection
          </span>
          <button
            type="button"
            onClick={() => {
              onUserInteract();
              setProxyEnabled((v) => !v);
            }}
            className={cn(
              'inline-flex max-w-full items-center gap-2 rounded-lg border px-3 py-1 text-xs font-medium transition-colors duration-150',
              proxyEnabled
                ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
                : 'border-amber-400/40 bg-amber-500/15 text-amber-200',
            )}
          >
            {proxyEnabled ? 'Static IP Proxy ON' : 'Proxy Bypassed (Click to enable)'}
          </button>
        </div>

        <div className="space-y-3 rounded-lg border border-white/10 bg-white/[0.03] p-4">
          <div className="grid grid-cols-1 gap-3 font-mono text-xs num min-[380px]:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-[#050810] px-3 py-2.5">
              <span className="block text-[10px] uppercase text-slate-500">Proxy Host</span>
              <span className="mt-0.5 block text-white">103.87.14.22</span>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#050810] px-3 py-2.5">
              <span className="block text-[10px] uppercase text-slate-500">Port</span>
              <span className="mt-0.5 block text-white">443</span>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#050810] px-3 py-2.5 font-mono text-xs text-slate-300">
            <span className="block text-[10px] uppercase text-slate-500">Credentials</span>
            <span className="mt-0.5 block break-anywhere">trader_id · ••••••••••••</span>
          </div>
        </div>

        <div
          className={cn(
            'flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-xs transition-colors',
            proxyEnabled
              ? 'border-emerald-500/25 bg-emerald-500/10 text-emerald-200'
              : 'border-rose-400/30 bg-rose-500/15 text-rose-200',
          )}
        >
          <span>
            {proxyEnabled
              ? 'Broker sees your registered static IP'
              : 'Dynamic Wi-Fi IP exposed — broker may reject order'}
          </span>
          <span className="shrink-0 font-mono font-semibold">{proxyEnabled ? '200 OK' : '403 Risk'}</span>
        </div>
      </div>
    );
  }

  if (activeIndex === 2) {
    const familyRows = [
      { who: 'Self', broker: 'Zerodha', ip: '103.87.14.22', note: 'Renews 31 Dec' },
      { who: 'Spouse', broker: 'Upstox', ip: '103.87.14.23', note: 'Renews 31 Dec' },
      { who: 'Dependent parent', broker: 'Dhan', ip: '103.87.14.29', note: 'Expiring soon' },
    ];

    return (
      <div key="stage-family" className="fade-in space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">
            Family Account Roster
          </span>
          <span className="font-mono text-xs text-emerald-400">
            SEBI para 5.I(c)
          </span>
        </div>

        <div className="space-y-2">
          {familyRows.map((row, idx) => (
            <button
              key={row.who}
              type="button"
              onClick={() => {
                onUserInteract();
                setSelectedFamily(idx);
              }}
              className={cn(
                'flex w-full items-center justify-between gap-2 rounded-lg border px-3.5 py-2.5 text-left text-xs transition-colors duration-150',
                selectedFamily === idx
                  ? 'border-emerald-400/45 bg-emerald-500/10 text-white'
                  : 'border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/[0.06]',
              )}
            >
              <div>
                <p className="font-semibold text-white">{row.who}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">{row.broker}</p>
              </div>
              <div className="text-right font-mono num">
                <p className="text-emerald-300">{row.ip}</p>
                <p className="mt-0.5 text-[10px] text-slate-400">{row.note}</p>
              </div>
            </button>
          ))}
        </div>

        <p className="rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-slate-300">
          Self, spouse, dependent children, and dependent parents covered on one dashboard.
        </p>
      </div>
    );
  }

  return (
    <div key="stage-desk" className="fade-in space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">
          Trading Desk &amp; GST Billing
        </span>
        <span className="font-mono text-xs text-emerald-400">
          Bulk allocation
        </span>
      </div>

      <div className="space-y-3 rounded-lg border border-white/10 bg-[#050810] p-4 text-xs num">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
          <span className="text-slate-300">
            {deskQuote.quantity}× IPv4 static IP ({deskQuote.months} month)
          </span>
          <span className="font-mono font-medium text-white">{formatInr(deskQuote.subtotalInr)}</span>
        </div>
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
          <span className="text-slate-300">GST 18% · input credit</span>
          <span className="font-mono font-medium text-emerald-400">+ {formatInr(deskQuote.gstInr)}</span>
        </div>
        <div className="flex items-center justify-between gap-3 pt-0.5 font-semibold text-white">
          <span>Total</span>
          <span className="font-mono text-sm">{formatInr(deskQuote.totalInr)}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2.5 text-xs text-slate-300">
        <span>More than 5 IPs · Renewals in bulk</span>
        <span className="font-mono text-emerald-400">GST invoice</span>
      </div>
    </div>
  );
}

/** Section 5: interactive moving-frame showcase for the four trading setups. */
export function PickSetup() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % pickSetup.personas.length);
    }, CYCLE_MS);

    return () => window.clearInterval(timer);
  }, [isPaused]);

  const selectPersona = (index: number) => {
    setActiveIndex(index);
    setIsPaused(true);
  };

  return (
    <section
      id="pick-your-setup"
      className="bg-fintech-sky scroll-mt-[84px] border-b border-slate-200/80 py-16 sm:py-24"
    >
      <div className="shell">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="eyebrow">{pickSetup.eyebrow}</p>
            <h2 className="mt-3 h2">{pickSetup.h2}</h2>
          </div>

          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="inline-flex items-center gap-2 self-start rounded-full border border-slate-300/80 bg-white/85 px-3.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-emerald-500/50 hover:text-ink sm:self-auto"
          >
            {isPaused ? 'Paused · Resume rotation' : 'Auto-cycling · Pause'}
          </button>
        </div>

        <Reveal
          className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-12"
        >
          {/* Left selector list — open hairline-divided editorial rows */}
          <div
            role="tablist"
            aria-label="Trading setup modes"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="flex flex-col divide-y divide-slate-300/75 border-y border-slate-300/75"
          >
            {pickSetup.personas.map((persona, index) => {
              const active = activeIndex === index;
              return (
                <div
                  key={persona.title}
                  className={cn(
                    'relative transition-colors duration-200 ease-smooth',
                    active
                      ? 'bg-white/90'
                      : 'hover:bg-white/55',
                  )}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectPersona(index)}
                    className="w-full px-4 py-5 text-left sm:px-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex min-w-0 items-center gap-3">
                        <PersonaGlyph index={index} active={active} />
                        <h3 className="h4 text-ink">{persona.title}</h3>
                      </span>
                      <span
                        className={cn(
                          'font-mono text-xs font-semibold num',
                          active ? 'text-emerald-700' : 'text-slate-400',
                        )}
                      >
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-2 body-sm text-slate-600">{persona.body}</p>
                  </button>

                  {persona.to && active ? (
                    <div className="px-4 pb-4 sm:px-5">
                      <SmartLink to={persona.to} className="link-underline text-sm">
                        {persona.cta} →
                      </SmartLink>
                    </div>
                  ) : null}

                  {active ? (
                    <div
                      aria-hidden="true"
                      className="h-0.5 w-full bg-emerald-500/15"
                    >
                      <div
                        key={`progress-${activeIndex}-${isPaused ? 'paused' : 'play'}`}
                        style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
                        className="stage-progress-fill h-full bg-emerald-600"
                      />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Right animated UI Stage Frame */}
          <TiltCard maxTilt={3.2} float tone="dark" className="h-full w-full min-w-0">
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="surface-dark relative h-full min-w-0 overflow-hidden rounded-2xl p-5 text-white sm:p-7"
            >
              <div
                aria-hidden="true"
                className="ambient-glow drift-aura -right-10 -top-10 h-48 w-48 bg-emerald-400/25"
              />
              <div
                aria-hidden="true"
                className="flow-beam pointer-events-none absolute -top-24 left-0 h-48 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />
              <div className="relative flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3.5">
                    <span className="font-display text-[11.5px] font-semibold uppercase tracking-[0.1em] text-emerald-400">
                      Live Setup Preview
                    </span>
                    <span className="font-mono text-xs text-slate-400 num">
                      {String(activeIndex + 1).padStart(2, '0')} / 04
                    </span>
                  </div>

                  <StageFrame
                    activeIndex={activeIndex}
                    onUserInteract={() => setIsPaused(true)}
                  />
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <div className="flex items-center gap-1.5">
                    {pickSetup.personas.map((persona, idx) => (
                      <button
                        key={persona.title}
                        type="button"
                        aria-label={`Show ${persona.title}`}
                        onClick={() => selectPersona(idx)}
                        className={cn(
                          'h-1.5 rounded-full transition-all duration-200 ease-smooth',
                          activeIndex === idx ? 'w-6 bg-emerald-400' : 'w-2 bg-white/25 hover:bg-white/45',
                        )}
                      />
                    ))}
                  </div>

                  {pickSetup.personas[activeIndex].to ? (
                    <SmartLink
                      to={pickSetup.personas[activeIndex].to!}
                      className="text-xs font-medium text-emerald-300 underline decoration-emerald-300/40 underline-offset-4 hover:text-emerald-200"
                    >
                      {pickSetup.personas[activeIndex].cta} →
                    </SmartLink>
                  ) : null}
                </div>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
