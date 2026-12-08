import { useEffect, useState } from 'react';
import { brokerCheck } from '@/config/siteConfig';
import { brokers } from '@/config/brokers';
import { brokerService } from '@/services/api/brokerService';
import { useDebouncedValue } from '@/hooks/useDebouncedValue';
import { Button } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { SmartLink } from '@/components/ui/SmartLink';
import { cn } from '@/lib/cn';
import { ScrollableRail } from '@/components/ui/ScrollableRail';
import { ApiError, type Broker } from '@/types';

type LookupState =
  | { status: 'idle' }
  | { status: 'searching' }
  | { status: 'found'; broker: Broker; query: string }
  | { status: 'not-found'; query: string };

/** Section 3: search a broker, or ask us to check one we do not list. */
export function BrokerCheck() {
  const [query, setQuery] = useState('');
  const debounced = useDebouncedValue(query, 220);
  const [state, setState] = useState<LookupState>({ status: 'idle' });
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState<string | undefined>();
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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
    <section id="brokers" className="scroll-mt-[88px] border-b border-line bg-white py-14 sm:py-16">
      <div className="shell">
        <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-14">
          <div className="min-w-0">
            <h2 className="h2">{brokerCheck.label}</h2>
          </div>

          <div className="card min-w-0 max-w-full overflow-hidden p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="broker-search" className="text-[14px] font-semibold text-ink">
                Broker lookup
              </label>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-mint/70 px-2.5 py-0.5 text-xs font-medium text-green-700">
                <span className="h-1.5 w-1.5 rounded-full bg-green-700" />
                Instant check
              </span>
            </div>
            <div className="relative">
              <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-subtle">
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
                className="w-full rounded-lg border border-line bg-paper/60 py-3 pl-10 pr-3.5 text-base text-slate-900 placeholder:text-slate-600 transition-colors duration-200 ease-out focus:border-green-700/60 focus:bg-white focus:outline-none focus:ring-4 focus:ring-green/10"
              />
            </div>

            <ScrollableRail
              className="mt-4 pb-1 sm:overflow-visible"
              ariaLabel="Popular brokers"
              hint="Quick pick broker"
            >
              <div className="flex flex-nowrap gap-2 sm:flex-wrap">
                {brokers.map((broker) => (
                  <button
                    key={broker.id}
                    type="button"
                    onClick={() => setQuery(broker.name)}
                    aria-pressed={query.trim().toLowerCase() === broker.name.toLowerCase()}
                    className={cn(
                      'shrink-0 whitespace-nowrap rounded-full border border-line bg-white px-3.5 py-1.5 text-sm font-medium text-slate-700 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:bg-mint hover:text-green-700 hover:shadow-sm active:translate-y-0 active:scale-[0.98]',
                      query.trim().toLowerCase() === broker.name.toLowerCase() &&
                        'border-emerald-500/60 bg-mint text-green-700 shadow-sm',
                    )}
                  >
                    {broker.name}
                  </button>
                ))}
              </div>
            </ScrollableRail>

            <div className="mt-4" aria-live="polite">
              {state.status === 'searching' ? (
                <p className="small fade-in">Checking…</p>
              ) : null}

              {state.status === 'found' ? (
                <div key={state.broker.id} className="rounded-lg border border-mint-300 bg-mint/75 p-4 fade-in">
                  <p className="flex items-start gap-2.5 text-base leading-relaxed text-slate-900">
                    <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-green-700">
                      <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                        <path d="M1.5 6.5 4.5 9.5 10.5 3" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                    <SmartLink
                      to={state.broker.guidePath}
                      className="font-medium underline decoration-green-700/30 decoration-1 underline-offset-4 transition-colors duration-200 ease-smooth hover:text-green-700 hover:decoration-green-700"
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
                <div key={state.query} className="rounded-lg border border-line bg-paper/70 p-4 fade-in">
                  <p className="text-base leading-relaxed text-slate-900">
                    {brokerCheck.notFoundTemplate(state.query)}
                  </p>
                  {submitted ? (
                    <p className="mt-3 text-base font-medium text-green-700 fade-in">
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
        </div>

        {/* Pause-on-hover flowable marquee strip of supported brokers */}
        <div className="mt-10 border-t border-line/80 pt-7">
          <div className="mb-3 flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
            <span className="uppercase tracking-[0.08em]">Supported broker routing</span>
            <span className="hidden sm:inline">Hover to pause · Click any broker to check</span>
          </div>
          <div className="marquee-mask max-w-full">
            <div className="marquee-track flex items-center gap-3 py-1">
              {[0, 1].map((dupIndex) => (
                <div
                  key={dupIndex}
                  aria-hidden={dupIndex === 1}
                  className="flex shrink-0 items-center gap-3 pr-3"
                >
                  {brokers.map((broker) => (
                    <button
                      key={`${dupIndex}-${broker.id}`}
                      type="button"
                      tabIndex={dupIndex === 1 ? -1 : 0}
                      onClick={() => setQuery(broker.name)}
                      className="inline-flex shrink-0 items-center gap-2 rounded-full border border-line bg-[#F8FAFC] px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:bg-mint hover:text-green-700 hover:shadow-sm"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      <span>{broker.name}</span>
                      {broker.protocols ? (
                        <span className="rounded bg-white px-1.5 py-0.5 font-mono text-[10px] text-green-700">
                          IPv4/IPv6
                        </span>
                      ) : null}
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
