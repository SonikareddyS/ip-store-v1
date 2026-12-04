import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { pricingCopy } from '@/config/siteConfig';
import { plans, terms } from '@/config/pricing';
import { formatInr } from '@/lib/pricing';
import { pricingService } from '@/services/api/pricingService';
import { ButtonLink } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { SmartLink } from '@/components/ui/SmartLink';
import { Badge } from '@/components/ui/Badge';
import { cn } from '@/lib/cn';
import type { IpProtocol, TermMonths } from '@/types';

function Check() {
  return (
    <span className="mt-[3px] grid h-4 w-4 shrink-0 place-items-center rounded-full bg-mint">
      <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M1.5 6.5 4.5 9.5 10.5 3" stroke="#0E7A4E" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

function TermSelector({
  value,
  onChange,
}: {
  value: TermMonths;
  onChange: (months: TermMonths) => void;
}) {
  return (
    <div>
      <p className="mb-2 text-sm font-semibold text-slate-800">{pricingCopy.termLabel}</p>
      <div
        role="radiogroup"
        aria-label={pricingCopy.termLabel}
        className="inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-line bg-white p-1"
      >
        {terms.map((term) => {
          const active = term.months === value;
          return (
            <button
              key={term.months}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(term.months)}
              className={cn(
                'relative rounded-lg px-3.5 py-2 text-[15px] font-medium transition-all duration-200 ease-out active:scale-[0.98]',
                active ? 'bg-ink text-white shadow-sm' : 'text-slate-800 hover:bg-paper',
              )}
            >
              {term.label}
              {term.discountPercent > 0 ? (
                <span
                  className={cn(
                    'ml-1.5 rounded px-1.5 py-0.5 text-sm font-semibold',
                    active ? 'bg-white/15 text-green-300' : 'bg-mint text-green-700',
                  )}
                >
                  Save {term.discountPercent}%
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function PlanCard({
  protocol,
  months,
  highlighted = false,
}: {
  protocol: IpProtocol;
  months: TermMonths;
  highlighted?: boolean;
}) {
  const plan = plans.find((item) => item.id === protocol);
  if (!plan) return null;

  const term = terms.find((item) => item.months === months);
  const monthly = plan.monthlyInr * (1 - (term?.discountPercent ?? 0) / 100);
  const termTotal = monthly * months;
  const isMint = plan.variant === 'mint';

  return (
    <article
      className={cn(
        'flex flex-col rounded-2xl border p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md sm:p-7',
        isMint
          ? 'border-mint-300 bg-mint hover:ring-1 hover:ring-emerald-600/20'
          : 'border-line bg-white hover:ring-1 hover:ring-emerald-600/15',
        highlighted && 'ring-2 ring-emerald-500/50 -translate-y-0.5 shadow-md',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="h3">{plan.name}</h3>
        {isMint ? <Badge tone="green">IPv6</Badge> : null}
      </div>

      <p className="mt-4 flex items-baseline gap-1.5">
        <span className="text-[36px] font-semibold tracking-[-0.02em] text-ink num">{formatInr(monthly)}</span>
        <span className="small">/month + GST</span>
      </p>
      {months > 1 ? (
        <p key={`${months}-${plan.id}`} className="mt-1 footnote num fade-in">
          {formatInr(termTotal)} for {months} months, before GST
        </p>
      ) : null}

      <p className="mt-3 text-base leading-relaxed text-slate-700">{plan.tagline}</p>

      <ul className="mt-5 space-y-2.5 border-t border-ink/10 pt-5">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 body-sm text-slate-700">
            <Check />
            {feature}
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-2.5 pt-1">
        <ButtonLink
          to={`/get-ip/${plan.id}?months=${months}`}
          variant={isMint ? 'accent' : 'primary'}
          full
        >
          {plan.cta}
        </ButtonLink>
        {isMint ? (
          <SmartLink to={pricingCopy.ipv6SupportLink.to} className="link-underline w-fit text-[15px]">
            {pricingCopy.ipv6SupportLink.label}
          </SmartLink>
        ) : null}
      </div>
    </article>
  );
}

function Stepper({
  value,
  min,
  max,
  onChange,
  label,
  help,
  disabled,
}: {
  value: number;
  min: number;
  max: number;
  onChange: (next: number) => void;
  label: string;
  help?: string;
  disabled?: boolean;
}) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[14px] font-medium text-ink-700">{label}</span>
        <span className="text-[13px] text-muted num">
          {value} / {max}
        </span>
      </div>
      <div className="mt-2 flex items-center gap-2">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={disabled || value <= min}
          className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-white text-ink transition-all duration-200 ease-out hover:border-emerald-500/60 hover:text-green-700 active:scale-[0.96] disabled:opacity-40"
        >
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M2 6h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </button>
        <input
          type="number"
          value={value}
          min={min}
          max={max}
          onChange={(event) => {
            const next = Number(event.target.value);
            if (Number.isFinite(next)) onChange(Math.min(max, Math.max(min, Math.trunc(next))));
          }}
          aria-label={label}
          className="h-10 w-14 rounded-lg border border-line bg-white text-center text-[15px] text-ink transition-colors duration-200 ease-out num focus:border-green-700/60 focus:outline-none focus:ring-4 focus:ring-green/10"
        />
        <button
          type="button"
          aria-label={`Increase ${label}`}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={disabled || value >= max}
          className="grid h-10 w-10 place-items-center rounded-lg border border-line bg-white text-ink transition-all duration-200 ease-out hover:border-emerald-500/60 hover:text-green-700 active:scale-[0.96] disabled:opacity-40"
        >
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      {help ? <p className="mt-2 text-sm leading-relaxed text-slate-600">{help}</p> : null}
    </div>
  );
}

function OrderCalculator({ months }: { months: TermMonths }) {
  const [protocol, setProtocol] = useState<IpProtocol>('ipv4');
  const [brokerCount, setBrokerCount] = useState(1);
  const [quantity, setQuantity] = useState(1);
  const [business, setBusiness] = useState(false);
  const [businessName, setBusinessName] = useState('');
  const [gstin, setGstin] = useState('');

  const maxQuantity = business ? 20 : 5;

  const quote = useMemo(
    () =>
      pricingService.estimate({
        protocol,
        months,
        quantity,
        extraBrokers: brokerCount - 1,
      }),
    [protocol, months, quantity, brokerCount],
  );

  const checkoutHref = `/get-ip/${protocol}?months=${months}&quantity=${quantity}&brokers=${brokerCount}${
    business ? '&business=1' : ''
  }`;

  return (
    <div className="card mt-10 max-w-full overflow-hidden transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md hover:ring-1 hover:ring-emerald-600/15">
      <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
        <div className="min-w-0 border-b border-line p-5 sm:p-7 lg:border-b-0 lg:border-r">
          <h3 className="h3">{pricingCopy.calculator.title}</h3>

          <div className="mt-5">
            <p className="mb-1.5 text-[14px] font-medium text-ink-700">
              {pricingCopy.calculator.protocolLabel}
            </p>
            <div className="grid w-full grid-cols-2 gap-1 rounded-lg border border-line bg-paper p-1 sm:inline-flex sm:w-auto">
              {plans.map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setProtocol(plan.id)}
                  aria-pressed={protocol === plan.id}
                  className={cn(
                    'rounded-md px-3 py-2 text-sm font-medium transition-all duration-200 ease-smooth active:scale-[0.98] sm:px-4',
                    protocol === plan.id ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink',
                  )}
                >
                  {plan.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <Stepper
              label={pricingCopy.calculator.brokerLabel}
              value={brokerCount}
              min={1}
              max={5}
              onChange={setBrokerCount}
              help={pricingCopy.calculator.brokersHelp}
            />
            <Stepper
              label={pricingCopy.calculator.quantityLabel}
              value={quantity}
              min={1}
              max={maxQuantity}
              onChange={(next) => setQuantity(Math.min(next, maxQuantity))}
              help={pricingCopy.calculator.quantityHelp}
            />
          </div>

          <label className="mt-6 flex cursor-pointer items-start gap-2.5 text-[14px] text-ink-700">
            <input
              type="checkbox"
              checked={business}
              onChange={(event) => {
                setBusiness(event.target.checked);
                if (!event.target.checked) setQuantity((q) => Math.min(q, 5));
              }}
              className="mt-1 h-4 w-4 rounded border-line text-green-700 focus:ring-green/20"
            />
            {pricingCopy.calculator.businessToggleLabel}
          </label>

          {business ? (
            <div className="mt-4 grid gap-3 sm:grid-cols-2 fade-in">
              <Field
                label={pricingCopy.calculator.businessNameLabel}
                value={businessName}
                onChange={(event) => setBusinessName(event.target.value)}
                placeholder="Acme Trading LLP"
              />
              <Field
                label={pricingCopy.calculator.gstinLabel}
                value={gstin}
                onChange={(event) => setGstin(event.target.value.toUpperCase())}
                placeholder="29ABCDE1234F1Z5"
                maxLength={15}
              />
            </div>
          ) : null}

          <p className="mt-5 rounded-lg bg-paper px-4 py-3 text-sm leading-relaxed text-slate-700">
            <span className="font-semibold text-slate-900">{pricingCopy.exampleLabel}: </span>
            {pricingCopy.example}
          </p>
        </div>

        <div className="flex min-w-0 flex-col justify-between bg-paper/60 p-5 sm:p-7">
          <div>
            <p className="text-[12.5px] font-semibold uppercase tracking-[0.08em] text-slate-600">
              {pricingCopy.calculator.totalLabel}
            </p>
            <p className="mt-2 flex items-baseline gap-2">
              <span
                key={`${quote.totalInr}-${months}-${protocol}-${brokerCount}-${quantity}`}
                className="text-[34px] font-semibold tracking-[-0.02em] text-slate-900 num fade-in"
              >
                {formatInr(quote.totalInr)}
              </span>
              <span className="footnote">incl. GST</span>
            </p>
            <p className="mt-1 footnote num">
              {formatInr(quote.monthlyPerIpWithBrokersInr * quote.quantity)}{' '}
              {pricingCopy.calculator.perMonthLabel}
            </p>

            <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-[15px]">
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">Term</dt>
                <dd className="text-slate-900 num">
                  {months} {months === 1 ? 'month' : 'months'}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">{pricingCopy.calculator.subtotalLabel}</dt>
                <dd className="text-slate-900 num">{formatInr(quote.subtotalInr)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">{pricingCopy.calculator.gstLabel}</dt>
                <dd className="text-slate-900 num">{formatInr(quote.gstInr)}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-line pt-2.5 font-semibold text-slate-900">
                <dt>{pricingCopy.calculator.totalLabel}</dt>
                <dd className="num">{formatInr(quote.totalInr)}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-6">
            <ButtonLink to={checkoutHref} full size="lg">
              {pricingCopy.calculator.continueCta}
            </ButtonLink>
          </div>
        </div>
      </div>
    </div>
  );
}

/** Section 8: term selector, the two plan cards, and the add-on calculator. */
export function PricingSection({
  showHeading = true,
  months: controlledMonths,
  onMonthsChange,
}: {
  showHeading?: boolean;
  /** Controlled by the /pricing/:term route so the term is shareable. */
  months?: TermMonths;
  onMonthsChange?: (months: TermMonths) => void;
}) {
  const [internalMonths, setInternalMonths] = useState<TermMonths>(1);
  const [highlighted, setHighlighted] = useState(false);
  const timerRef = useRef<number | undefined>();
  const { hash } = useLocation();
  const months = controlledMonths ?? internalMonths;
  const setMonths = (next: TermMonths) => {
    setInternalMonths(next);
    onMonthsChange?.(next);
  };

  const triggerHighlight = useCallback(() => {
    setHighlighted(true);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setHighlighted(false), 1600);
  }, []);

  useEffect(() => {
    if (hash === '#pricing') triggerHighlight();
  }, [hash, triggerHighlight]);

  useEffect(() => {
    const onCustomHighlight = (event: Event) => {
      if ((event as CustomEvent<string>).detail === 'pricing') triggerHighlight();
    };

    const onHashChange = () => {
      if (window.location.hash === '#pricing') triggerHighlight();
    };

    window.addEventListener('ipstore:highlight', onCustomHighlight);
    window.addEventListener('hashchange', onHashChange);
    return () => {
      window.clearTimeout(timerRef.current);
      window.removeEventListener('ipstore:highlight', onCustomHighlight);
      window.removeEventListener('hashchange', onHashChange);
    };
  }, [triggerHighlight]);

  return (
    <section id="pricing" className="scroll-mt-[88px] border-b border-line bg-paper py-16 sm:py-20">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          {showHeading ? (
            <div className="max-w-2xl">
              <p className="eyebrow">{pricingCopy.eyebrow}</p>
              <h2 className="mt-3 h2">{pricingCopy.h2}</h2>
              <p className="mt-4 body">{pricingCopy.sub}</p>
            </div>
          ) : (
            <div className="max-w-2xl">
              <p className="body">{pricingCopy.sub}</p>
            </div>
          )}
          <TermSelector value={months} onChange={setMonths} />
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <PlanCard protocol="ipv4" months={months} highlighted={highlighted} />
          <PlanCard protocol="ipv6" months={months} highlighted={highlighted} />
        </div>

        <OrderCalculator months={months} />

        <div className="mt-6 grid gap-4 text-[14px] leading-relaxed text-muted sm:grid-cols-2 sm:gap-8">
          <p>{pricingCopy.moreBrokers}</p>
          <p>{pricingCopy.smallPrint}</p>
        </div>
      </div>
    </section>
  );
}
