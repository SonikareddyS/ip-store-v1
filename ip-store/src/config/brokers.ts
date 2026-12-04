import type { Broker } from '@/types';

/**
 * Supported brokers — the names listed in the copy deck (section 3):
 * "Works with Zerodha, Upstox, Angel One, Dhan, Fyers, Kotak Neo, Groww and more".
 *
 * Only Zerodha's protocol support is stated in the document ("Zerodha is
 * supported on IPv4 and IPv6"), so every other broker carries `protocols: null`
 * until the support matrix is supplied. The UI omits the protocol sentence in
 * that case instead of inventing one.
 */
export const brokers: Broker[] = [
  { id: 'zerodha', name: 'Zerodha', protocols: ['ipv4', 'ipv6'], guidePath: '/setup-guides/zerodha' },
  { id: 'upstox', name: 'Upstox', protocols: null, guidePath: '/setup-guides/upstox' },
  { id: 'angel-one', name: 'Angel One', protocols: null, guidePath: '/setup-guides/angel-one' },
  { id: 'dhan', name: 'Dhan', protocols: null, guidePath: '/setup-guides/dhan' },
  { id: 'fyers', name: 'Fyers', protocols: null, guidePath: '/setup-guides/fyers' },
  { id: 'kotak-neo', name: 'Kotak Neo', protocols: null, guidePath: '/setup-guides/kotak-neo' },
  { id: 'groww', name: 'Groww', protocols: null, guidePath: '/setup-guides/groww' },
];

export function findBrokerByName(query: string): Broker | undefined {
  const needle = query.trim().toLowerCase();
  if (!needle) return undefined;
  return (
    brokers.find(
      (b) => b.name.toLowerCase() === needle || b.id.replace(/-/g, ' ').toLowerCase() === needle,
    ) ??
    brokers.find(
      (b) =>
        b.name.toLowerCase().startsWith(needle) ||
        b.id.replace(/-/g, ' ').toLowerCase().startsWith(needle),
    ) ??
    (needle.length >= 3
      ? brokers.find((b) => b.name.toLowerCase().includes(needle))
      : undefined)
  );
}

export function findBrokerById(id: string): Broker | undefined {
  return brokers.find((b) => b.id === id);
}

export function brokerName(id: string): string {
  return findBrokerById(id)?.name ?? id;
}
