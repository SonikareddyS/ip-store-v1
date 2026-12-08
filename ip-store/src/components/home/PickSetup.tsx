import { useEffect, useState } from 'react';
import { pickSetup } from '@/config/siteConfig';
import { SmartLink } from '@/components/ui/SmartLink';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';
import { calculateQuote, formatInr } from '@/lib/pricing';

const CYCLE_MS = 4600;

/** Illustrative desk order, priced by the same engine as checkout (₹350/month + GST per IPv4). */
const deskQuote = calculateQuote({ protocol: 'ipv4', months: 1, quantity: 10, extraBrokers: 0 });

/** Mini SVG glyph shown inside each persona card. */
function PersonaGlyph({ index, active }: { index: number; active: boolean }) {
  const stroke = active ? '#047857' : '#64748B';
  const fill = active ? '#EBFBF5' : '#F8FAFC';
  return (
    <span
      aria-hidden="true"
      className={cn(
        'grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-all duration-300 ease-smooth',
        active ? 'border-emerald-300 bg-[#EBFBF5]' : 'border-line bg-white',
      )}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
        {index === 0 ? (
          <>
            <rect x="2.5" y="4" width="19" height="16" rx="3" fill={fill} stroke={stroke} strokeWidth="1.4" />
            <path d="m8.5 10-2.5 2 2.5 2M15.5 10l2.5 2-2.5 2M13 9l-2 6" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          </>
        ) : index === 1 ? (
          <>
            <rect x="2.5" y="4" width="19" height="16" rx="3" fill={fill} stroke={stroke} strokeWidth="1.4" />
            <path d="M6 9.5h12M6 14.5h12" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
            <circle cx="9" cy="9.5" r="1.8" fill="#fff" stroke={stroke} strokeWidth="1.4" />
            <circle cx="15" cy="14.5" r="1.8" fill="#fff" stroke={stroke} strokeWidth="1.4" />
          </>
        ) : index === 2 ? (
          <>
            <circle cx="12" cy="7" r="3" fill={fill} stroke={stroke} strokeWidth="1.4" />
            <circle cx="5.5" cy="16" r="2.5" fill={fill} stroke={stroke} strokeWidth="1.4" />
            <circle cx="18.5" cy="16" r="2.5" fill={fill} stroke={stroke} strokeWidth="1.4" />
            <path d="M10 9.5 7 14M14 9.5l3 4.5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" />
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
                  strokeWidth="1.2"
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
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
            <span className="font-mono text-xs text-white/80">trade_bot.py</span>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="rounded-md border border-white/15 bg-white/10 px-2.5 py-1 font-mono text-[11px] font-medium text-white transition-colors hover:bg-white/20"
          >
            {copied ? 'Copied ✓' : 'Copy snippet'}
          </button>
        </div>

        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#080f24] p-4 font-mono text-xs leading-relaxed text-white/90 sm:text-[13px]">
          <div className="text-white/45"># Send every order through your static IP</div>
          <div className="mt-1 text-emerald-300">
            PROXY_URL = &quot;http://USER:PASS@103.87.14.22:443&quot;
          </div>
          <div className="text-sky-200">
            session.proxies = &#123;&quot;http&quot;: PROXY_URL, &quot;https&quot;: PROXY_URL&#125;
          </div>
          <div className="mt-2 text-white/75">
            res = session.post(&quot;https://api.broker.in/orders&quot;, json=order)
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-400/25 bg-emerald-400/10 px-3.5 py-2.5 text-xs text-emerald-200">
          <span className="font-mono num">Source IP seen by broker: 103.87.14.22</span>
          <span className="font-semibold">Python · Node · Any HTTP client</span>
        </div>
      </div>
    );
  }

  if (activeIndex === 1) {
    return (
      <div key="stage-tool" className="fade-in space-y-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-white/75">
            Algo Tool Connection
          </span>
          <button
            type="button"
            onClick={() => {
              onUserInteract();
              setProxyEnabled((v) => !v);
            }}
            className={cn(
              'inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-medium transition-all duration-200',
              proxyEnabled
                ? 'border-emerald-400/40 bg-emerald-400/15 text-emerald-200'
                : 'border-amber-300/40 bg-amber-400/15 text-amber-200',
            )}
          >
            <span
              className={cn(
                'h-2 w-2 rounded-full',
                proxyEnabled ? 'bg-emerald-300' : 'bg-amber-300',
              )}
            />
            {proxyEnabled ? 'Static IP Proxy ON' : 'Proxy Bypassed (Click to enable)'}
          </button>
        </div>

        <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4 space-y-3">
          <div className="grid grid-cols-2 gap-3 font-mono text-xs num">
            <div className="rounded-lg border border-white/10 bg-[#080f24] px-3 py-2">
              <span className="block text-[10px] uppercase text-white/50">Proxy Host</span>
              <span className="mt-0.5 block text-white">103.87.14.22</span>
            </div>
            <div className="rounded-lg border border-white/10 bg-[#080f24] px-3 py-2">
              <span className="block text-[10px] uppercase text-white/50">Port</span>
              <span className="mt-0.5 block text-white">443</span>
            </div>
          </div>

          <div className="rounded-lg border border-white/10 bg-[#080f24] px-3 py-2 font-mono text-xs text-white/80">
            <span className="block text-[10px] uppercase text-white/50">Credentials</span>
            <span className="mt-0.5 block">trader_id · ••••••••••••</span>
          </div>
        </div>

        <div
          className={cn(
            'flex items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-xs transition-colors',
            proxyEnabled
              ? 'border-emerald-400/25 bg-emerald-400/10 text-emerald-200'
              : 'border-rose-400/30 bg-rose-500/15 text-rose-200',
          )}
        >
          <span>
            {proxyEnabled
              ? 'Broker sees your registered static IP'
              : 'Dynamic Wi-Fi IP exposed — broker may reject order'}
          </span>
          <span className="font-mono font-semibold">{proxyEnabled ? '200 OK' : '403 Risk'}</span>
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
          <span className="text-xs font-semibold uppercase tracking-[0.08em] text-white/75">
            Family Account Roster
          </span>
          <span className="rounded-full border border-emerald-400/30 bg-emerald-400/15 px-2.5 py-0.5 text-xs font-medium text-emerald-200">
            You and your family · SEBI para 5.I(c)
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
                'flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-left text-xs transition-all duration-200',
                selectedFamily === idx
                  ? 'border-emerald-400/50 bg-emerald-400/10 text-white'
                  : 'border-white/10 bg-white/[0.04] text-white/80 hover:bg-white/[0.08]',
              )}
            >
              <div>
                <p className="font-semibold text-white">{row.who}</p>
                <p className="mt-0.5 text-[11px] text-white/60">{row.broker}</p>
              </div>
              <div className="text-right font-mono num">
                <p className="text-emerald-200">{row.ip}</p>
                <p className="mt-0.5 text-[10px] text-white/60">{row.note}</p>
              </div>
            </button>
          ))}
        </div>

        <p className="rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-white/75">
          Self, spouse, dependent children, and dependent parents covered on one dashboard.
        </p>
      </div>
    );
  }

  return (
    <div key="stage-desk" className="fade-in space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold uppercase tracking-[0.08em] text-white/75">
          Trading Desk &amp; GST Billing
        </span>
        <span className="rounded-full border border-emerald-400/30 bg-emerald-400/15 px-2.5 py-0.5 text-xs font-medium text-emerald-200">
          Bulk allocation
        </span>
      </div>

      <div className="rounded-xl border border-white/10 bg-[#080f24] p-4 space-y-3 text-xs num">
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
          <span className="text-white/75">
            {deskQuote.quantity}× IPv4 static IP ({deskQuote.months} month)
          </span>
          <span className="font-mono font-medium text-white">{formatInr(deskQuote.subtotalInr)}</span>
        </div>
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-2.5">
          <span className="text-white/75">GST 18% · input credit</span>
          <span className="font-mono font-medium text-emerald-300">+ {formatInr(deskQuote.gstInr)}</span>
        </div>
        <div className="flex items-center justify-between gap-3 pt-0.5 font-semibold text-white">
          <span>Total</span>
          <span className="font-mono text-sm">{formatInr(deskQuote.totalInr)}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2.5 text-xs text-white/80">
        <span>More than 5 IPs · Renewals in bulk</span>
        <span className="font-mono text-emerald-300">GST invoice</span>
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
      className="scroll-mt-[88px] border-b border-line bg-white py-16 sm:py-20"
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
            className="inline-flex items-center gap-2 self-start rounded-full border border-line bg-[#F8FAFC] px-3 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:text-ink sm:self-auto"
          >
            <span
              className={cn(
                'h-2 w-2 rounded-full',
                isPaused ? 'bg-slate-400' : 'bg-green-700',
              )}
            />
            {isPaused ? 'Paused · Click to resume' : 'Auto-cycling · Hover to pause'}
          </button>
        </div>

        <Reveal
          className="mt-10 grid items-stretch gap-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-8"
        >
          {/* Left selector list */}
          <div
            role="tablist"
            aria-label="Trading setup modes"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="grid gap-3"
          >
            {pickSetup.personas.map((persona, index) => {
              const active = activeIndex === index;
              return (
                <div
                  key={persona.title}
                  className={cn(
                    'relative overflow-hidden rounded-2xl border transition-all duration-300 ease-smooth',
                    active
                      ? 'border-emerald-400/60 bg-gradient-to-br from-[#EBFBF5] to-white shadow-sm'
                      : 'border-line bg-[#F8FAFC] hover:-translate-y-0.5 hover:border-slate-300 hover:bg-white',
                  )}
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => selectPersona(index)}
                    className="w-full p-5 text-left"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex min-w-0 items-center gap-3">
                        <PersonaGlyph index={index} active={active} />
                        <h3 className="h4 text-ink">{persona.title}</h3>
                      </span>
                      <span
                        className={cn(
                          'font-mono text-xs font-semibold num',
                          active ? 'text-green-700' : 'text-slate-400',
                        )}
                      >
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-1.5 body-sm text-slate-600">{persona.body}</p>
                  </button>

                  {persona.to && active ? (
                    <div className="px-5 pb-4">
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
                        className="stage-progress-fill h-full bg-green-700"
                      />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Right animated UI Stage Frame */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="surface-dark min-w-0 overflow-hidden rounded-2xl p-6 text-white shadow-lift sm:p-7"
          >
            <div
              aria-hidden="true"
              className="drift-aura pointer-events-none absolute -right-12 -top-12 h-48 w-48 rounded-full bg-emerald-400/15 blur-2xl"
            />
            <div className="relative flex h-full flex-col justify-between gap-6">
              <div>
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-300">
                    Live Setup Preview
                  </span>
                  <span className="font-mono text-xs text-white/60 num">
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
                        'h-1.5 rounded-full transition-all duration-200',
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
        </Reveal>
      </div>
    </section>
  );
}
