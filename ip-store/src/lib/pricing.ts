import { pricingConfig, getPlan, getTerm } from '@/config/pricing';
import type { Quote, QuoteInput } from '@/types';

/**
 * Pure pricing engine. Used by the pricing calculator, the checkout summary
 * and the mock API alike, so a displayed total can never disagree with an
 * order total.
 *
 * Rules (document section 8):
 *  - IPv4 ₹350/month, IPv6 ₹150/month, both before GST.
 *  - One broker is included with every IP; each extra broker is ₹50/month.
 *  - Term discounts apply to the monthly price (none configured yet).
 *  - 18% GST is added on top.
 *  - Worked example from the copy deck: 1 IPv4 + 3 brokers = ₹450/month + GST.
 */
export function calculateQuote(input: QuoteInput): Quote {
  const plan = getPlan(input.protocol);
  const term = getTerm(input.months);
  const quantity = Math.max(1, Math.trunc(input.quantity));
  const extraBrokers = Math.max(0, Math.trunc(input.extraBrokers));

  const monthlyPerIpInr = round2(plan.monthlyInr * (1 - term.discountPercent / 100));
  const monthlyPerIpWithBrokersInr = round2(
    monthlyPerIpInr + extraBrokers * pricingConfig.extraBrokerMonthlyInr,
  );

  const subtotalInr = round2(monthlyPerIpWithBrokersInr * quantity * input.months);
  const gstInr = round2((subtotalInr * pricingConfig.gstPercent) / 100);
  const totalInr = round2(subtotalInr + gstInr);

  return {
    protocol: plan.id,
    planName: plan.name,
    months: input.months,
    quantity,
    extraBrokers,
    monthlyPerIpInr,
    monthlyPerIpWithBrokersInr,
    discountPercent: term.discountPercent,
    subtotalInr,
    gstPercent: pricingConfig.gstPercent,
    gstInr,
    totalInr,
  };
}

/** ₹1,234 — no paise, Indian digit grouping. */
export function formatInr(value: number): string {
  return `${pricingConfig.currencySymbol}${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
  }).format(value)}`;
}

/** "₹350" / "₹1,234.50" with the currency code for invoices. */
export function formatInrWithCode(value: number): string {
  return `${formatInr(value)} ${pricingConfig.currency}`;
}

export function round2(value: number): number {
  return Math.round(value * 100) / 100;
}
