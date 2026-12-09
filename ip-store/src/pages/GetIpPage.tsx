import { useEffect, useMemo, useState } from 'react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { checkoutCopy, pricingCopy, routes , seo} from '@/config/siteConfig';
import { brokers } from '@/config/brokers';
import { pricingConfig, plans, terms } from '@/config/pricing';
import { formatInr } from '@/lib/pricing';
import { useAuth } from '@/context/AuthContext';
import { pricingService } from '@/services/api/pricingService';
import { orderService } from '@/services/api/orderService';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Field, SelectField } from '@/components/ui/Field';
import { CopyButton } from '@/components/ui/CopyButton';
import { Reveal } from '@/components/ui/Reveal';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/cn';
import { ApiError, type IpProtocol, type Order, type PaymentMethod, type Quote, type TermMonths } from '@/types';

type Step = 1 | 2 | 3 | 4;

const STEP_TITLES = checkoutCopy.steps;

function Stepper({ step }: { step: Step }) {
  return (
    <ol className="flex flex-wrap items-center gap-x-3 gap-y-2">
      {STEP_TITLES.map((title, index) => {
        const number = (index + 1) as Step;
        const state = number === step ? 'current' : number < step ? 'done' : 'todo';
        return (
          <li key={title} className="flex items-center gap-3">
            <span
              className={cn(
                'flex items-center gap-2 text-sm font-medium transition-colors duration-200 ease-smooth',
                state === 'current' && 'text-slate-900',
                state === 'done' && 'text-green-700',
                state === 'todo' && 'text-slate-600',
              )}
            >
              <span
                className={cn(
                  'grid h-7 w-7 place-items-center rounded-full border text-sm transition-colors duration-200 ease-smooth',
                  state === 'current' && 'border-ink bg-ink text-white',
                  state === 'done' && 'border-mint-300 bg-mint text-green-700',
                  state === 'todo' && 'border-line bg-white text-slate-600',
                )}
              >
                {state === 'done' ? '✓' : number}
              </span>
              {title}
            </span>
            {index < STEP_TITLES.length - 1 ? <span aria-hidden="true" className="h-px w-6 bg-line" /> : null}
          </li>
        );
      })}
    </ol>
  );
}

export function GetIpPage() {
  useDocumentMeta({ title: seo.getIp.title, description: seo.home.description });

  const [params] = useSearchParams();
  const { protocol: protocolParam } = useParams();
  const navigate = useNavigate();
  const { notify } = useToast();
  const { status, user, signInWithGoogle, signInWithEmail } = useAuth();

  const [step, setStep] = useState<Step>(1);
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authErrors, setAuthErrors] = useState<{ name?: string; email?: string }>({});
  const [authBusy, setAuthBusy] = useState(false);

  const [protocol, setProtocol] = useState<IpProtocol>(() =>
    protocolParam === 'ipv6' || protocolParam === 'ipv4'
      ? protocolParam
      : ((params.get('protocol') as IpProtocol) ?? 'ipv4'),
  );

  /** Keeps /get-ip/:protocol in step with the selection, so the URL is shareable. */
  const chooseProtocol = (next: IpProtocol) => {
    setProtocol(next);
    const query = new URLSearchParams(params);
    query.delete('protocol');
    const search = query.toString();
    navigate(`/get-ip/${next}${search ? `?${search}` : ''}`, { replace: true });
  };
  const [months, setMonths] = useState<TermMonths>(() => {
    const parsed = Number(params.get('months'));
    return ([1, 3, 6, 12] as number[]).includes(parsed) ? (parsed as TermMonths) : 1;
  });
  const [quantity, setQuantity] = useState(() => Math.max(1, Number(params.get('quantity') ?? 1)));
  const [primaryBrokerId, setPrimaryBrokerId] = useState(brokers[0].id);
  const [extraBrokerIds, setExtraBrokerIds] = useState<string[]>(() => {
    const requested = Math.max(1, Math.min(brokers.length, Math.trunc(Number(params.get('brokers') ?? 1)) || 1));
    return requested > 1 ? brokers.slice(1, requested).map((b) => b.id) : [];
  });
  const [business, setBusiness] = useState(params.get('business') === '1');
  const [businessName, setBusinessName] = useState('');
  const [gstin, setGstin] = useState('');
  const [configError, setConfigError] = useState<string | undefined>();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [serverQuote, setServerQuote] = useState<Quote | null>(null);
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState<string | undefined>();
  const [order, setOrder] = useState<Order | null>(null);

  const maxQuantity = business ? 20 : pricingConfig.personalIpLimit;

  useEffect(() => {
    if (status === 'authenticated' && step === 1) setStep(2);
  }, [status, step]);

  const quote = useMemo(
    () =>
      pricingService.estimate({
        protocol,
        months,
        quantity,
        extraBrokers: extraBrokerIds.length,
      }),
    [protocol, months, quantity, extraBrokerIds],
  );

  useEffect(() => {
    if (step !== 3) return;
    let cancelled = false;
    pricingService
      .getQuote({ protocol, months, quantity, extraBrokers: extraBrokerIds.length })
      .then((next) => {
        if (!cancelled) setServerQuote(next);
      })
      .catch(() => {
        if (!cancelled) setServerQuote(null);
      });
    return () => {
      cancelled = true;
    };
  }, [step, protocol, months, quantity, extraBrokerIds]);

  const displayedQuote = serverQuote ?? quote;

  const handleEmailAuth = async (event: React.FormEvent) => {
    event.preventDefault();
    const errors: { name?: string; email?: string } = {};
    if (authName.trim().length < 2) errors.name = checkoutCopy.auth.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authEmail)) errors.email = checkoutCopy.auth.errors.email;
    setAuthErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setAuthBusy(true);
    try {
      await signInWithEmail({ name: authName.trim(), email: authEmail.trim() });
      setStep(2);
    } catch (error) {
      setAuthErrors({ email: error instanceof ApiError ? error.message : 'Could not sign in.' });
    } finally {
      setAuthBusy(false);
    }
  };

  const handleGoogleAuth = async () => {
    setAuthBusy(true);
    try {
      await signInWithGoogle();
      setStep(2);
    } catch (error) {
      setAuthErrors({ email: error instanceof ApiError ? error.message : 'Could not sign in.' });
    } finally {
      setAuthBusy(false);
    }
  };

  const goToPayment = () => {
    if (!primaryBrokerId) {
      setConfigError(checkoutCopy.config.errors.broker);
      return;
    }
    if (quantity > maxQuantity) {
      setConfigError(checkoutCopy.config.errors.limit);
      return;
    }
    if (business && gstin && gstin.length !== 15) {
      setConfigError(checkoutCopy.config.errors.gstin);
      return;
    }
    setConfigError(undefined);
    setStep(3);
  };

  const handlePay = async () => {
    setPaying(true);
    setPayError(undefined);
    try {
      const created = await orderService.createOrder({
        config: {
          protocol,
          months,
          quantity,
          primaryBrokerId,
          extraBrokerIds,
          businessName: business ? businessName : undefined,
          gstin: business ? gstin : undefined,
        },
        quote: displayedQuote,
        paymentMethod,
      });
      setOrder(created);
      setStep(4);
      notify('Payment complete. Your IP is ready.', 'success');
    } catch (error) {
      setPayError(error instanceof ApiError ? error.message : checkoutCopy.payment.error);
    } finally {
      setPaying(false);
    }
  };

  const toggleExtraBroker = (id: string) => {
    setExtraBrokerIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  };

  return (
    <section className="bg-fintech-hero bg-fintech-grid-light relative overflow-hidden py-12 sm:py-16">
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura -left-24 -top-20 h-72 w-72 bg-emerald-400/20"
      />
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura bottom-10 right-0 h-80 w-80 bg-sky-400/18"
        style={{ animationDelay: '-10s' }}
      />
      <div className="shell relative">
        <Reveal className="w-full max-w-[920px]">
          <h1 className="h1">{checkoutCopy.h1}</h1>
          <p className="mt-2.5 body">{checkoutCopy.intro}</p>

          <div className="mt-7">
            <Stepper step={step} />
          </div>

          <div className="fx-card mt-6 p-5 sm:p-7">
            {step === 1 ? (
              <div className="fade-in">
                <h2 className="h3">{checkoutCopy.auth.title}</h2>
                <p className="mt-1.5 small">{checkoutCopy.auth.body}</p>

                <Button variant="outline" full size="lg" className="mt-5" onClick={handleGoogleAuth} disabled={authBusy}>
                  <GoogleMark />
                  {checkoutCopy.auth.googleCta}
                </Button>

                <div className="my-5 flex items-center gap-3">
                  <span className="h-px flex-1 bg-line" />
                  <span className="text-[12px] uppercase tracking-[0.08em] text-subtle">or</span>
                  <span className="h-px flex-1 bg-line" />
                </div>

                <form onSubmit={handleEmailAuth} className="space-y-4">
                  <Field
                    label={checkoutCopy.auth.nameLabel}
                    value={authName}
                    onChange={(event) => setAuthName(event.target.value)}
                    error={authErrors.name}
                    autoComplete="name"
                  />
                  <Field
                    label={checkoutCopy.auth.emailLabel}
                    type="email"
                    value={authEmail}
                    onChange={(event) => setAuthEmail(event.target.value)}
                    error={authErrors.email}
                    autoComplete="email"
                  />
                  <Button type="submit" full size="lg" disabled={authBusy}>
                    {checkoutCopy.auth.submitEmail}
                  </Button>
                </form>
              </div>
            ) : null}

            {step === 2 ? (
              <div className="fade-in">
                <h2 className="h3">{checkoutCopy.config.title}</h2>

                <div className="mt-5">
                  <p className="mb-2 text-[14px] font-medium text-ink-700">
                    {checkoutCopy.config.protocolLabel}
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {plans.map((plan) => (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => chooseProtocol(plan.id)}
                        aria-pressed={protocol === plan.id}
                        className={cn(
                          'rounded-xl border p-4 text-left transition-all duration-200 ease-out',
                          protocol === plan.id
                            ? 'border-emerald-500/60 bg-mint/60 ring-1 ring-emerald-600/20'
                            : 'border-line bg-white hover:border-emerald-500/40',
                        )}
                      >
                        <span className="flex items-baseline justify-between gap-2">
                          <span className="text-[15px] font-semibold text-slate-900">{plan.name}</span>
                          <span className="text-sm font-medium text-slate-900 num">{formatInr(plan.monthlyInr)}/mo</span>
                        </span>
                        <span className="mt-1 block text-sm leading-snug text-slate-600">{plan.tagline}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <SelectField
                    label={checkoutCopy.config.brokerLabel}
                    value={primaryBrokerId}
                    onChange={(event) => {
                      const next = event.target.value;
                      setPrimaryBrokerId(next);
                      setExtraBrokerIds((ids) => ids.filter((id) => id !== next));
                    }}
                  >
                    {brokers.map((broker) => (
                      <option key={broker.id} value={broker.id}>
                        {broker.name}
                      </option>
                    ))}
                  </SelectField>

                  <SelectField
                    label={checkoutCopy.config.monthsLabel}
                    value={months}
                    onChange={(event) => setMonths(Number(event.target.value) as TermMonths)}
                  >
                    {terms.map((term) => (
                      <option key={term.months} value={term.months}>
                        {term.label}
                      </option>
                    ))}
                  </SelectField>
                </div>

                <div className="mt-5">
                  <p className="mb-1.5 text-sm font-semibold text-slate-800">
                    {checkoutCopy.config.extraBrokersLabel}
                  </p>
                  <p className="mb-2.5 text-sm text-slate-600">{checkoutCopy.config.extraBrokersHelp}</p>
                  <div className="flex flex-wrap gap-2">
                    {brokers
                      .filter((broker) => broker.id !== primaryBrokerId)
                      .map((broker) => {
                        const active = extraBrokerIds.includes(broker.id);
                        return (
                          <button
                            key={broker.id}
                            type="button"
                            onClick={() => toggleExtraBroker(broker.id)}
                            aria-pressed={active}
                            className={cn(
                              'rounded-lg border px-3.5 py-1.5 text-sm font-medium transition-all duration-200 ease-smooth active:scale-[0.98]',
                              active
                                ? 'border-emerald-600/40 bg-emerald-50 text-emerald-800'
                                : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300',
                            )}
                          >
                            {active ? '✓ ' : '+ '}
                            {broker.name}
                          </button>
                        );
                      })}
                  </div>
                </div>

                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field
                    label={checkoutCopy.config.quantityLabel}
                    type="number"
                    min={1}
                    max={maxQuantity}
                    value={quantity}
                    onChange={(event) => setQuantity(Math.max(1, Number(event.target.value)))}
                    hint={checkoutCopy.config.businessHelp}
                  />
                  <label className="mt-6 flex cursor-pointer items-start gap-2.5 text-[14px] text-ink-700">
                    <input
                      type="checkbox"
                      checked={business}
                      onChange={(event) => {
                        setBusiness(event.target.checked);
                        if (!event.target.checked) setQuantity((q) => Math.min(q, pricingConfig.personalIpLimit));
                      }}
                      className="mt-1 h-4 w-4 rounded border-line text-green-700 focus:ring-green/20"
                    />
                    {checkoutCopy.config.businessTitle}
                  </label>
                </div>

                {business ? (
                  <div className="mt-3 grid gap-3 sm:grid-cols-2 fade-in">
                    <Field
                      label={checkoutCopy.config.businessNameLabel}
                      value={businessName}
                      onChange={(event) => setBusinessName(event.target.value)}
                    />
                    <Field
                      label={checkoutCopy.config.gstinLabel}
                      value={gstin}
                      onChange={(event) => setGstin(event.target.value.toUpperCase())}
                      maxLength={15}
                    />
                  </div>
                ) : null}

                {configError ? (
                  <p className="mt-4 rounded-lg bg-red-50 px-3.5 py-2.5 text-[14px] text-red-700">
                    {configError}
                  </p>
                ) : null}

                <div className="mt-6 flex items-center justify-between gap-3">
                  <Button variant="ghost" onClick={() => setStep(1)}>
                    {checkoutCopy.config.back}
                  </Button>
                  <Button size="lg" onClick={goToPayment}>
                    {checkoutCopy.config.next}
                  </Button>
                </div>
              </div>
            ) : null}

            {step === 3 ? (
              <div className="fade-in">
                <h2 className="h3">{checkoutCopy.payment.title}</h2>

                <div className="mt-5 rounded-xl border border-line bg-paper/50 p-4">
                  <dl className="space-y-2.5 text-[14.5px]">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted">{checkoutCopy.payment.lines.plan}</dt>
                      <dd className="text-right font-medium">
                        {displayedQuote.planName} · {displayedQuote.months} month
                        {displayedQuote.months > 1 ? 's' : ''}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted">{checkoutCopy.payment.lines.brokers}</dt>
                      <dd className="num">
                        {extraBrokerIds.length === 0
                          ? '1'
                          : `${1 + extraBrokerIds.length} (${extraBrokerIds.length} extra)`}
                      </dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted">{checkoutCopy.payment.lines.quantity}</dt>
                      <dd className="num">{displayedQuote.quantity}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-line pt-2.5">
                      <dt className="text-muted">{checkoutCopy.payment.lines.subtotal}</dt>
                      <dd className="num">{formatInr(displayedQuote.subtotalInr)}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-muted">{checkoutCopy.payment.lines.gst}</dt>
                      <dd className="num">{formatInr(displayedQuote.gstInr)}</dd>
                    </div>
                    <div className="flex items-center justify-between gap-4 border-t border-line pt-2.5 h4">
                      <dt>{checkoutCopy.payment.lines.total}</dt>
                      <dd className="num">{formatInr(displayedQuote.totalInr)}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-5">
                  <p className="mb-2 text-[14px] font-medium text-ink-700">
                    {checkoutCopy.payment.methodLabel}
                  </p>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {checkoutCopy.payment.methods.map((method) => (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => setPaymentMethod(method.id)}
                        aria-pressed={paymentMethod === method.id}
                        className={cn(
                          'rounded-lg border px-3 py-3 text-[14.5px] font-medium transition-all duration-200 ease-smooth',
                          paymentMethod === method.id
                            ? 'border-green-700/40 bg-mint/60 text-green-700'
                            : 'border-line bg-white text-body hover:border-ink/25',
                        )}
                      >
                        {method.label}
                      </button>
                    ))}
                  </div>
                </div>

                {payError ? (
                  <p className="mt-4 rounded-lg bg-red-50 px-3.5 py-2.5 text-[14px] text-red-700">{payError}</p>
                ) : null}

                <div className="mt-6 flex items-center justify-between gap-3">
                  <Button variant="ghost" onClick={() => setStep(2)}>
                    {checkoutCopy.payment.back}
                  </Button>
                  <Button size="lg" onClick={handlePay} disabled={paying}>
                    {paying ? checkoutCopy.payment.payingCta : checkoutCopy.payment.payCta}
                  </Button>
                </div>
              </div>
            ) : null}

            {step === 4 && order ? (
              <div className="fade-in">
                <h2 className="h3">{checkoutCopy.reveal.title}</h2>
                <p className="mt-1.5 small">{checkoutCopy.reveal.body}</p>

                <div className="surface-dark mt-5 overflow-hidden rounded-xl p-5 text-white">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white/75">
                        {checkoutCopy.reveal.labels.ip}
                      </p>
                      <p className="mt-1 font-mono text-[20px] num">{order.subscriptions[0].ip}</p>
                    </div>
                    <CopyButton
                      value={order.subscriptions[0].ip}
                      label={checkoutCopy.reveal.copyCta}
                      copiedLabel={checkoutCopy.reveal.copiedCta}
                      className="border-white/20 bg-white/10 text-white/90 hover:bg-white/15 hover:text-white"
                    />
                  </div>

                  <dl className="mt-5 grid gap-3 border-t border-white/15 pt-4 sm:grid-cols-2">
                    {(
                      [
                        ['host', order.subscriptions[0].credential.host],
                        ['port', String(order.subscriptions[0].credential.port)],
                        ['username', order.subscriptions[0].credential.username],
                        ['password', order.subscriptions[0].credential.password],
                      ] as const
                    ).map(([label, value]) => (
                      <div key={label} className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <dt className="text-[12px] uppercase tracking-[0.08em] text-white/75">
                            {checkoutCopy.reveal.labels[label]}
                          </dt>
                          <dd className="truncate font-mono text-[14px] text-white/95">{value}</dd>
                        </div>
                        <CopyButton
                          value={value}
                          label={checkoutCopy.reveal.copyCta}
                          copiedLabel={checkoutCopy.reveal.copiedCta}
                          className="border-white/20 bg-white/10 text-white/90 hover:bg-white/15 hover:text-white"
                        />
                      </div>
                    ))}
                  </dl>

                  <p className="mt-4 border-t border-white/15 pt-3 text-sm text-amber-200">
                    {checkoutCopy.reveal.revealWarning}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <ButtonLink to={routes.dashboard} size="lg">
                    {checkoutCopy.reveal.dashboardCta}
                  </ButtonLink>
                  <ButtonLink to={routes.getIp} variant="outline" size="lg">
                    {checkoutCopy.reveal.anotherCta}
                  </ButtonLink>
                  <ButtonLink
                    to={`${routes.setupGuides}/${primaryBrokerId}`}
                    variant="ghost"
                    size="lg"
                  >
                    {checkoutCopy.reveal.guideCta} →
                  </ButtonLink>
                </div>

                <p className="mt-4 footnote">
                  {user ? user.email : ''} · {order.reference}
                </p>
              </div>
            ) : null}
          </div>

          <p className="mt-5 footnote">{pricingCopy.smallPrint}</p>
        </Reveal>
      </div>
    </section>
  );
}

function GoogleMark() {
  return (
    <svg width="15" height="15" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.2-.2-1.8H9v3.4h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5Z" />
      <path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.5-1.8.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.3A9 9 0 0 0 9 18Z" />
      <path fill="#FBBC05" d="M3.9 10.7a5.4 5.4 0 0 1 0-3.4V5H.9a9 9 0 0 0 0 8l3-2.3Z" />
      <path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 0 0 .9 5l3 2.3C4.6 5.2 6.6 3.6 9 3.6Z" />
    </svg>
  );
}
