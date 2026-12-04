# API contract

Every screen reads data through `services/api/*.ts`, which call `apiClient`
(`services/api/client.ts`). `apiClient` is one of two adapters:

| `VITE_API_MODE` | Adapter | Where the data comes from |
| --- | --- | --- |
| `mock` (default) | `services/mock/handlers.ts` | Local store in `localStorage`, seeded with sample IPs |
| `live` | `services/api/httpAdapter.ts` | `VITE_API_BASE_URL`, JSON over HTTPS, bearer token |

Both adapters answer the same paths, so going live is a `.env` change. No
component imports a mock or calls `fetch`.

## Endpoints

| Method | Path | Request | Response |
| --- | --- | --- | --- |
| GET | `/auth/session` | — | `Session \| null` |
| POST | `/auth/session` | `{ provider: 'google' \| 'email', name?, email? }` | `Session` |
| DELETE | `/auth/session` | — | `{ ok: true }` |
| GET | `/brokers` | — | `Broker[]` |
| GET | `/brokers/lookup` | `?q=zerodha` | `{ query, broker: Broker \| null }` |
| POST | `/brokers/requests` | `{ brokerName, email }` | `{ id, brokerName, email, createdAt }` |
| GET | `/pricing/quote` | `?protocol=ipv4&months=1&quantity=1&extraBrokers=2` | `Quote` |
| POST | `/orders` | `{ config: OrderConfig, quote: Quote, paymentMethod }` | `Order` |
| GET | `/subscriptions` | — | `Subscription[]` |
| POST | `/subscriptions/:id/renew` | `{ months }` | `Subscription` |
| POST | `/subscriptions/renew` | `{ ids: string[], months }` | `{ subscriptions: Subscription[] }` |
| POST | `/subscriptions/:id/brokers` | `{ brokerId, mode: 'add' \| 'switch' }` | `Subscription` |
| GET | `/subscriptions/:id/invoice` | — | `Invoice` |
| POST | `/audit/events` | `{ type, subscriptionId?, detail? }` | `AuditEvent` |

All request and response types live in `src/types/index.ts`.

## Rules the backend must keep

1. **Pricing is server-authoritative.** `POST /orders` must recompute the total;
   `quote` from the client is a display value. The shared engine in
   `src/lib/pricing.ts` is the reference implementation: IPv4 ₹350/month,
   IPv6 ₹150/month, one broker included, ₹50/month per extra broker, 18% GST.
2. **Credentials are issued once.** `POST /orders` returns `subscriptions[].credential`
   with the plaintext password exactly once. Later reads must return the hash
   only, which is why the dashboard re-reveals through `auditService`.
3. **Every reveal is logged.** `POST /audit/events` with `credential.reveal`
   must be written before the password leaves the server.
4. **The 5-IP cap is enforced server-side** for accounts without GST details or
   a business name (`pricingConfig.personalIpLimit`).

## Payments

`orderService.createOrder` is called after a payment succeeds. Wire a PSP by
adding a `payments` adapter that creates the payment intent and calls
`createOrder` from its webhook-confirmed callback; the checkout UI already
renders `UPI`, `Card` and `Net banking`.
