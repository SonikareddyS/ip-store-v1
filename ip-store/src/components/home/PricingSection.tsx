import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { pricingCopy } from '@/config/siteConfig';
import { plans, pricingConfig, terms } from '@/config/pricing';
import { calculateQuote, formatInr } from '@/lib/pricing';
import { pricingService } from '@/services/api/pricingService';
import { ButtonLink } from '@/components/ui/Button';
import { Field } from '@/components/ui/Field';
import { SmartLink } from '@/components/ui/SmartLink';
import { FlipCard3D, TiltCard } from '@/components/ui/Card3D';
import { Reveal } from '@/components/ui/Reveal';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { cn } from '@/lib/cn';
import type { IpProtocol, TermMonths } from '@/types';

function Check() {
  return (
    <span className="grid h-4 w-4 shrink-0 place-items-center rounded bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20">
      <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path
          d="M1.5 6.5 4.5 9.5 10.5 3"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/** 3D isometric protocol badge integrated directly into the plan header. */
function IsometricProtocolMark({ isMint }: { isMint: boolean }) {
  return (
    <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-2.5">
      <span
        aria-hidden="true"
        className={cn(
          'grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-transform duration-300 ease-spring group-hover:scale-105 sm:h-10 sm:w-10 sm:rounded-xl',
          isMint ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-ink',
        )}
      >
        {isMint ? (
          <svg width="18" height="18" viewBox="0 0 28 28" fill="none" className="sm:h-[21px] sm:w-[21px]">
            <path
              d="M14 3.5 23 8.7v10.6L14 24.5 5 19.3V8.7L14 3.5Z"
              fill="rgba(16,185,129,0.14)"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <path d="M5 8.7 14 14l9-5.3M14 14v10.5" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 28 28" fill="none" className="sm:h-[21px] sm:w-[21px]">
            <rect x="4" y="5" width="8.5" height="7.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
            <rect x="15.5" y="5" width="8.5" height="7.5" rx="2" fill="rgba(15,23,42,0.08)" stroke="currentColor" strokeWidth="1.6" />
            <rect x="4" y="15.5" width="8.5" height="7.5" rx="2" fill="rgba(15,23,42,0.08)" stroke="currentColor" strokeWidth="1.6" />
            <rect x="15.5" y="15.5" width="8.5" height="7.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
          </svg>
        )}
      </span>
      <div className="min-w-0">
        <span
          className={cn(
            'block truncate font-mono text-[10px] font-semibold uppercase tracking-[0.07em] sm:text-[11px] sm:tracking-[0.08em]',
            isMint ? 'text-emerald-700' : 'text-slate-600',
          )}
        >
          {isMint ? 'IPv6 · Modern 128-bit' : 'IPv4 · Universal 32-bit'}
        </span>
        <span className="mt-0.5 block truncate font-mono text-[10px] text-slate-500 sm:text-[11px]">
          {isMint ? '2401:4900::/64 · Select brokers' : '103.x.x.x · Every broker'}
        </span>
      </div>
    </div>
  );
}

function TermSelector({
  value,
  onChange,
  align = 'start',
  size = 'md',
}: {
  value: TermMonths;
  onChange: (months: TermMonths) => void;
  align?: 'start' | 'end';
  size?: 'sm' | 'md';
}) {
  return (
    <div className={cn('flex w-full min-w-0 flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between', align === 'end' && 'sm:flex-col sm:items-end')}>
      <div className="flex w-full min-w-0 flex-wrap items-center gap-2.5 sm:w-auto sm:gap-3">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-slate-600">
          {pricingCopy.termLabel}
        </p>
        <SlidingTabs
          role="radiogroup"
          ariaLabel={pricingCopy.termLabel}
          size={size}
          value={value}
          onChange={onChange}
          options={terms.map((term) => ({
            id: term.months,
            label: (
              <>
                <span className="num">{term.label}</span>
                {term.discountPercent > 0 ? (
                  <span
                    className={cn(
                      'ml-1.5 font-mono text-xs font-semibold transition-colors duration-200 num',
                      term.months === value ? 'text-emerald-300' : 'text-emerald-700',
                    )}
                  >
                    −{term.discountPercent}%
                  </span>
                ) : null}
              </>
            ),
          }))}
        />
      </div>
      <p className="font-mono text-[11.5px] text-slate-600 num">
        Billed upfront for {value} {value === 1 ? 'month' : 'months'} · +{pricingConfig.gstPercent}% GST · Up to {pricingConfig.personalIpLimit} IPs personal
      </p>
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
  const [flipped, setFlipped] = useState(false);
  const plan = plans.find((item) => item.id === protocol);
  if (!plan) return null;

  const term = terms.find((item) => item.months === months);
  const discountPercent = term?.discountPercent ?? 0;
  const monthly = plan.monthlyInr * (1 - discountPercent / 100);
  const quote = calculateQuote({ protocol: plan.id, months, quantity: 1, extraBrokers: 0 });
  const isMint = plan.variant === 'mint';
  const ipv4Plan = plans.find((item) => item.id === 'ipv4');
  // Grounded PRD comparison benchmarks: IPv6 vs IPv4 (₹350/mo) and IPv4 vs Cloud VPS lower bound (₹700/mo from Compare).
  const referenceMonthlyInr = isMint ? (ipv4Plan?.monthlyInr ?? 350) : 700;
  const referenceTermTotalInr = referenceMonthlyInr * months;
  const referenceLabel = isMint ? 'vs IPv4' : 'vs cloud server';
  const savingsPerTermInr = Math.max(0, referenceTermTotalInr - quote.subtotalInr);

  const frontFace = (
    <article
      className={cn(
        'group relative flex h-full w-full min-w-0 max-w-full flex-col justify-between overflow-hidden rounded-2xl bg-white p-3.5 transition-all duration-300 ease-smooth sm:p-5',
        'border border-slate-200/90 shadow-[0_12px_36px_-14px_rgba(15,23,42,0.08)] hover:border-emerald-500/45 hover:shadow-[0_22px_48px_-16px_rgba(15,23,42,0.13)]',
        isMint ? 'border-t-[3px] border-t-emerald-600' : 'border-t-[3px] border-t-ink',
        highlighted && 'ring-2 ring-emerald-600/60',
      )}
    >
      {/* Subtle architectural top accent */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute inset-x-0 top-0 h-16 opacity-50 sm:h-20',
          isMint
            ? 'bg-gradient-to-b from-emerald-50/70 to-transparent'
            : 'bg-gradient-to-b from-slate-50/90 to-transparent',
        )}
      />

      <div className="relative min-w-0 depth-layer-1">
        <div className="flex items-center justify-between gap-2">
          <IsometricProtocolMark isMint={isMint} />
          <div className="flex shrink-0 items-center gap-2">
            <span
              className={cn(
                'hidden whitespace-nowrap rounded-full border px-3 py-0.5 font-display text-[11px] font-semibold tracking-tight sm:inline-flex',
                isMint
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-slate-900 bg-ink text-white',
              )}
            >
              {isMint ? 'Lower cost' : 'Popular'}
            </span>
            <button
              type="button"
              onClick={() => setFlipped(true)}
              aria-label={`View ${plan.name} cost and rule breakdown`}
              className="shrink-0 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-2 py-1 text-[11px] font-semibold text-slate-700 shadow-sm transition-all duration-200 ease-smooth hover:border-emerald-600/50 hover:bg-emerald-50/70 hover:text-emerald-800 active:scale-[0.97] sm:px-2.5 sm:text-xs"
            >
              Breakdown ↻
            </button>
          </div>
        </div>

        <div className="mt-2.5 border-b border-slate-200/80 pb-2 sm:mt-3.5 sm:pb-3">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-[17.5px] font-bold tracking-[-0.02em] text-ink sm:text-[20px]">
                {plan.name}
              </h3>
              <span
                className={cn(
                  'inline-flex whitespace-nowrap rounded-full border px-2.5 py-0.5 font-display text-[10px] font-semibold tracking-tight sm:hidden',
                  isMint
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                    : 'border-slate-900 bg-ink text-white',
                )}
              >
                {isMint ? 'Lower cost' : 'Popular'}
              </span>
            </div>
            <span className={cn('font-mono text-[10.5px] font-medium sm:text-[11px]', isMint ? 'text-emerald-700' : 'text-slate-600')}>
              {isMint ? 'Check broker support' : 'Every broker supported'}
            </span>
          </div>
          <p className="mt-0.5 max-w-[38ch] text-[13px] leading-snug text-slate-600 sm:mt-1 sm:min-h-[2.6rem] sm:text-[14.5px]">
            {plan.tagline}
          </p>
        </div>

        {/* Locked-height price, strikethrough benchmark, sleek Save pill & term calculation block */}
        <div className="mt-2.5 min-w-0 sm:mt-3.5">
          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
            <div className="flex min-w-0 flex-wrap items-baseline gap-x-1.5 gap-y-0.5 sm:gap-x-2">
              <span
                className="font-display text-sm font-semibold text-slate-400 line-through decoration-slate-400/90 decoration-[1.6px] num sm:text-xl sm:decoration-[1.8px]"
                title={`Typical ${referenceLabel} monthly benchmark`}
              >
                {formatInr(referenceMonthlyInr)}
              </span>
              <span className="font-display text-[26px] font-bold leading-none tracking-[-0.035em] text-ink num sm:text-[40px]">
                {formatInr(monthly)}
              </span>
              <span className="text-xs font-medium text-slate-600 sm:text-sm">/month + GST</span>
            </div>

            {savingsPerTermInr > 0 ? (
              <span className="inline-flex max-w-full shrink-0 items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 font-display text-[10.5px] font-bold tracking-[0.015em] text-white shadow-[0_6px_18px_-6px_rgba(5,150,105,0.55)] num sm:px-3.5 sm:py-1 sm:text-[11.5px] sm:tracking-[0.02em]">
                <span>Save {formatInr(savingsPerTermInr)}</span>
                <span className="font-normal text-emerald-100">{referenceLabel}</span>
              </span>
            ) : null}
          </div>

          <div className="mt-2 flex w-full min-w-0 flex-col justify-center gap-0.5 rounded-xl border border-slate-200/85 bg-slate-50/85 px-2.5 py-1.5 font-mono text-[11px] num sm:mt-2.5 sm:min-h-[3.85rem] sm:gap-1 sm:px-3.5 sm:py-2 sm:text-[12px]">
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-slate-700 sm:min-h-[1.25rem]">
              <span className="sm:whitespace-nowrap">
                Base ({formatInr(monthly)} × {months} {months === 1 ? 'mo' : 'mos'})
              </span>
              <span className="whitespace-nowrap text-right font-semibold text-ink sm:min-w-[11ch]">
                <span className="mr-1.5 font-normal text-slate-400 line-through">
                  {formatInr(referenceTermTotalInr)}
                </span>
                {formatInr(quote.subtotalInr)}
              </span>
            </div>
            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-slate-600 sm:min-h-[1.25rem]">
              <span className="sm:whitespace-nowrap">
                + {pricingConfig.gstPercent}% GST ({formatInr(quote.gstInr)})
              </span>
              <span className="whitespace-nowrap text-right font-semibold text-emerald-700 sm:min-w-[14ch]">
                Total {formatInr(quote.totalInr)} incl. GST
              </span>
            </div>
          </div>
        </div>

        <ul className="mt-2.5 grid grid-cols-2 gap-x-2 gap-y-1.5 border-t border-slate-200/75 pt-2.5 sm:mt-4 sm:gap-x-3 sm:gap-y-2 sm:pt-3.5">
          {plan.features.map((feature) => (
            <li key={feature} className="flex min-w-0 items-center gap-1.5 text-[12px] font-medium text-slate-700 sm:gap-2 sm:text-[13.5px]">
              <Check />
              <span className="min-w-0 leading-tight sm:leading-snug">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-2.5 flex min-w-0 flex-col gap-1.5 pt-0.5 depth-layer-1 sm:mt-4 sm:gap-2 sm:pt-1">
        <ButtonLink
          to={`/get-ip/${plan.id}?months=${months}`}
          variant={isMint ? 'accent' : 'primary'}
          size="md"
          full
          className="py-2 text-[14px] sm:py-2.5 sm:text-[14.5px]"
        >
          {plan.cta}
        </ButtonLink>
        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11.5px] sm:min-h-[22px] sm:text-[13px]">
          {isMint ? (
            <SmartLink
              to={pricingCopy.ipv6SupportLink.to}
              className="link-underline w-fit text-[12px] text-emerald-700 hover:text-emerald-900 sm:text-[13.5px]"
            >
              {pricingCopy.ipv6SupportLink.label}
            </SmartLink>
          ) : (
            <SmartLink
              to="/brokers"
              className="link-underline w-fit text-[12px] text-slate-600 hover:text-ink sm:text-[13.5px]"
            >
              Works with every broker →
            </SmartLink>
          )}
          <span className="font-mono text-[10.5px] text-slate-400 sm:text-[11px]">
            Click Breakdown for tax view
          </span>
        </div>
      </div>
    </article>
  );

  const backFace = (
    <article
      className={cn(
        'surface-dark relative flex h-full w-full min-w-0 max-w-full flex-col justify-between overflow-hidden rounded-2xl p-3.5 text-white sm:p-5',
        highlighted && 'ring-2 ring-emerald-400/70',
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
      />
      <div className="min-w-0 depth-layer-1">
        <div className="flex flex-wrap items-start justify-between gap-2 border-b border-white/10 pb-2.5 sm:gap-2.5 sm:pb-3.5">
          <div className="min-w-0">
            <span className="font-mono text-[10.5px] font-medium text-emerald-400 num sm:text-[11px]">
              {plan.name} · {months} {months === 1 ? 'month' : 'months'}
            </span>
            <h3 className="mt-0.5 font-display text-[17px] font-bold tracking-[-0.02em] text-white sm:text-[20px]">
              Cost &amp; account breakdown
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setFlipped(false)}
            aria-label={`Return to ${plan.name} front`}
            className="shrink-0 whitespace-nowrap rounded-lg border border-white/15 bg-white/10 px-2 py-1 text-[11px] font-semibold text-white transition-colors duration-200 ease-smooth hover:bg-white/20 sm:px-2.5 sm:text-xs"
          >
            ← Front
          </button>
        </div>

        <dl className="mt-2.5 space-y-1.5 text-[12.5px] sm:mt-4 sm:space-y-2.5 sm:text-sm">
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
            <dt className="text-slate-400">Monthly rate (1 broker)</dt>
            <dd className="font-mono font-medium text-white num">{formatInr(monthly)} / mo</dd>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
            <dt className="text-slate-400">
              Term subtotal ({months} {months === 1 ? 'month' : 'months'})
            </dt>
            <dd className="font-mono font-medium text-white num">
              {formatInr(quote.subtotalInr)}
            </dd>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5">
            <dt className="text-slate-400">GST ({pricingConfig.gstPercent}%)</dt>
            <dd className="font-mono font-medium text-emerald-400 num">
              + {formatInr(quote.gstInr)}
            </dd>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 border-t border-white/10 pt-2 font-semibold text-white sm:pt-3">
            <dt>Estimated total (1 IP)</dt>
            <dd className="font-mono text-base text-white num sm:text-lg">
              {formatInr(quote.totalInr)}
            </dd>
          </div>
        </dl>

        <ul className="mt-2.5 space-y-1 border-t border-white/10 pt-2.5 text-[11.5px] leading-snug text-slate-300 sm:mt-4 sm:space-y-1.5 sm:pt-3.5 sm:text-[13.5px] sm:leading-relaxed">
          <li>· 1 broker included; extra or switch broker is {formatInr(pricingConfig.extraBrokerMonthlyInr)}/month + GST.</li>
          <li>· Personal accounts hold up to {pricingConfig.personalIpLimit} static IPs for you and your family.</li>
          <li>· Business accounts can add GSTIN details for input tax credit.</li>
        </ul>
      </div>

      <div className="mt-3 flex min-w-0 flex-col gap-1.5 pt-0.5 depth-layer-1 sm:mt-5 sm:gap-2 sm:pt-1">
        <ButtonLink
          to={`/get-ip/${plan.id}?months=${months}`}
          variant="accent"
          size="md"
          full
          className="py-2 text-[14px] sm:py-2.5 sm:text-[14.5px]"
        >
          {plan.cta}
        </ButtonLink>
        <div className="flex items-center sm:min-h-[22px]">
          <span className="font-mono text-[10.5px] text-slate-400 sm:text-[11px]">
            Non-refundable once issued · Instant activation
          </span>
        </div>
      </div>
    </article>
  );

  return (
    <TiltCard maxTilt={4} tone={flipped ? 'dark' : 'light'} className="h-full w-full min-w-0">
      <FlipCard3D flipped={flipped} front={frontFace} back={backFace} />
    </TiltCard>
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
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
      <div className="min-w-0 max-w-sm">
        <span className="block font-display text-[15px] font-semibold text-ink">{label}</span>
        {help ? <p className="mt-1 text-[13px] leading-relaxed text-slate-500">{help}</p> : null}
      </div>

      <div className="flex shrink-0 items-center gap-2.5">
        <span className="mr-1 min-w-[4.5ch] text-right font-mono text-xs font-medium text-slate-400 num">
          {value} / {max}
        </span>
        <button
          type="button"
          aria-label={`Decrease ${label}`}
          onClick={() => onChange(Math.max(min, value - 1))}
          disabled={disabled || value <= min}
          className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 bg-white text-ink transition-all duration-200 ease-smooth hover:border-emerald-500/60 hover:bg-emerald-50/60 active:scale-[0.96] disabled:opacity-40"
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
          className="h-10 w-14 rounded-lg border border-slate-300 bg-white text-center font-mono text-[15px] font-semibold text-ink transition-colors duration-200 ease-smooth num focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
        />
        <button
          type="button"
          aria-label={`Increase ${label}`}
          onClick={() => onChange(Math.min(max, value + 1))}
          disabled={disabled || value >= max}
          className="grid h-10 w-10 place-items-center rounded-lg border border-slate-300 bg-white text-ink transition-all duration-200 ease-smooth hover:border-emerald-500/60 hover:bg-emerald-50/60 active:scale-[0.96] disabled:opacity-40"
        >
          <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
            <path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function OrderCalculator({
  months,
}: {
  months: TermMonths;
}) {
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
    <div className="mt-4 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
      {/* Left: Open architectural configurator controls */}
      <div className="min-w-0 divide-y divide-slate-200/90">
        <div className="pb-5">
          <p className="eyebrow text-slate-500">Order estimator</p>
          <h3 className="mt-1.5 font-display text-[24px] font-bold tracking-[-0.025em] text-ink sm:text-[26px]">
            {pricingCopy.calculator.title}
          </h3>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0 max-w-full">
              <p className="mb-2 font-display text-[13.5px] font-semibold text-ink">
                {pricingCopy.calculator.protocolLabel}
              </p>
              <SlidingTabs
                tone="soft"
                size="sm"
                ariaLabel={pricingCopy.calculator.protocolLabel}
                value={protocol}
                onChange={setProtocol}
                options={plans.map((plan) => ({
                  id: plan.id,
                  label: plan.name,
                }))}
              />
            </div>

            <div className="flex flex-col items-start sm:items-end">
              <p className="mb-1.5 font-display text-[13.5px] font-semibold text-ink">
                Selected billing term
              </p>
              <div className="inline-flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-sm shadow-sm">
                <span className="font-mono font-semibold text-ink num">
                  {months} {months === 1 ? 'month' : 'months'}
                </span>
                <span aria-hidden="true" className="text-slate-300">·</span>
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('pricing-term-selector');
                    if (!el) return;
                    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
                  }}
                  className="font-display text-xs font-semibold text-emerald-700 transition-colors hover:text-emerald-900"
                >
                  Change above ↑
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="py-5">
          <Stepper
            label={pricingCopy.calculator.brokerLabel}
            value={brokerCount}
            min={1}
            max={5}
            onChange={setBrokerCount}
            help={pricingCopy.calculator.brokersHelp}
          />
        </div>

        <div className="py-5">
          <Stepper
            label={pricingCopy.calculator.quantityLabel}
            value={quantity}
            min={1}
            max={maxQuantity}
            onChange={(next) => setQuantity(Math.min(next, maxQuantity))}
            help={pricingCopy.calculator.quantityHelp}
          />
        </div>

        <div className="py-5">
          <label className="flex cursor-pointer items-start gap-3 text-sm font-medium text-slate-800">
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

          <div data-open={business} aria-hidden={!business} className="morph-expand">
            <div>
              <div className="grid gap-4 pt-4 sm:grid-cols-2">
                <Field
                  label={pricingCopy.calculator.businessNameLabel}
                  value={businessName}
                  onChange={(event) => setBusinessName(event.target.value)}
                  placeholder="Acme Trading LLP"
                  tabIndex={business ? 0 : -1}
                />
                <Field
                  label={pricingCopy.calculator.gstinLabel}
                  value={gstin}
                  onChange={(event) => setGstin(event.target.value.toUpperCase())}
                  placeholder="29ABCDE1234F1Z5"
                  maxLength={15}
                  tabIndex={business ? 0 : -1}
                />
              </div>
            </div>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-slate-500">
            <span className="font-semibold text-ink">{pricingCopy.exampleLabel}: </span>
            {pricingCopy.example}
          </p>
        </div>
      </div>

      {/* Right: Height-locked Obsidian Live Tax Invoice Console (zero layout jump on term switch) */}
      <TiltCard maxTilt={2.5} tone="dark" className="h-full w-full min-w-0">
        <div className="surface-dark relative flex h-full w-full min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-4 text-white sm:p-7 lg:h-[404px] lg:min-h-[404px]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
          />
          <div className="min-w-0 depth-layer-1">
            <div className="flex min-h-[24px] flex-wrap items-center justify-between gap-x-2 gap-y-1">
              <p className="font-display text-[11.5px] font-semibold uppercase tracking-[0.1em] text-emerald-400">
                {pricingCopy.calculator.totalLabel}
              </p>
              <span className="font-mono text-[11px] text-slate-300 num sm:min-w-[18ch] sm:text-right">
                {protocol.toUpperCase()} · {quantity} {quantity === 1 ? 'IP' : 'IPs'} · {brokerCount}{' '}
                {brokerCount === 1 ? 'broker' : 'brokers'}
              </span>
            </div>

            <div className="mt-3.5 flex min-h-[46px] flex-wrap items-baseline gap-2.5">
              <span className="font-mono text-[34px] font-semibold leading-none tracking-[-0.03em] text-white num sm:text-[42px]">
                {formatInr(quote.totalInr)}
              </span>
              <span className="text-xs font-medium text-slate-300">incl. GST</span>
            </div>
            <p className="mt-1.5 min-h-[20px] font-mono text-xs text-slate-300 num">
              {formatInr(quote.monthlyPerIpWithBrokersInr * quote.quantity)}{' '}
              {pricingCopy.calculator.perMonthLabel}
            </p>

            <dl className="mt-6 space-y-2.5 border-t border-white/10 pt-4 text-sm">
              <div className="flex min-h-[24px] items-center justify-between gap-3">
                <dt className="text-slate-300">Term</dt>
                <dd className="whitespace-nowrap text-right font-mono font-medium text-white num sm:min-w-[11ch]">
                  {months} {months === 1 ? 'month' : 'months'}
                </dd>
              </div>
              <div className="flex min-h-[24px] items-center justify-between gap-3">
                <dt className="text-slate-300">{pricingCopy.calculator.subtotalLabel}</dt>
                <dd className="whitespace-nowrap text-right font-mono font-medium text-white num sm:min-w-[11ch]">
                  {formatInr(quote.subtotalInr)}
                </dd>
              </div>
              <div className="flex min-h-[24px] items-center justify-between gap-3">
                <dt className="text-slate-300">{pricingCopy.calculator.gstLabel}</dt>
                <dd className="whitespace-nowrap text-right font-mono font-medium text-emerald-400 num sm:min-w-[11ch]">
                  + {formatInr(quote.gstInr)}
                </dd>
              </div>
              <div className="flex min-h-[40px] items-center justify-between gap-3 border-t border-white/10 pt-3 font-semibold text-white">
                <dt>{pricingCopy.calculator.totalLabel}</dt>
                <dd className="whitespace-nowrap text-right font-mono text-lg num sm:min-w-[11ch]">
                  {formatInr(quote.totalInr)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 depth-layer-1">
            <ButtonLink to={checkoutHref} variant="accent" full size="lg">
              {pricingCopy.calculator.continueCta}
            </ButtonLink>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}

/** Section 8: architectural 3D pricing stage, editorial rule strip, and interactive order studio. */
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
    <>
      <section
        id="pricing"
        className="bg-fintech-pricing bg-fintech-grid-light relative scroll-mt-[72px] overflow-hidden border-b border-slate-200/80 py-6 sm:scroll-mt-[84px] sm:py-10 lg:py-12"
      >
        <div
          aria-hidden="true"
          className="ambient-glow drift-aura -left-20 top-8 h-72 w-72 bg-emerald-400/18"
        />
        <div className="shell relative">
          <div className="space-y-3 border-b border-slate-200/80 pb-3.5 sm:space-y-3.5 sm:pb-4">
            {showHeading ? (
              <div className="max-w-2xl">
                <p className="eyebrow">{pricingCopy.eyebrow}</p>
                <h2 className="mt-1.5 h2">{pricingCopy.h2}</h2>
                <p className="mt-1.5 body">{pricingCopy.sub}</p>
              </div>
            ) : (
              <div className="max-w-2xl">
                <p className="font-display text-sm font-semibold text-ink">
                  Compare IPv4 and IPv6
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  Flip either plan card for a complete GST and broker-slot breakdown.
                </p>
              </div>
            )}
            <div id="pricing-term-selector" className="scroll-mt-[84px] border-t border-slate-200/70 pt-3 sm:scroll-mt-[96px] sm:pt-3.5">
              <TermSelector value={months} onChange={setMonths} align="start" />
            </div>
          </div>

          {/* Interactive 3D Tilt + Flip Plan Stage (sized to fit cleanly in one viewport) */}
          <Reveal className="reveal-stagger mt-4 grid grid-cols-1 items-stretch gap-4 sm:mt-5 sm:gap-5 md:grid-cols-2 lg:gap-6">
            <PlanCard protocol="ipv4" months={months} highlighted={highlighted} />
            <PlanCard protocol="ipv6" months={months} highlighted={highlighted} />
          </Reveal>

          {/* Architectural Editorial Rule Strip */}
          <Reveal
            delay={60}
            className="mt-7 grid items-stretch divide-y divide-slate-200/90 border-y border-slate-200/90 md:grid-cols-3 md:divide-x md:divide-y-0"
          >
            <div className="flex items-start gap-3 py-4 md:pr-6">
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-emerald-50 text-emerald-700" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="7" width="6" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
                  <path d="M9 12h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  <rect x="15" y="7" width="6" height="10" rx="1.5" fill="#D1FAE5" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="font-display text-[14.5px] font-semibold text-ink">1 IP = 1 broker included</p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-slate-600">
                  Every static IP covers your first registered broker at no extra fee.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-4 md:px-6">
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-ink" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                  <path d="M7 7h10m0 0-2.5-2.5M17 7l-2.5 2.5M17 17H7m0 0 2.5-2.5M7 17l2.5 2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="font-display text-[14.5px] font-semibold text-ink">+₹50 extra or switch broker</p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-slate-600">
                  ₹50/month per extra broker on the same IP, or ₹50 per broker change.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 py-4 md:pl-6">
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-sky-50 text-sky-800" aria-hidden="true">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none">
                  <path d="M12 3 19 6v5c0 4.5-3 7.8-7 9.5C8 18.8 5 15.5 5 11V6l7-3Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
                  <path d="m9.5 12 1.8 1.8 3.5-3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="font-display text-[14.5px] font-semibold text-ink">Up to 5 IPs personal · +GST</p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-slate-600">
                  Add GST/business details for more than 5 IPs. Non-refundable once issued.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Soft Sky Atmospheric Studio Section for Interactive Order Configurator */}
      <section className="bg-fintech-sky border-b border-slate-200/80 py-12 sm:py-16">
        <div className="shell">
          <Reveal>
            <OrderCalculator months={months} />
          </Reveal>

          <div className="mt-8 grid gap-6 border-t border-slate-200/80 pt-5 text-[13.5px] leading-relaxed text-slate-500 sm:grid-cols-2 sm:gap-10">
            <p>{pricingCopy.moreBrokers}</p>
            <p>{pricingCopy.smallPrint}</p>
          </div>
        </div>
      </section>
    </>
  );
}