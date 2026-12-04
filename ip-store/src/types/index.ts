/**
 * Domain types for the IP Store frontend.
 *
 * These interfaces are the contract between UI components and the service
 * layer. Nothing in `components/` or `pages/` should import mock data or
 * `fetch` directly — only these shapes.
 */

/* ------------------------------------------------------------------ */
/* Catalogue                                                          */
/* ------------------------------------------------------------------ */

export type IpProtocol = 'ipv4' | 'ipv6';

export type TermMonths = 1 | 3 | 6 | 12;

export interface Broker {
  id: string;
  name: string;
  /**
   * Protocols the broker accepts a registered IP on. `null` means the copy
   * deck does not state it yet — the UI then omits the protocol sentence
   * rather than guessing.
   */
  protocols: IpProtocol[] | null;
  /** Path to the broker's registration guide on this site. */
  guidePath: string;
}

export type BrokerLookupResult =
  | { found: true; query: string; broker: Broker }
  | { found: false; query: string };

export interface PricingPlan {
  id: IpProtocol;
  name: string;
  /** Rupees per month, before GST. */
  monthlyInr: number;
  tagline: string;
  features: string[];
  cta: string;
  variant: 'standard' | 'mint';
}

export interface TermOption {
  months: TermMonths;
  label: string;
  /** Percent off the monthly price for this term. 0 hides the badge. */
  discountPercent: number;
}

/* ------------------------------------------------------------------ */
/* Pricing                                                            */
/* ------------------------------------------------------------------ */

export interface QuoteInput {
  protocol: IpProtocol;
  months: TermMonths;
  /** Number of IPs in this order. */
  quantity: number;
  /** Extra brokers beyond the one included with each IP. */
  extraBrokers: number;
}

export interface Quote {
  protocol: IpProtocol;
  planName: string;
  months: TermMonths;
  quantity: number;
  extraBrokers: number;
  /** Per-IP monthly price before GST, after any term discount. */
  monthlyPerIpInr: number;
  /** Plan + extra brokers, one IP, one month. */
  monthlyPerIpWithBrokersInr: number;
  discountPercent: number;
  subtotalInr: number;
  gstPercent: number;
  gstInr: number;
  totalInr: number;
}

/* ------------------------------------------------------------------ */
/* Accounts                                                           */
/* ------------------------------------------------------------------ */

export type AuthProvider = 'google' | 'email';

export interface User {
  id: string;
  name: string;
  email: string;
  provider: AuthProvider;
  businessName?: string;
  gstin?: string;
}

export interface Session {
  token: string;
  user: User;
  issuedAt: string;
}

/* ------------------------------------------------------------------ */
/* Orders and IPs                                                     */
/* ------------------------------------------------------------------ */

export type PaymentMethod = 'upi' | 'card' | 'netbanking';

export interface OrderConfig {
  protocol: IpProtocol;
  months: TermMonths;
  quantity: number;
  primaryBrokerId: string;
  extraBrokerIds: string[];
  /** Business / GST details lift the 5-IP personal cap. */
  businessName?: string;
  gstin?: string;
}

export interface ProxyCredential {
  host: string;
  port: number;
  username: string;
  password: string;
}

export type SubscriptionStatus = 'active' | 'expiring' | 'grace' | 'expired';

export interface Subscription {
  id: string;
  ip: string;
  protocol: IpProtocol;
  planName: string;
  brokerIds: string[];
  createdAt: string;
  expiresAt: string;
  /** Three days after expiry, during which the same IP can still be renewed. */
  graceEndsAt: string;
  status: SubscriptionStatus;
  credential: ProxyCredential;
}

export interface Order {
  id: string;
  reference: string;
  createdAt: string;
  status: 'paid';
  paymentMethod: PaymentMethod;
  quote: Quote;
  config: OrderConfig;
  subscriptions: Subscription[];
}

export interface Invoice {
  id: string;
  number: string;
  issuedAt: string;
  subscriptionId: string;
  periodStart: string;
  periodEnd: string;
  amountInr: number;
  gstInr: number;
  totalInr: number;
}

/* ------------------------------------------------------------------ */
/* Audit trail                                                        */
/* ------------------------------------------------------------------ */

export type AuditEventType =
  | 'credential.reveal'
  | 'credential.copy'
  | 'broker.add'
  | 'broker.switch'
  | 'renewal.bulk'
  | 'invoice.download';

export interface AuditEvent {
  id: string;
  type: AuditEventType;
  subscriptionId?: string;
  actorEmail: string;
  at: string;
  detail?: string;
}

/* ------------------------------------------------------------------ */
/* Transport                                                          */
/* ------------------------------------------------------------------ */

export type HttpMethod = 'GET' | 'POST' | 'PATCH' | 'DELETE';

export interface ApiRequest {
  method: HttpMethod;
  /** Path relative to the API root, e.g. `/brokers`. */
  path: string;
  body?: unknown;
  query?: Record<string, string | number | boolean | undefined>;
}

export interface ApiAdapter {
  request<T>(req: ApiRequest): Promise<T>;
}

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;

  constructor(message: string, status = 400, code = 'bad_request') {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
  }
}
