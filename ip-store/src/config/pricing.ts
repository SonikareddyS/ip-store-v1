import type { IpProtocol, PricingPlan, TermMonths, TermOption } from '@/types';

/**
 * Every commercial number the site shows lives here.
 *
 * Source: "IP Site content.docx", section 8 (Pricing) and section 9 (Compare).
 * Nothing in a component may hard-code a rupee figure.
 */
export const pricingConfig = {
  currency: 'INR',
  currencySymbol: '₹',
  gstPercent: 18,
  /** Personal accounts can hold up to 5 IPs; more needs GST / business details. */
  personalIpLimit: 5,
  /** One broker is included with every IP. */
  includedBrokers: 1,
  /** Each additional broker on the same IP. */
  extraBrokerMonthlyInr: 50,
  /** Switching brokers. */
  brokerSwitchFeeInr: 50,
  /** Days before expiry that the dashboard shows the "Expiring soon" badge. */
  expiringSoonDays: 7,
  /** Grace window after expiry in which the same IP can still be renewed. */
  graceDays: 3,
  /** Reminder schedule from the reliability page: 7, 3 and 1 day before expiry. */
  reminderDaysBeforeExpiry: [7, 3, 1],
} as const;

/**
 * Term selector. `discountPercent: 0` means no discount is set yet, so the
 * "[Save x%]" badge from the copy deck stays hidden (see `SaveBadge`).
 */
export const terms: TermOption[] = [
  { months: 1, label: '1 month', discountPercent: 0 },
  { months: 3, label: '3 months', discountPercent: 0 },
  { months: 6, label: '6 months', discountPercent: 0 },
  { months: 12, label: '12 months', discountPercent: 0 },
];

export const defaultTermMonths: TermMonths = 1;

const sharedFeatures = ['Used only by you', '1 broker included', 'Ready in minutes', 'GST invoice'];

export const plans: PricingPlan[] = [
  {
    id: 'ipv4',
    name: 'IPv4 static IP',
    monthlyInr: 350,
    tagline: 'The standard choice. Pick this if you’re not sure.',
    features: sharedFeatures,
    cta: 'Get IPv4',
    variant: 'standard',
  },
  {
    id: 'ipv6',
    name: 'IPv6 static IP',
    monthlyInr: 150,
    tagline: 'Costs less. Pick this if your broker supports IPv6.',
    features: sharedFeatures,
    cta: 'Get IPv6',
    variant: 'mint',
  },
];

export function getPlan(protocol: IpProtocol): PricingPlan {
  const plan = plans.find((p) => p.id === protocol);
  if (!plan) throw new Error(`Unknown plan: ${protocol}`);
  return plan;
}

export function getTerm(months: TermMonths): TermOption {
  const term = terms.find((t) => t.months === months);
  if (!term) throw new Error(`Unknown term: ${months}`);
  return term;
}
