import { useEffect, useState } from 'react';
import { brokerCheck } from '@/config/siteConfig';
import { brokers } from '@/config/brokers';
import { brokerService } from '@/services/api/brokerService';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { BrokerLogo } from '@/components/ui/BrokerLogo';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { Reveal } from '@/components/ui/Reveal';
import { SmartLink } from '@/components/ui/SmartLink';
import { TiltCard } from '@/components/ui/Card3D';
import { cn } from '@/lib/cn';
import { ScrollableRail } from '@/components/ui/ScrollableRail';
import { ApiError, type Broker } from '@/types';

type LookupState =
  | { status: 'idle' }
  | { status: 'searching' }
  | { status: 'found'; broker: Broker; query: string }
  | { status: 'not-found'; query: string };

/** Section 3: search a broker, hover-select from the flowable broker logo rail, or request one. */
export function BrokerCheck() {
  const [query, setQuery] = useState('');
  const [flowBrokerId, setFlowBrokerId] = useState<string>(brokers[0].id);
  const [hoveredBrokerId, setHoveredBrokerId] = useState<string | null>(null);
  const debounced = useDebouncedValue(query, 220);
  const [state, setState] = useState<LookupState>({ status: 'idle' });
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const activeFlowBroker = brokers.find((b) => b.id === flowBrokerId) ?? brokers[0];

  useEffect(() => {
    let cancelled = false;
    const trimmed = debounced.trim();

    if (trimmed.length < 2) {
      setState({ status: 'idle' });
      return;
    }

    setState({ status: 'searching' });
    brokerService
      .lookup(trimmed)
      .then((result) => {
        if (cancelled) return;
        setSubmitted(false);
        setEmailError(undefined);
        if (result.found) {
          setFlowBrokerId(result.broker.id);
        }
        setState(
          result.found
            ? { status: 'found', broker: result.broker, query: result.query }
            : { status: 'not-found', query: result.query },
        );
      })
      .catch(() => {
        if (!cancelled) setState({ status: 'not-found', query: trimmed });
      });

    return () => {
      cancelled = true;
    };
  }, [debounced]);

  const handleBrokerSelect = (broker: Broker) => {
    setFlowBrokerId(broker.id);
    setQuery(broker.name);
  };

  const handleNotify = async (event: React.FormEvent) => {
    event.preventDefault();
    if (state.status !== 'not-found') return;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError('Enter a valid email address.');
      return;
    }

    setEmailError(undefined);
    setSubmitting(true);
    try {
      await brokerService.requestBrokerSupport({ brokerName: state.query, email });
      setSubmitted(true);
      setEmail('');
    } catch (error) {
      setEmailError(
        error instanceof ApiError ? error.message : 'We could not save that. Try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="brokers" className="bg-fintech-indigo scroll-mt-[84px] border-b border-slate-200/80 py-16 sm:py-20">
      <div className="shell">
        <Reveal className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
          <div className="min-w-0">
            <p className="eyebrow text-slate-500">Broker compatibility</p>
            <h2 className="h2 mt-3">{brokerCheck.label}</h2>
          </div>

          <TiltCard maxTilt={2.2} className="min-w-0">
            <div className="fx-card min-w-0 max-w-full overflow-hidden p-5 sm:p-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <label htmlFor="broker-search" className="font-display text-sm font-semibold text-ink">
                  Broker lookup
                </label>
                <span className="text-xs font-medium text-slate-500">
                  Instant compatibility check
                </span>
              </div>
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <circle cx="7" cy="7" r="4.6" stroke="currentColor" strokeWidth="1.5" />
                  <path d="m10.6 10.6 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
              <input
                id="broker-search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={brokerCheck.placeholder}
                autoComplete="off"
                className="w-full rounded-lg border border-slate-300 bg-slate-50/50 py-3 pl-10 pr-3.5 text-[15px] text-ink placeholder:text-slate-400 transition-colors duration-200 ease-smooth focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
              />
            </div>

            <ScrollableRail
              className="mt-4 pb-1 sm:overflow-visible"
              ariaLabel="Popular brokers"
              hint="Hover or pick broker"
            >
              <div className="flex flex-nowrap gap-2 sm:flex-wrap">
                {brokers.map((broker) => {
                  const isActive = query.trim().toLowerCase() === broker.name.toLowerCase();
                  return (
                    <button
                      key={broker.id}
                      type="button"
                      onMouseEnter={() => setFlowBrokerId(broker.id)}
                      onClick={() => handleBrokerSelect(broker)}
                      aria-pressed={isActive}
                      className={cn(
                        'inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg border px-2.5 py-1.5 text-sm font-medium transition-all duration-200 ease-smooth active:scale-[0.97]',
                        isActive
                          ? 'border-ink bg-ink text-white shadow-xs'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-500/50 hover:bg-emerald-50/60 hover:text-ink',
                      )}
                    >
                      <BrokerLogo id={broker.id} size="sm" className="!h-5 !w-5 !rounded-md border-0 shadow-none" />
                      <span>{broker.name}</span>
                    </button>
                  );
                })}
              </div>
            </ScrollableRail>

            <div className="mt-4" aria-live="polite">
              {state.status === 'searching' ? (
                <p className="small fade-in">Checking…</p>
              ) : null}

              {state.status === 'found' ? (
                <div key={state.broker.id} className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 fade-in">
                  <p className="flex items-start gap-2.5 text-[15px] leading-relaxed text-ink">
                    <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded bg-emerald-600">
                      <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M1.5 6.5 4.5 9.5 10.5 3" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <SmartLink
                      to={state.broker.guidePath}
                      className="font-medium underline decoration-emerald-600/30 decoration-1 underline-offset-4 transition-colors duration-150 ease-smooth hover:text-emerald-800 hover:decoration-emerald-700"
                    >
                      {state.broker.protocols
                        ? brokerCheck.foundTemplate(
                            state.broker.name,
                            state.broker.protocols.map((p) => (p === 'ipv4' ? 'IPv4' : 'IPv6')),
                          )
                        : brokerCheck.foundWithoutProtocolsTemplate(state.broker.name)}
                    </SmartLink>
                  </p>
                </div>
              ) : null}

              {state.status === 'not-found' ? (
                <div key={state.query} className="rounded-lg border border-slate-200 bg-slate-50/80 p-4 fade-in">
                  <p className="text-[15px] leading-relaxed text-ink">
                    {brokerCheck.notFoundTemplate(state.query)}
                  </p>
                  {submitted ? (
                    <p className="mt-3 text-[15px] font-medium text-emerald-700 fade-in">
                      Request received. We’ll check {state.query} and email you.
                    </p>
                  ) : (
                    <form onSubmit={handleNotify} className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-start">
                      <Field
                        label="Email"
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder={brokerCheck.emailPlaceholder}
                        error={emailError}
                        aria-label="Email"
                        containerClassName="sm:max-w-[280px]"
                      />
                      <Button type="submit" size="md" disabled={submitting} className="sm:mt-[27px]">
                        {submitting ? 'Sending…' : brokerCheck.notifyCta}
                      </Button>
                    </form>
                  )}
                </div>
              ) : null}
            </div>
            </div>
          </TiltCard>
        </Reveal>

        {/* Left-to-right flowable broker selector & animated connection strip */}
        <Reveal delay={90} className="mt-10 border-t border-slate-200/80 pt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-slate-600">
              Hover or select any broker logo to preview your static route
            </span>
            <span className="font-mono text-xs font-medium text-emerald-700">
              {activeFlowBroker.name} · {activeFlowBroker.protocols?.includes('ipv6') ? 'IPv4 & IPv6' : 'Dedicated IPv4'}
            </span>
          </div>

          {/* Seamless leftward-flowing broker logo marquee (hover -> dark obsidian, else -> dull) */}
          <div
            className="flow-marquee py-3"
            aria-label="Broker brand logos"
            onMouseLeave={() => setHoveredBrokerId(null)}
          >
            <div className="flow-marquee-track">
              {[0, 1].map((copyIdx) => (
                <div
                  key={copyIdx}
                  aria-hidden={copyIdx === 1 || undefined}
                  className={cn(
                    'flow-marquee-group',
                    copyIdx === 1 && 'flow-marquee-duplicate',
                  )}
                >
                  {brokers.map((broker) => {
                    const isHovered = hoveredBrokerId === broker.id;
                    const isSelected = activeFlowBroker.id === broker.id;
                    const hasHover = hoveredBrokerId !== null;
                    return (
                      <button
                        key={`${copyIdx}-${broker.id}`}
                        type="button"
                        tabIndex={copyIdx === 1 ? -1 : undefined}
                        onMouseEnter={() => {
                          setHoveredBrokerId(broker.id);
                          setFlowBrokerId(broker.id);
                        }}
                        onFocus={() => {
                          setHoveredBrokerId(broker.id);
                          setFlowBrokerId(broker.id);
                        }}
                        onBlur={() => setHoveredBrokerId(null)}
                        onClick={() => handleBrokerSelect(broker)}
                        aria-pressed={copyIdx === 0 ? isSelected : undefined}
                        className={cn(
                          'group flex w-[184px] shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap rounded-xl border px-4 py-3 text-left transition-all duration-300 ease-smooth',
                          isHovered
                            ? 'z-10 -translate-y-1.5 scale-[1.04] border-emerald-400/55 bg-gradient-to-br from-[#070D16] via-[#0B1926] to-[#0C2B27] text-white shadow-[0_18px_36px_-14px_rgba(7,13,22,0.68)]'
                            : hasHover
                              ? 'scale-[0.97] border-slate-200/70 bg-white/60 text-slate-500 opacity-40 grayscale-[35%] shadow-none'
                              : isSelected
                                ? 'border-slate-300 bg-white/85 text-slate-700 opacity-90 shadow-xs'
                                : 'border-slate-200/75 bg-white/75 text-slate-600 opacity-80 shadow-none',
                        )}
                      >
                        <BrokerLogo
                          id={broker.id}
                          size="sm"
                          className={cn(
                            'transition-transform duration-300',
                            isHovered && 'scale-110 shadow-md',
                          )}
                        />
                        <div className="min-w-0">
                          <span
                            className={cn(
                              'block truncate font-display text-[13.5px] font-semibold transition-colors duration-300',
                              isHovered ? 'text-white' : 'text-ink',
                            )}
                          >
                            {broker.name}
                          </span>
                          <span
                            className={cn(
                              'mt-0.5 flex items-center gap-1.5 font-mono text-[10.5px] transition-colors duration-300',
                              isHovered ? 'text-emerald-300' : 'text-slate-500',
                            )}
                          >
                            {isSelected ? (
                              <span
                                aria-hidden="true"
                                className={cn(
                                  'h-1.5 w-1.5 rounded-full',
                                  isHovered ? 'bg-emerald-400' : 'bg-emerald-600',
                                )}
                              />
                            ) : null}
                            <span>{broker.protocols?.includes('ipv6') ? 'IPv4 · IPv6' : 'IPv4'}</span>
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          {/* Clean horizontal Left -> Right traffic flow pipeline */}
          <TiltCard maxTilt={2.5} className="mt-4">
            <div className="fx-card p-5 sm:p-6">
              <div className="grid items-center gap-4 lg:grid-cols-[1fr_auto_1.15fr_auto_1fr]">
                {/* Stage 1: Left Origin */}
                <div className="flex items-center gap-3.5 rounded-xl border border-slate-200/90 bg-white px-4 py-3.5">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-slate-700" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                      <rect x="3" y="4" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" />
                      <path d="M8 20h8M12 17v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                    </svg>
                  </span>
                  <div className="min-w-0">
                    <span className="block font-display text-sm font-semibold text-ink">Your Algo / Code</span>
                    <span className="block font-mono text-[11px] text-slate-500">Laptop · Home PC · Server</span>
                  </div>
                </div>

                {/* Flow 1 */}
                <div className="flex items-center justify-center" aria-hidden="true">
                  <svg width="56" height="18" viewBox="0 0 56 18" fill="none" className="hidden text-emerald-600 lg:block">
                    <path d="M2 9h48" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M2 9h48" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="packet-flow" />
                    <circle cx="4" cy="9" r="2.8" fill="#10B981" className="packet-pulse-x" />
                    <path d="m46 5 5 4-5 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <svg width="18" height="24" viewBox="0 0 18 24" fill="none" className="text-emerald-600 lg:hidden">
                    <path d="M9 2v18" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M9 2v18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="packet-flow" />
                    <circle cx="9" cy="3" r="2.6" fill="#10B981" className="packet-pulse-y" />
                    <path d="m5 16 4 5 4-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                {/* Stage 2: Dedicated Static Exit */}
                <div className="surface-dark flex items-center justify-between gap-3 rounded-xl px-4 py-3.5 text-white">
                  <div className="min-w-0">
                    <span className="block font-mono text-[10.5px] font-semibold uppercase tracking-wider text-emerald-400">
                      IP Store Static IP
                    </span>
                    <span className="mt-0.5 block font-mono text-base font-semibold tracking-tight text-white num">
                      103.x.x.x
                    </span>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-slate-300">HTTPS · SOCKS5</span>
                </div>

                {/* Flow 2 */}
                <div className="flex items-center justify-center" aria-hidden="true">
                  <svg width="56" height="18" viewBox="0 0 56 18" fill="none" className="hidden text-emerald-600 lg:block">
                    <path d="M2 9h48" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M2 9h48" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="packet-flow" />
                    <circle cx="4" cy="9" r="2.8" fill="#059669" className="packet-pulse-x packet-pulse-delay" />
                    <path d="m46 5 5 4-5 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <svg width="18" height="24" viewBox="0 0 18 24" fill="none" className="text-emerald-600 lg:hidden">
                    <path d="M9 2v18" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />
                    <path d="M9 2v18" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="packet-flow" />
                    <circle cx="9" cy="3" r="2.6" fill="#059669" className="packet-pulse-y packet-pulse-delay" />
                    <path d="m5 16 4 5 4-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                {/* Stage 3: Selected Broker Endpoint */}
                <SmartLink
                  key={activeFlowBroker.id}
                  to={activeFlowBroker.guidePath}
                  className="flex items-center justify-between gap-3 rounded-xl border border-emerald-500/45 bg-white px-4 py-3.5 shadow-xs transition-all duration-200 hover:border-emerald-600 hover:shadow-sm fade-in"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <BrokerLogo id={activeFlowBroker.id} size="md" />
                    <div className="min-w-0">
                      <span className="block truncate font-display text-sm font-semibold text-ink">
                        {activeFlowBroker.name} API
                      </span>
                      <span className="block font-mono text-[11px] font-medium text-emerald-700">
                        Registered static IP ✓
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 font-mono text-xs font-semibold text-emerald-700">
                    Guide →
                  </span>
                </SmartLink>
              </div>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}
