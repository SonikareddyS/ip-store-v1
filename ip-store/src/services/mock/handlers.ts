import { ApiError, type ApiRequest, type AuditEvent, type Invoice, type Order, type Session, type Subscription } from '@/types';
import { calculateQuote } from '@/lib/pricing';
import { brokers, findBrokerById, findBrokerByName } from '@/config/brokers';
import { pricingConfig } from '@/config/pricing';
import {
  addMonths,
  deriveStatus,
  isoNow,
  loadState,
  newId,
  randomIpv4,
  randomIpv6,
  randomPassword,
  saveState,
  seedSubscriptions,
  toIso,
  withDerivedStatus,
  type MockState,
} from '@/services/mock/db';
import type { OrderConfig, PaymentMethod, Quote, TermMonths } from '@/types';

/**
 * The mock "server". Paths and payloads mirror the REST contract in
 * `services/api/README` so the live adapter can serve the same calls.
 */

const delay = (ms = 220) => new Promise((resolve) => setTimeout(resolve, ms));

function requireSession(state: MockState): Session {
  if (!state.session) throw new ApiError('Sign in to continue.', 401, 'unauthenticated');
  return state.session;
}

function numberParam(value: unknown, fallback: number): number {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}

function subscriptionOrThrow(state: MockState, id: string): Subscription {
  const found = state.subscriptions.find((s) => s.id === id);
  if (!found) throw new ApiError('That IP was not found.', 404, 'not_found');
  return found;
}

function makeInvoice(state: MockState, subscription: Subscription, quote: Quote): Invoice {
  const seq = String(state.invoices.length + 1).padStart(4, '0');
  const issuedAt = isoNow();
  return {
    id: newId('inv'),
    number: `IPS/GST/${new Date().getFullYear()}/${seq}`,
    issuedAt,
    subscriptionId: subscription.id,
    periodStart: issuedAt,
    periodEnd: subscription.expiresAt,
    amountInr: quote.subtotalInr,
    gstInr: quote.gstInr,
    totalInr: quote.totalInr,
  };
}

function buildSubscriptions(config: OrderConfig, quote: Quote, count: number): Subscription[] {
  const now = new Date();
  const brokerIds = [config.primaryBrokerId, ...config.extraBrokerIds];
  return Array.from({ length: count }, () => {
    const expires = addMonths(now, config.months);
    const isV6 = config.protocol === 'ipv6';
    return {
      id: newId('sub'),
      ip: isV6 ? randomIpv6() : randomIpv4(),
      protocol: config.protocol,
      planName: quote.planName,
      brokerIds,
      createdAt: toIso(now),
      expiresAt: toIso(expires),
      graceEndsAt: toIso(new Date(expires.getTime() + pricingConfig.graceDays * 86_400_000)),
      status: 'active',
      credential: {
        host: 'proxy.ipstore.example',
        port: isV6 ? 8081 : 8080,
        username: `ipstore_${newId('u').slice(2, 8)}`,
        password: randomPassword(),
      },
    } satisfies Subscription;
  });
}

export async function handleMockRequest<T>(req: ApiRequest): Promise<T> {
  await delay();
  const state = loadState();
  const { method, path, body, query } = req;
  const payload = (body ?? {}) as Record<string, unknown>;

  /* -------------------------------------------------- auth */
  if (method === 'GET' && path === '/auth/session') {
    return state.session as unknown as T;
  }

  if (method === 'POST' && path === '/auth/session') {
    const provider = (payload.provider as 'google' | 'email') ?? 'email';
    const email = String(payload.email ?? '').trim().toLowerCase();
    const name = String(payload.name ?? '').trim() || email.split('@')[0];
    if (!email.includes('@')) throw new ApiError('Enter a valid email address.', 422, 'invalid_email');

    const session: Session = {
      token: `mock_${newId('tok')}`,
      issuedAt: isoNow(),
      user: { id: newId('usr'), name, email, provider },
    };
    const isNewUser = state.subscriptions.length === 0;
    const next: MockState = {
      ...state,
      session,
      subscriptions: isNewUser ? seedSubscriptions(email) : state.subscriptions,
    };
    saveState(next);
    return session as unknown as T;
  }

  if (method === 'DELETE' && path === '/auth/session') {
    saveState({ ...state, session: null });
    return { ok: true } as unknown as T;
  }

  /* -------------------------------------------------- brokers */
  if (method === 'GET' && path === '/brokers') {
    return brokers as unknown as T;
  }

  if (method === 'GET' && path === '/brokers/lookup') {
    const q = String(query?.q ?? '');
    const broker = findBrokerByName(q);
    return { query: q, broker: broker ?? null } as unknown as T;
  }

  if (method === 'POST' && path === '/brokers/requests') {
    const brokerName = String(payload.brokerName ?? '').trim();
    const email = String(payload.email ?? '').trim();
    if (!brokerName) throw new ApiError('Enter your broker’s name.', 422, 'invalid_broker');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new ApiError('Enter a valid email address.', 422, 'invalid_email');
    }
    const request = { id: newId('brq'), brokerName, email, createdAt: isoNow() };
    saveState({ ...state, brokerRequests: [...state.brokerRequests, request] });
    return request as unknown as T;
  }

  /* -------------------------------------------------- pricing */
  if (method === 'GET' && path === '/pricing/quote') {
    const quote = calculateQuote({
      protocol: (query?.protocol as 'ipv4' | 'ipv6') ?? 'ipv4',
      months: numberParam(query?.months, 1) as TermMonths,
      quantity: numberParam(query?.quantity, 1),
      extraBrokers: numberParam(query?.extraBrokers, 0),
    });
    return quote as unknown as T;
  }

  /* -------------------------------------------------- orders */
  if (method === 'POST' && path === '/orders') {
    const session = requireSession(state);
    const config = payload.config as OrderConfig;
    const quote = payload.quote as Quote;
    const paymentMethod = (payload.paymentMethod as PaymentMethod) ?? 'upi';
    if (!config?.primaryBrokerId) throw new ApiError('Choose your primary broker.', 422, 'invalid_config');

    const subscriptions = buildSubscriptions(config, quote, quote.quantity).map(withDerivedStatus);
    const order: Order = {
      id: newId('ord'),
      reference: `IPS-${new Date().getFullYear()}-${String(state.orders.length + 1).padStart(4, '0')}`,
      createdAt: isoNow(),
      status: 'paid',
      paymentMethod,
      quote,
      config,
      subscriptions,
    };

    const invoices = subscriptions.map((subscription) => makeInvoice(state, subscription, quote));
    saveState({
      ...state,
      orders: [order, ...state.orders],
      subscriptions: [...subscriptions, ...state.subscriptions],
      invoices: [...invoices, ...state.invoices],
      audit: [
        {
          id: newId('aud'),
          type: 'credential.reveal',
          actorEmail: session.user.email,
          at: isoNow(),
          detail: `Credentials issued for order ${order.reference}`,
        },
        ...state.audit,
      ],
    });
    return order as unknown as T;
  }

  /* -------------------------------------------------- subscriptions */
  if (method === 'GET' && path === '/subscriptions') {
    requireSession(state);
    return state.subscriptions.map(withDerivedStatus) as unknown as T;
  }

  const brokerChange = path.match(/^\/subscriptions\/([^/]+)\/brokers$/);
  if (method === 'POST' && brokerChange) {
    const session = requireSession(state);
    const id = brokerChange[1];
    const subscription = subscriptionOrThrow(state, id);
    const brokerId = String(payload.brokerId ?? '');
    const mode = payload.mode === 'switch' ? 'switch' : 'add';
    if (!findBrokerById(brokerId)) throw new ApiError('Choose a broker.', 422, 'invalid_broker');

    const brokerIds =
      mode === 'switch'
        ? [brokerId, ...subscription.brokerIds.slice(1)]
        : subscription.brokerIds.includes(brokerId)
          ? subscription.brokerIds
          : [...subscription.brokerIds, brokerId];

    const updated = withDerivedStatus({ ...subscription, brokerIds });
    saveState({
      ...state,
      subscriptions: state.subscriptions.map((s) => (s.id === id ? updated : s)),
      audit: [
        {
          id: newId('aud'),
          type: mode === 'switch' ? 'broker.switch' : 'broker.add',
          subscriptionId: id,
          actorEmail: session.user.email,
          at: isoNow(),
          detail: `${mode === 'switch' ? 'Switched to' : 'Added'} ${findBrokerById(brokerId)?.name}`,
        },
        ...state.audit,
      ],
    });
    return updated as unknown as T;
  }

  const renewOne = path.match(/^\/subscriptions\/([^/]+)\/renew$/);
  if (method === 'POST' && renewOne) {
    requireSession(state);
    const subscription = subscriptionOrThrow(state, renewOne[1]);
    const months = numberParam(payload.months, 1) as TermMonths;
    const base = new Date(subscription.expiresAt) > new Date() ? new Date(subscription.expiresAt) : new Date();
    const expires = addMonths(base, months);
    const updated = withDerivedStatus({
      ...subscription,
      expiresAt: toIso(expires),
      graceEndsAt: toIso(new Date(expires.getTime() + pricingConfig.graceDays * 86_400_000)),
    });
    saveState({
      ...state,
      subscriptions: state.subscriptions.map((s) => (s.id === updated.id ? updated : s)),
    });
    return updated as unknown as T;
  }

  if (method === 'POST' && path === '/subscriptions/renew') {
    const session = requireSession(state);
    const ids = (payload.ids as string[]) ?? [];
    const months = numberParam(payload.months, 1) as TermMonths;
    if (ids.length === 0) throw new ApiError('Select at least one IP.', 422, 'invalid_selection');

    const updated = state.subscriptions.map((subscription) => {
      if (!ids.includes(subscription.id)) return withDerivedStatus(subscription);
      const base = new Date(subscription.expiresAt) > new Date() ? new Date(subscription.expiresAt) : new Date();
      const expires = addMonths(base, months);
      return withDerivedStatus({
        ...subscription,
        expiresAt: toIso(expires),
        graceEndsAt: toIso(new Date(expires.getTime() + pricingConfig.graceDays * 86_400_000)),
      });
    });

    saveState({
      ...state,
      subscriptions: updated,
      audit: [
        {
          id: newId('aud'),
          type: 'renewal.bulk',
          actorEmail: session.user.email,
          at: isoNow(),
          detail: `Renewed ${ids.length} IP(s) by ${months} month(s)`,
        },
        ...state.audit,
      ],
    });
    return { subscriptions: updated.filter((s) => ids.includes(s.id)) } as unknown as T;
  }

  const invoicePath = path.match(/^\/subscriptions\/([^/]+)\/invoice$/);
  if (method === 'GET' && invoicePath) {
    requireSession(state);
    const id = invoicePath[1];
    subscriptionOrThrow(state, id);
    const invoice =
      state.invoices.find((inv) => inv.subscriptionId === id) ??
      (() => {
        const subscription = subscriptionOrThrow(state, id);
        const plan = subscription.protocol === 'ipv6' ? 150 : 350;
        const subtotal = plan;
        const gst = Math.round(subtotal * pricingConfig.gstPercent) / 100;
        const fresh: Invoice = {
          id: newId('inv'),
          number: `IPS/GST/${new Date().getFullYear()}/${String(state.invoices.length + 1).padStart(4, '0')}`,
          issuedAt: isoNow(),
          subscriptionId: id,
          periodStart: subscription.createdAt,
          periodEnd: subscription.expiresAt,
          amountInr: subtotal,
          gstInr: gst,
          totalInr: subtotal + gst,
        };
        saveState({ ...state, invoices: [fresh, ...state.invoices] });
        return fresh;
      })();

    const session = requireSession(state);
    saveState({
      ...loadState(),
      audit: [
        {
          id: newId('aud'),
          type: 'invoice.download',
          subscriptionId: id,
          actorEmail: session.user.email,
          at: isoNow(),
        },
        ...loadState().audit,
      ],
    });
    return invoice as unknown as T;
  }

  /* -------------------------------------------------- audit */
  if (method === 'POST' && path === '/audit/events') {
    const session = state.session;
    const event: AuditEvent = {
      id: newId('aud'),
      type: (payload.type as AuditEvent['type']) ?? 'credential.reveal',
      subscriptionId: payload.subscriptionId as string | undefined,
      actorEmail: session?.user.email ?? 'anonymous',
      at: isoNow(),
      detail: payload.detail as string | undefined,
    };
    saveState({ ...state, audit: [event, ...state.audit] });
    return event as unknown as T;
  }

  throw new ApiError(`No mock handler for ${method} ${path}`, 404, 'no_handler');
}

export { deriveStatus };
