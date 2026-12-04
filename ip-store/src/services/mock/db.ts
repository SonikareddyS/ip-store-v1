import type {
  AuditEvent,
  Invoice,
  Order,
  Session,
  Subscription,
  SubscriptionStatus,
} from '@/types';
import { pricingConfig } from '@/config/pricing';

/**
 * Local, typed store behind the mock adapter.
 *
 * It exists so the UI can be built and demonstrated without a backend. It is
 * never imported by a component: only `services/mock/handlers.ts` touches it.
 */

export interface BrokerRequest {
  id: string;
  brokerName: string;
  email: string;
  createdAt: string;
}

export interface MockState {
  session: Session | null;
  subscriptions: Subscription[];
  orders: Order[];
  invoices: Invoice[];
  audit: AuditEvent[];
  brokerRequests: BrokerRequest[];
}

const STORAGE_KEY = 'ipstore.mock.v1';

const emptyState: MockState = {
  session: null,
  subscriptions: [],
  orders: [],
  invoices: [],
  audit: [],
  brokerRequests: [],
};

let memoryState: MockState | null = null;

function readStorage(): MockState | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return { ...emptyState, ...(JSON.parse(raw) as MockState) };
  } catch {
    return null;
  }
}

export function loadState(): MockState {
  if (memoryState) return memoryState;
  memoryState = readStorage() ?? { ...emptyState };
  return memoryState;
}

export function saveState(next: MockState): void {
  memoryState = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    /* storage can be unavailable in private mode; memory state still works */
  }
}

export function resetState(): void {
  memoryState = { ...emptyState };
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    /* ignore */
  }
}

/* ------------------------------------------------------------------ */
/* Helpers                                                            */
/* ------------------------------------------------------------------ */

export function newId(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 10)}`;
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function addMonths(date: Date, months: number): Date {
  const next = new Date(date);
  next.setMonth(next.getMonth() + months);
  return next;
}

export function toIso(date: Date): string {
  return date.toISOString();
}

export function isoNow(): string {
  return new Date().toISOString();
}

/** Status is always derived from dates so it can never drift. */
export function deriveStatus(subscription: Subscription, now = new Date()): SubscriptionStatus {
  const expires = new Date(subscription.expiresAt);
  const graceEnds = new Date(subscription.graceEndsAt);
  if (now > graceEnds) return 'expired';
  if (now > expires) return 'grace';
  const daysLeft = (expires.getTime() - now.getTime()) / 86_400_000;
  if (daysLeft <= pricingConfig.expiringSoonDays) return 'expiring';
  return 'active';
}

export function withDerivedStatus(subscription: Subscription): Subscription {
  return { ...subscription, status: deriveStatus(subscription) };
}

export function randomPassword(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';
  let out = '';
  for (let i = 0; i < 16; i += 1) out += alphabet[Math.floor(Math.random() * alphabet.length)];
  return out;
}

export function randomIpv4(): string {
  return `103.${rand(20, 250)}.${rand(1, 254)}.${rand(2, 250)}`;
}

export function randomIpv6(): string {
  const block = () => Math.random().toString(16).slice(2, 6).padEnd(4, '0');
  return `2401:4900:${block()}:${block()}::${rand(10, 99)}`;
}

function rand(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Sample rows served by the mock adapter only. */
export function seedSubscriptions(userEmail: string): Subscription[] {
  const now = new Date();
  const make = (
    id: string,
    ip: string,
    protocol: Subscription['protocol'],
    planName: string,
    brokers: string[],
    expiresInDays: number,
    createdDaysAgo: number,
  ): Subscription => {
    const expires = addDays(now, expiresInDays);
    return {
      id,
      ip,
      protocol,
      planName,
      brokerIds: brokers,
      createdAt: toIso(addDays(now, -createdDaysAgo)),
      expiresAt: toIso(expires),
      graceEndsAt: toIso(addDays(expires, pricingConfig.graceDays)),
      status: 'active',
      credential: {
        host: 'proxy.ipstore.example',
        port: protocol === 'ipv4' ? 8080 : 8081,
        username: `ipstore_${userEmail.split('@')[0].slice(0, 8)}`,
        password: randomPassword(),
      },
    };
  };

  return [
    make('sub_demo_1', '103.87.14.22', 'ipv4', 'IPv4 static IP', ['zerodha', 'upstox'], 2, 363),
    make('sub_demo_2', '103.87.14.23', 'ipv4', 'IPv4 static IP', ['zerodha'], 45, 320),
    make('sub_demo_3', '2401:4900:1a2b:9f01::42', 'ipv6', 'IPv6 static IP', ['zerodha'], -1, 29),
    make('sub_demo_4', '103.87.14.24', 'ipv4', 'IPv4 static IP', ['dhan'], -6, 24),
  ].map(withDerivedStatus);
}
