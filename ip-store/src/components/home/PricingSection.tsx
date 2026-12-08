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
    <span className="mt-[3px] grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald-100 ring-1 ring-emerald-500/20">
      <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path
          d="M1.5 6.5 4.5 9.5 10.5 3"
          stroke="#059669"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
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
        className="inline-flex max-w-full flex-wrap gap-1 rounded-xl border border-slate-200/90 bg-white/90 p-1 shadow-xs backdrop-blur-xs"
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
                active
                  ? 'bg-slate-950 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-slate-950',
              )}
            >
              {term.label}
              {term.discountPercent > 0 ? (
                <span
                  className={cn(
                    'ml-1.5 rounded px-1.5 py-0.5 text-xs font-semibold transition-colors duration-200',
                    active
                      ? 'bg-emerald-400/20 text-emerald-200'
                      : 'bg-emerald-100 text-emerald-800',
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
        'flex flex-col rounded-2xl border p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-lg sm:p-7',
        isMint
          ? 'border-emerald-200/90 bg-gradient-to-b from-emerald-50/85 via-white to-white shadow-sm hover:border-emerald-400/80'
          : 'border-slate-200/90 bg-gradient-to-b from-white via-white to-slate-50/60 shadow-sm hover:border-indigo-300/80',
        highlighted && 'ring-2 ring-emerald-500/60 -translate-y-0.5 shadow-lg',
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="h3 text-slate-950">{plan.name}</h3>
        {isMint ? <Badge tone="green">IPv6</Badge> : null}
      </div>

      <p className="mt-4 flex items-baseline gap-1.5">
        <span className="text-[36px] font-semibold tracking-[-0.02em] text-slate-950 num">
          {formatInr(monthly)}
        </span>
        <span className="small text-slate-600">/month + GST</span>
      </p>
      {months > 1 ? (
        <p key={`${months}-${plan.id}`} className="mt-1 footnote num fade-in text-slate-600">
          {formatInr(termTotal)} for {months} months, before GST
        </p>
      ) : null}

      <p className="mt-3 text-base leading-relaxed text-slate-700">{plan.tagline}</p>

      <ul className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-5">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5 body-sm text-slate-700">
            <Check />
            <span>{feature}</span>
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
          <SmartLink
            to={pricingCopy.ipv6SupportLink.to}
            className="link-underline w-fit text-[15px] text-emerald-700 hover:text-emerald-900"
          >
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
    <div className="rounded-xl border border-slate-200/80 bg-slate-50/75 p-4">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[14px] font-medium text-slate-800">{label}</span>
        <span className="text-[13px] font-medium text-slate-500 num">
          {value} / {max}
        </span>
      </div>
      <div className="mt-3 flex items-center gap-2">
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={disabled || value <= min}
          className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 bg-white text-slate-900 transition-all duration-150 ease-out hover:border-emerald-500/70 hover:bg-emerald-50/50 hover:text-emerald-700 active:scale-[0.96] disabled:opacity-40"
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
          className="h-10 w-14 rounded-lg border border-slate-300 bg-white text-center text-[15px] font-semibold text-slate-950 transition-colors duration-150 ease-out num focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-500/15"
        />
        <button
          type="button"
          aria-label={`Increase ${label}`}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={disabled || value >= max}
          className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 bg-white text-slate-900 transition-all duration-150 ease-out hover:border-emerald-500/70 hover:bg-emerald-50/50 hover:text-emerald-700 active:scale-[0.96] disabled:opacity-40"
        >
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </button>
      </div>
      {help ? <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{help}</p> : null}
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

  const checkoutHref = `/get-ip/${protocol}?months=${months}&quantity=${quantity}&brokers=${brokerCount}${business ? '&business=1' : ''
    }`;

  return (
    <div className="mt-10 max-w-full overflow-hidden rounded-2xl border border-slate-200/90 bg-white/95 shadow-sm transition-all duration-200 ease-out hover:border-indigo-200 hover:shadow-md">
      <div className="grid lg:grid-cols-[1.15fr_0.85fr]">
        <div className="min-w-0 border-b border-slate-200/80 p-5 sm:p-7 lg:border-b-0 lg:border-r">
          <h3 className="h3 text-slate-950">{pricingCopy.calculator.title}</h3>

          <div className="mt-5">
            <p className="mb-2 text-[14px] font-medium text-slate-700">
              {pricingCopy.calculator.protocolLabel}
            </p>
            <div className="grid w-full grid-cols-2 gap-1 rounded-xl border border-slate-200 bg-slate-100/90 p-1 sm:inline-flex sm:w-auto">
              {plans.map((plan) => (
                <button
                  key={plan.id}
                  type="button"
                  onClick={() => setProtocol(plan.id)}
                  aria-pressed={protocol === plan.id}
                  className={cn(
                    'rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200 ease-out active:scale-[0.98] sm:px-4',
                    protocol === plan.id
                      ? 'bg-white text-slate-950 shadow-xs'
                      : 'text-slate-600 hover:text-slate-950',
                  )}
                >
                  {plan.name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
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

          <label className="mt-6 flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200/75 bg-slate-50/60 p-3.5 text-[14px] text-slate-700 transition-colors duration-150 hover:bg-slate-100/60">
            <input
              type="checkbox"
              checked={business}
              onChange={(event) => {
                setBusiness(event.target.checked);
                if (!event.target.checked) setQuantity((q) => Math.min(q, 5));
              }}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500/25"
            />
            <span>{pricingCopy.calculator.businessToggleLabel}</span>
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

          <p className="mt-5 rounded-xl border border-indigo-100 bg-gradient-to-r from-indigo-50/75 via-sky-50/55 to-emerald-50/55 px-4 py-3 text-sm leading-relaxed text-slate-700">
            <span className="font-semibold text-slate-950">{pricingCopy.exampleLabel}: </span>
            {pricingCopy.example}
          </p>
        </div>

        <div className="flex min-w-0 flex-col justify-between bg-gradient-to-b from-slate-50/90 via-indigo-50/35 to-emerald-50/40 p-5 sm:p-7">
          <div>
            <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-indigo-700">
              {pricingCopy.calculator.totalLabel}
            </p>
            <p className="mt-2 flex items-baseline gap-2">
              <span
                key={`${quote.totalInr}-${months}-${protocol}-${brokerCount}-${quantity}`}
                className="text-[34px] font-semibold tracking-[-0.02em] text-slate-950 num fade-in"
              >
                {formatInr(quote.totalInr)}
              </span>
              <span className="footnote text-slate-600">incl. GST</span>
            </p>
            <p className="mt-1 footnote num text-slate-600">
              {formatInr(quote.monthlyPerIpWithBrokersInr * quote.quantity)}{' '}
              {pricingCopy.calculator.perMonthLabel}
            </p>

            <dl className="mt-5 space-y-2.5 border-t border-slate-200/80 pt-4 text-[15px]">
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">Term</dt>
                <dd className="font-medium text-slate-900 num">
                  {months} {months === 1 ? 'month' : 'months'}
                </dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">{pricingCopy.calculator.subtotalLabel}</dt>
                <dd className="font-medium text-slate-900 num">{formatInr(quote.subtotalInr)}</dd>
              </div>
              <div className="flex items-center justify-between">
                <dt className="text-slate-600">{pricingCopy.calculator.gstLabel}</dt>
                <dd className="font-medium text-slate-900 num">{formatInr(quote.gstInr)}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200/80 pt-2.5 font-semibold text-slate-950">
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
    <section
      id="pricing"
      className="relative scroll-mt-[88px] overflow-x-clip border-b border-slate-200/80 bg-gradient-to-br from-slate-100 via-indigo-50/55 to-emerald-50/55 py-16 sm:py-20"
    >
      {/* Subtle decorative gradient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-72 w-[42rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-indigo-200/40 via-sky-200/35 to-emerald-200/40 blur-3xl"
      />

      <div className="shell relative">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          {showHeading ? (
            <div className="max-w-2xl">
              <p className="eyebrow text-indigo-700">{pricingCopy.eyebrow}</p>
              <h2 className="mt-3 h2 text-slate-950">{pricingCopy.h2}</h2>
              <p className="mt-4 body text-slate-700">{pricingCopy.sub}</p>
            </div>
          ) : (
            <div className="max-w-2xl">
              <p className="body text-slate-700">{pricingCopy.sub}</p>
            </div>
          )}
          <TermSelector value={months} onChange={setMonths} />
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <PlanCard protocol="ipv4" months={months} highlighted={highlighted} />
          <PlanCard protocol="ipv6" months={months} highlighted={highlighted} />
        </div>

        <OrderCalculator months={months} />

        <div className="mt-6 grid gap-4 rounded-xl border border-slate-200/80 bg-white/80 p-4 text-[14px] leading-relaxed text-slate-600 backdrop-blur-xs sm:grid-cols-2 sm:gap-8 sm:px-5">
          <p>{pricingCopy.moreBrokers}</p>
          <p>{pricingCopy.smallPrint}</p>
        </div>
      </div>
    </section>
  );
}