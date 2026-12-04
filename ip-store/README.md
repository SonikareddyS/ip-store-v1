# IP Store — frontend (v1.2)

Production-ready React frontend for IP Store: static IPs for broker API trading in India.
Every word, price, route and rule on the site comes from `IP Site content.docx`. No invented
claims, testimonials, wallet/coupon/referral rewards or metrics.

## Stack

- **React 18 + TypeScript (strict)** — Vite build, `tsc --noEmit` clean
- **Tailwind CSS** with a token layer (`tailwind.config.js`, `src/index.css`)
- **React Router 6** — SPA routing, parameterised routes, hash anchors, scroll management
- No runtime UI dependencies beyond React and the router

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve the build
```

A production build ships in `dist/`. Any static host needs an SPA fallback to `index.html`
(Netlify `/* /index.html 200`, Vercel rewrite, Nginx `try_files $uri /index.html`, S3 error
document) so deep links such as `/brokers/zerodha` resolve.

## Routes (all client-side)

| Route | Page |
| --- | --- |
| `/` | Homepage, sections 2–12 |
| `/sebi-static-ip-rule` | SEBI rule explainer |
| `/compare` | Three-way comparison |
| `/reliability-and-security` | Five failures, seven guarantees |
| `/pricing` · `/pricing/:term` | Pricing; `:term` = `1` \| `3` \| `6` \| `12`, shareable |
| `/brokers` · `/brokers/:brokerId` | Broker search; per-broker detail from the catalogue |
| `/setup-guides` · `/setup-guides/:brokerId` | Setup steps; per-broker guide, param highlights it |
| `/help` | All questions |
| `/get-ip` · `/get-ip/:protocol` | Checkout; `:protocol` = `ipv4` \| `ipv6`, shareable |
| `/login`, `/dashboard` | Account and IP management |
| `*` | 404 (also shown for unknown `:brokerId`) |

Parameterised routes are data-driven from `src/config/brokers.ts` and `src/config/pricing.ts`, so
adding a broker or a term needs no new page. Changing the term on `/pricing` rewrites the URL;
changing the protocol on checkout rewrites `/get-ip/:protocol`. Navigation never reloads the
document.

## Typography

The document sets **no font family, size or colour** — every paragraph is `Normal`, with bold
labels (`H1:`, `H2:`, `Eyebrow:`, `Sub:`, `Label:`, `Small print:`). The build therefore mirrors the
deck's *hierarchy*, not a guessed typeface, and keeps it in one place (`src/index.css`):

| Role | Where the deck uses it | Implementation |
| --- | --- | --- |
| `.eyebrow` | "Eyebrow:" | 11px, 600, 0.18em tracking, uppercase, green |
| `.h1` | "H1:" | `clamp(1.9rem → 3.25rem)`, 600, −0.03em |
| `.h2` | "H2:" | `clamp(1.45rem → 2.15rem)`, 600, −0.02em |
| `.h3` / `.h4` | card and step titles | 16.5px / 14.5px, 600 |
| `.label` | "Label:" | 12.5px, 600 |
| `.body-lg` / `.body` / `.body-sm` | "Sub:" and body copy | 15.5 / 14.5 / 13.5px, 1.65 line-height |
| `.small` / `.footnote` | "Small print:", footnotes | 12.5 / 12px |

Every heading, paragraph and footnote uses one of these roles — no ad-hoc sizes are left in
components. Headings are fluid (`clamp`), so they scale down on small screens instead of breaking.

## Colour and contrast

Text tokens in `tailwind.config.js`: `ink #0B1220`, `body #2E3A48`, `muted #47535F`,
`subtle #5B6773`, on `paper #F7F8F5` / white. Every combination used for text clears WCAG AA
(4.5:1 normal, 3:1 large); the audit in the test run reports zero failures across the sampled
pages. On the dark sections, white opacity never drops below 55% for text.

## Layout and motion

- Sections are **left-aligned** throughout; there are no centred headings, centred cards or
  centred call-to-action blocks. Headings sit in an asymmetric grid with an optional right-hand
  slot (term selector, protocol panel).
- Container: `max-w-shell` 1340px with 20/32/48px gutters.
- Motion: route-level rise-in on every navigation, scroll reveal on card grids, 200–300ms
  `ease-smooth` transitions on links, buttons, nav, accordion (animated `grid-template-rows`),
  modal and mobile menu. `prefers-reduced-motion` disables all of it.

## Folder structure

```
src/
  config/     siteConfig.ts (all copy + placeholders + routes), pricing.ts, brokers.ts
  types/      domain + transport types (the service contract)
  services/   api/client.ts (adapter switch), api/httpAdapter.ts, api/*Service.ts,
              mock/handlers.ts, mock/db.ts, sessionStore.ts, api/README.md
  lib/        pricing engine, cn
  hooks/      useDocumentMeta, useDebouncedValue, useReveal
  context/    AuthContext
  components/ layout (Header, Footer, Layout, Logo, PageHeader), ui, home (one per section)
  pages/      Home, SebiRule, Compare, Reliability, Pricing, Brokers, BrokerDetail,
              SetupGuides, Help, GetIp, Login, Dashboard, NotFound
```

Components never fetch: they call a service, the service calls `apiClient`, and `apiClient` is the
only place that knows whether data is mocked or live.

## Integration

```bash
cp .env.example .env
# VITE_API_MODE=live
# VITE_API_BASE_URL=https://api.ipstore.example/v1
```

`src/services/api/README.md` lists every endpoint, payload and the four rules a real backend must
keep (server-authoritative pricing, one-time credential issue, reveal logging, server-side 5-IP
cap).

## Pricing rules

`src/lib/pricing.ts` is shared by the calculator, the checkout summary and the mock API:
IPv4 ₹350/month + GST, IPv6 ₹150/month + GST, one broker included, ₹50/month per extra broker,
₹50 per switch, 18% GST, 5-IP personal cap. The deck's worked example (1 IPv4 + 3 brokers =
₹450/month before GST) is asserted in the test run, along with ₹81 GST and ₹531 total.

## Placeholders

`placeholders` in `src/config/siteConfig.ts` holds every square-bracket value: `[date]`, `[time]`,
`[month year]`, `[Legal entity name]`, `[number]`, `[Registered address]`,
`[Support email and hours]`, `[Data centre and city]`, `[Measured response times…]`,
`[Status page link]`, `[Save x%]`, `[Our terms on family use…]`,
`[Coming soon: a second IP on a separate server]`, `[list only tools we've tested]`,
`[depends on our terms]`. Fill one value and every appearance updates. Term discounts are `0`, so
the "Save x%" badge stays hidden until they are set.

## Fidelity notes

1. **FAQ (section 11)** points at "the 8 questions marked Homepage in the FAQ below"; that list is
   not in the document. The accordion is built and driven by `faqs`; each answer quotes copy that is
   in the document, with `faqs[].source` naming the section.
2. **Per-broker setup steps** are not written, so `/setup-guides/:brokerId` uses the document's own
   "Register and connect" copy plus the Python snippet; protocol support is stated only for Zerodha,
   so other brokers omit the protocol sentence rather than guess.
3. **Footer links with no page copy** (IPv6 guide, business accounts, check my IP, status, about,
   referral, and the four legal pages) render as non-interactive text instead of dead links.
4. **NSE circulars** have no confirmed public URL, so they render as document names; the SEBI
   circular links to its official PDF.
5. The deck's internal editorial note ("Check the point number against the PDF before publishing")
   is deliberately not rendered.
6. **Testimonials, wallet, coupons and referral rewards** are absent, as the document instructs.

## Checks run

- `tsc --noEmit` clean, `vite build` clean
- Functional pass, 55/55: every route, hero copy, citation, personas, anchors, collapsed developer
  tab, pricing figures, calculator maths, broker found/not-found, 13-row comparison table, checkout
  from auth to credential reveal, 5-IP cap, dashboard reveal + audit toast + renewal modal, zero
  console errors
- Dashboard icon-action pass, 19/19: every action is a labelled icon button, no text buttons in the
  actions column, SVG icons render, eye toggle unmasks and flips to hide, reveal/copy still hit the
  audit log, copy-IP and copy-password toasts, invoice download, broker modal, ≥28px tabbable
  targets, mobile card actions use the same icons, no console errors
- Route/motion/responsive pass, 14/14: dynamic routes resolve (`/pricing/6`, `/brokers/zerodha`,
  `/setup-guides/upstox`, `/get-ip/ipv6`, unknown broker → 404), SPA navigation keeps one document
  instance and updates the URL, term selector writes `/pricing/:term`, no centred text blocks,
  WCAG AA contrast audit clean, no horizontal overflow at 320/360/390/414/540/768/834/1024/1280/
  1440/1920px across eleven routes, type scale strictly ordered
