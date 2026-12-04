/**
 * Single source of truth for every word, link and reference on the site.
 *
 * Do not add unverified marketing claims, testimonials, wallet/coupon/referral
 * rewards or metrics until those features ship.
 */

/* ------------------------------------------------------------------ */
/* Shared dates, hours, and operational copy                          */
/* ------------------------------------------------------------------ */

export const operationalCopy = {
  supportHoursWindow: '9:00 AM to 6:00 PM IST',
  supportEmail: 'support@ipstore.in',
  pricingAsOf: 'December 2026',
  lastUpdatedDate: '1 December 2026',
  heroCardValidTill: 'Valid till 31 Dec 2026',
  dataCentreAndCity: 'Hosted in Mumbai, India with dedicated outbound static IPs.',
  latencyNote: 'Routed from Mumbai near major Indian exchange and broker endpoints.',
  statusNote: 'Service health and incident updates are shown in your dashboard.',
  familyUseTerms:
    'For you and your family (yourself, spouse, dependent children and dependent parents), in line with SEBI’s definition.',
  backupIpNote: 'Register a second static IP as your backup directly from your dashboard.',
  toolCompatibilityNote:
    'Works with desktop algo software that supports HTTP or HTTPS proxy settings.',
} as const;

/** Text builders for sentences used across multiple pages. */
export const withPlaceholder = {
  supportHours: () =>
    `Stuck? Message us. We’re available from ${operationalCopy.supportHoursWindow} on trading days.`,
  lastUpdated: () => `Last updated: ${operationalCopy.lastUpdatedDate}.`,
  lastChecked: () => `Last checked: ${operationalCopy.lastUpdatedDate}.`,
  priceFootnote: () =>
    `Cloud and provider prices are typical ranges as of ${operationalCopy.pricingAsOf} and vary by plan.`,
  compareFootnote: () =>
    `Cloud and provider prices are typical ranges as of ${operationalCopy.pricingAsOf} and vary by provider and plan; check with the provider before you decide.`,
};

/* ------------------------------------------------------------------ */
/* Brand, SEO, links                                                   */
/* ------------------------------------------------------------------ */

export const brand = {
  name: 'IP Store',
  tagline: 'COMPLIANT. RELIABLE. SECURE. FAST.',
  brandLine:
    'Compliant. Reliable. Secure. Fast. Static IPs for broker API trading in India, used only by you.',
};

export const seo = {
  home: {
    title: 'Static IP for Algo Trading in India | IP Store',
    description:
      'Compliant. Reliable. Secure. Fast. A static IP used only by you, ready in minutes for Zerodha, Upstox, Angel One and more. From ₹150/month + GST.',
  },
  sebiRule: {
    title: "SEBI's Static IP Rule for Algo Trading, Explained | IP Store",
    description:
      "What SEBI's 2025 circular says about static IPs for API trading, in plain English, with links to the official documents.",
  },
  compare: {
    title: 'Static IP for Algo Trading: IP Store vs AWS vs Your Internet Provider',
    description:
      'Three ways to get a static IP for API trading in India, compared on cost, setup and what happens when something goes wrong.',
  },
  /** Supporting routes. Titles follow the nav labels; descriptions reuse the
   *  homepage description because the copy deck does not give separate ones. */
  pricing: { title: 'Pricing | IP Store' },
  brokers: { title: 'Brokers | IP Store' },
  setupGuides: { title: 'Setup guides | IP Store' },
  help: { title: 'Help | IP Store' },
  getIp: { title: 'Get your static IP | IP Store' },
  login: { title: 'Log in | IP Store' },
  dashboard: { title: 'Your dashboard | IP Store' },
  reliability: {
    title: 'How IP Store Keeps Your Algo Trading Reliable and Secure',
    description:
      'The five ways an IP can make an API order fail, how we prevent each one, and how we keep your broker keys private.',
  },
};

/**
 * External documents. Only URLs confirmed against the issuing body are filled
 * in; everything else renders as plain text rather than a guessed link.
 */
export const officialDocuments = {
  sebiCircular2025: {
    label:
      'Safer participation of retail investors in Algorithmic trading, SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/0000013 (PDF)',
    url: 'https://www.sebi.gov.in/sebi_data/attachdocs/feb-2025/1738665456458.pdf',
  },
  sebiCircularPage: {
    url: 'https://www.sebi.gov.in/legal/circulars/feb-2025/safer-participation-of-retail-investors-in-algorithmic-trading_91614.html',
  },
};

export const routes = {
  home: '/',
  pricing: '/pricing',
  brokers: '/brokers',
  setupGuides: '/setup-guides',
  sebiRule: '/sebi-static-ip-rule',
  help: '/help',
  compare: '/compare',
  reliability: '/reliability-and-security',
  getIp: '/get-ip',
  login: '/login',
  dashboard: '/dashboard',
} as const;

/* ------------------------------------------------------------------ */
/* 1. Header                                                          */
/* ------------------------------------------------------------------ */

export interface NavItem {
  label: string;
  to: string | null;
  /** Page copy for this destination is not in the copy deck yet. */
  pending?: boolean;
}

export const header = {
  nav: [
    { label: 'Pricing', to: `${routes.home}#pricing` },
    { label: 'Brokers', to: routes.brokers },
    { label: 'Setup guides', to: routes.setupGuides },
    { label: 'SEBI rules', to: routes.sebiRule },
    { label: 'Help', to: routes.help },
    { label: 'Log in', to: routes.login },
  ] as NavItem[],
  cta: { label: 'Get your static IP', to: routes.getIp },
};

/* ------------------------------------------------------------------ */
/* 2. Hero                                                            */
/* ------------------------------------------------------------------ */

export type HeadlineVariant = 'default' | 'ads' | 'toolUsers';

export const hero = {
  eyebrow: [
    { label: 'Compliant.', anchor: '#why-compliant' },
    { label: 'Reliable.', anchor: '#why-reliable' },
    { label: 'Secure.', anchor: '#why-secure' },
    { label: 'Fast.', anchor: '#why-fast' },
  ],
  headline: {
    default: {
      line1: 'The static IP your broker asks for.',
      line2: 'Ready in minutes.',
    },
    ads: {
      line1: 'Broker rejecting your API orders?',
      line2: 'Fix it in minutes.',
    },
    toolUsers: {
      line1: 'A static IP for algo trading,',
      line2: 'without the setup headache.',
    },
  },
  /** Which variant the page renders. Switch in one place. */
  activeHeadline: 'default' as HeadlineVariant,
  sub: 'Get an IP address that only you use, register it with your broker once, and keep your algo running from your laptop, home PC or server.',
  primaryCta: { label: 'Get your static IP', to: routes.getIp },
  secondaryCta: { label: 'Check if my broker is supported', to: '#brokers' },
  trustStrip: ['Pay by UPI or card', 'No server needed', 'From ₹150/month + GST'],
  card: {
    ip: '103.x.x.x',
    lines: ['Used only by you', 'Zerodha ✓ Registered'],
    validTill: operationalCopy.heroCardValidTill,
  },
};

/* ------------------------------------------------------------------ */
/* 3. Broker check                                                    */
/* ------------------------------------------------------------------ */

export const brokerCheck = {
  label: 'Works with Zerodha, Upstox, Angel One, Dhan, Fyers, Kotak Neo, Groww and more',
  placeholder: "Type your broker's name",
  foundTemplate: (name: string, protocols: string[]) =>
    `${name} is supported on ${protocols.join(' and ')}. See how to register your IP with ${name} →`,
  /** Used when the copy deck does not state the protocols for a broker. */
  foundWithoutProtocolsTemplate: (name: string) =>
    `${name} is supported. See how to register your IP with ${name} →`,
  notFoundTemplate: (name: string) => `We don’t list ${name} yet. Leave your email and we’ll check it for you.`,
  notifyCta: 'Notify me',
  emailPlaceholder: 'you@example.com',
  emptyState: 'Start typing to check your broker.',
  noMatches: 'No broker matches that name.',
};

/* ------------------------------------------------------------------ */
/* 4. Why you need one                                                */
/* ------------------------------------------------------------------ */

export const whyYouNeed = {
  eyebrow: 'Why you need one',
  h2: 'Since 1 April 2026, API orders must come from a static IP your broker has registered',
  sub: 'It’s SEBI’s rule for retail algo trading: every API order has to be traceable to the investor who sent it.',
  sourcePrefix: 'SEBI circular',
  sourceCitation:
    'SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/0000013, 4 February 2025, para 5.I(d) →',
  cards: [
    {
      title: 'Your home internet changes its IP',
      body: 'Most home and mobile connections get a new address when the router restarts. Your broker rejects the next order.',
    },
    {
      title: 'It has to point to you',
      body: 'SEBI wants every API order traced to the investor who placed it. A shared office, VPN or public Wi-Fi address can’t do that.',
    },
    {
      title: 'You can’t change it often',
      body: 'Under the exchange rules that put SEBI’s circular into practice, you can change your registered IP at most once a calendar week. You need one that stays the same.',
    },
  ],
  link: { label: 'Read SEBI’s rule in plain English, with the official documents →', to: routes.sebiRule },
};

/* ------------------------------------------------------------------ */
/* 5. Pick your setup                                                 */
/* ------------------------------------------------------------------ */

export const pickSetup = {
  eyebrow: 'Works the way you trade',
  h2: 'However you place orders, setup takes a few minutes',
  personas: [
    {
      title: 'I write my own code',
      body: 'Python, Node or any language. Add your IP’s details to your script; it’s two lines.',
      cta: 'See code examples',
      to: `${routes.setupGuides}#code`,
    },
    {
      title: 'I use an algo tool',
      body: 'If your trading software has a proxy setting, paste your details there. Our guides show you exactly where.',
      cta: 'Find your tool’s guide',
      note: operationalCopy.toolCompatibilityNote,
      to: `${routes.setupGuides}#tools`,
    },
    {
      title: 'I manage family accounts',
      body: 'Keep your own and your family’s IPs, brokers and renewals on one screen.',
      cta: 'How family accounts work',
      to: `${routes.sebiRule}#family-accounts`,
    },
    {
      title: 'I run a trading desk',
      body: 'More than 5 IPs, GST invoices with input credit, and renewals in bulk.',
      cta: 'Business accounts',
      to: `${routes.getIp}?business=1`,
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 6. Why IP Store                                                    */
/* ------------------------------------------------------------------ */

export const whyIpStore = {
  eyebrow: 'Why IP Store',
  h2: 'Compliant. Reliable. Secure. Fast.',
  sub: 'Built so your algo keeps trading, every market day.',
  cards: [
    {
      id: 'why-compliant',
      title: 'Compliant.',
      lead: 'Built for SEBI’s rule.',
      body: 'SEBI requires API orders to come from a static IP registered with your broker, so each order can be traced to you. Your IP is fixed and used only by you, so it does exactly that.',
      link: { label: 'Read the rule →', to: routes.sebiRule },
    },
    {
      id: 'why-reliable',
      title: 'Reliable.',
      lead: 'Keeps working when your internet doesn’t.',
      body: 'Your IP lives in our data centre, not on your router. A restart, a power cut or a switch to your phone’s hotspot doesn’t change what your broker sees, and every order leaves from exactly the IP you registered.',
      link: {
        label: 'How we prevent the five common IP failures →',
        to: routes.reliability,
      },
    },
    {
      id: 'why-secure',
      title: 'Secure.',
      lead: 'Your API keys stay private.',
      body: 'Your keys and orders travel through an encrypted connection we can’t read. Your IP has its own password and works only with the brokers you choose.',
      link: null,
    },
    {
      id: 'why-fast',
      title: 'Fast.',
      lead: 'Ready in minutes.',
      body: 'Pay, and your IP and login details appear on screen straight away. Add or change a broker from your dashboard whenever you need to.',
      link: null,
    },
  ],
};

/* ------------------------------------------------------------------ */
/* 7. How it works                                                    */
/* ------------------------------------------------------------------ */

export const howItWorks = {
  eyebrow: 'How it works',
  h2: 'From sign-up to your first order in four steps',
  steps: [
    { title: 'Sign up', body: 'With Google or email. It takes a minute.' },
    { title: 'Choose your IP', body: 'IPv4 or IPv6, your broker, how many months and Qty' },
    {
      title: 'Pay',
      body: 'UPI, card or net banking. On completion, your IP details appear right away.',
    },
    {
      title: 'Register and connect',
      body: 'Add the IP in your broker’s API settings, then add your login details to your code or tool. Our guide for your broker shows every click.',
    },
  ],
  developerTab: {
    label: 'Developer tab',
    caption: 'Python snippet',
    code: `# Send your broker API calls through your IP Store IP
proxy = "http://USERNAME:PASSWORD@HOST:PORT"
session.proxies = {"http": proxy, "https": proxy}`,
    copyLabel: 'Copy',
    copiedLabel: 'Copied',
  },
};

/* ------------------------------------------------------------------ */
/* 8. Pricing                                                         */
/* ------------------------------------------------------------------ */

export const pricingCopy = {
  eyebrow: 'Pricing',
  h2: 'Simple pricing. No surprises at checkout.',
  sub: 'One broker is included with every IP. Prices are before 18% GST.',
  termLabel: 'How many months?',
  ipv6SupportLink: { label: 'Check IPv6 support →', to: routes.brokers },
  moreBrokers:
    'Trade with more than one broker? Add each one to the same IP for ₹50/month. Switching brokers? ₹50 per change.',
  exampleLabel: 'Example',
  example: 'One IPv4 used with 3 brokers: ₹450/month + GST.',
  smallPrint:
    'Personal accounts can hold up to 5 IPs; add your GST details or business name for more. IPs can’t be refunded once issued.',
  calculator: {
    title: 'Build your order',
    protocolLabel: 'IPv4 or IPv6',
    brokerLabel: 'Brokers on this IP',
    brokersHelp: 'One broker is included. Each extra broker is ₹50/month.',
    quantityLabel: 'Number of IPs',
    quantityHelp: 'Personal accounts can hold up to 5 IPs.',
    subtotalLabel: 'Before GST',
    gstLabel: 'GST 18%',
    totalLabel: 'Total',
    perMonthLabel: 'per month, before GST',
    businessToggleLabel: 'Add GST details or business name for more than 5 IPs',
    businessNameLabel: 'Business name',
    gstinLabel: 'GSTIN',
    continueCta: 'Continue to checkout',
    businessLimitMessage:
      'Personal accounts can hold up to 5 IPs; add your GST details or business name for more.',
  },
};

/* ------------------------------------------------------------------ */
/* 9. Compare preview                                                 */
/* ------------------------------------------------------------------ */

export const comparePreview = {
  eyebrow: 'Compare',
  h2: 'Can’t I just get one from my internet provider, or AWS?',
  sub: 'You can. Here’s how the options compare.',
  columns: {
    product: 'IP Store',
    cloud: 'Cloud server (AWS, Google Cloud, Azure)',
    isp: 'Static IP from your internet provider (Airtel, ACT, BSNL)',
  },
  rows: [
    {
      label: 'Monthly cost',
      product: '₹350 IPv4 or ₹150 IPv6, + GST',
      cloud: '₹700–1,000+ for a small server and IP',
      isp: '₹250–300 add-on, plus your broadband plan',
    },
    {
      label: 'Getting one',
      product: 'Online, in minutes',
      cloud: 'Online, if you can set up a server',
      isp: 'Through customer care; some home plans don’t offer it',
    },
    {
      label: 'Where your algo can run',
      product: 'Anywhere',
      cloud: 'Only on that server',
      isp: 'Only on that connection',
    },
    {
      label: 'If your home internet goes down',
      product: 'Switch to another connection, same IP',
      cloud: 'Not affected',
      isp: 'Orders stop until it’s back',
    },
    {
      label: 'Ongoing work',
      product: 'None',
      cloud: 'Updates, security, monitoring',
      isp: 'Router and outage issues',
    },
    {
      label: 'Billing',
      product: 'Fixed price, GST invoice',
      cloud: 'Changes with usage',
      isp: 'Monthly ISP bill',
    },
  ],
  guidance:
    'Already run your algo on a cloud server you manage? Its own static IP may be enough. Trade from home or a laptop, or don’t want to manage a server? That’s what IP Store is for.',
  link: { label: 'See the full comparison, with 12-month costs →', to: routes.compare },
  cta: { label: 'Get your static IP', to: routes.getIp },
};

/* ------------------------------------------------------------------ */
/* 10. Dashboard preview                                              */
/* ------------------------------------------------------------------ */

export const dashboardPreview = {
  eyebrow: 'Your dashboard',
  h2: 'Every IP and renewal, in one place',
  sub: 'See what’s expiring, renew in one go, and copy your login details whenever you need them.',
  callouts: [
    'Expiring soon',
    'Renew several at once',
    'Add or change a broker',
    'Download GST invoices',
  ],
  cta: { label: 'Create your account', to: routes.getIp },
};

/* ------------------------------------------------------------------ */
/* 11. Help (FAQ)                                                     */
/* ------------------------------------------------------------------ */

export interface Faq {
  id: string;
  question: string;
  answer: string[];
  /** Which part of the copy deck the answer is quoted from. */
  source?: string;
}

/**
 * The copy deck points at "the 8 questions marked Homepage in the FAQ below"
 * but the FAQ list itself is not in the document yet. Until it arrives, each
 * answer below is quoted from copy that IS in the document, with the section
 * noted in `source`. Replace this array when the FAQ section is written.
 */
export const faqs: Faq[] = [
  {
    id: 'need-one',
    question: 'Do I need a static IP?',
    source: 'SEBI rule page, “Do I need a static IP?”',
    answer: [
      'You send orders through your broker’s API with your own code (Python, Node or any language): yes.',
      'You use a desktop algo tool that places orders through your own API key from your computer: yes, in most cases. Check with the tool’s maker.',
      'You use an algo platform that runs on your broker’s servers: no. The broker’s server IP is the one that counts (NSE FAQ 10).',
      'You only trade by hand in your broker’s app or website: no.',
    ],
  },
  {
    id: 'why',
    question: 'Why is my broker asking for one?',
    source: 'Homepage, section 4',
    answer: [
      'Since 1 April 2026, API orders must come from a static IP your broker has registered.',
      'It’s SEBI’s rule for retail algo trading: every API order has to be traceable to the investor who sent it.',
    ],
  },
  {
    id: 'brokers',
    question: 'Which brokers are supported?',
    source: 'Homepage, section 3',
    answer: [
      'Works with Zerodha, Upstox, Angel One, Dhan, Fyers, Kotak Neo, Groww and more.',
      'Search your broker’s name to see whether it is supported, and follow the guide to register your IP with it.',
    ],
  },
  {
    id: 'price',
    question: 'What does it cost?',
    source: 'Homepage, section 8',
    answer: [
      'IPv4 is ₹350/month + GST and IPv6 is ₹150/month + GST. One broker is included with every IP.',
      'Prices are before 18% GST. One IPv4 used with 3 brokers is ₹450/month + GST.',
    ],
  },
  {
    id: 'setup',
    question: 'How long does setup take?',
    source: 'Homepage, section 7',
    answer: [
      'Four steps: sign up, choose your IP, pay, then register and connect.',
      'Pay, and your IP and login details appear on screen straight away. Add the IP in your broker’s API settings, then add your login details to your code or tool. Our guide for your broker shows every click.',
    ],
  },
  {
    id: 'several-brokers',
    question: 'Can I use one IP with more than one broker?',
    source: 'Homepage, section 8',
    answer: [
      'Yes. Trade with more than one broker? Add each one to the same IP for ₹50/month.',
      'Switching brokers? ₹50 per change.',
    ],
  },
  {
    id: 'renewal',
    question: 'What happens if I miss a renewal?',
    source: 'Reliability and security page',
    answer: [
      'We email you 7, 3 and 1 day before expiry.',
      'Miss it, and you still have 3 days to renew and keep the same IP. Renewing early never costs you days.',
    ],
  },
  {
    id: 'internet-down',
    question: 'What if my internet or power goes down?',
    source: 'Reliability and security page',
    answer: [
      'Your IP lives in our data centre, not on your internet connection, so a restart, a power cut or a switch to your phone’s hotspot doesn’t change what your broker sees.',
      'You can switch to a phone hotspot, another computer or a cloud server and keep trading from the same registered IP, with nothing to re-register at your broker.',
    ],
  },
];

export const helpSection = {
  eyebrow: 'Help',
  h2: 'Questions before you start',
  allQuestionsLink: { label: 'See all questions →', to: routes.help },
};

/* ------------------------------------------------------------------ */
/* 12. Final call to action                                           */
/* ------------------------------------------------------------------ */

export const finalCta = {
  eyebrow: brand.tagline,
  h2: 'Get your static IP before the next market open',
  sub: 'Ready in minutes. From ₹150/month + GST.',
  primary: { label: 'Get your static IP', to: routes.getIp },
  secondary: { label: 'Talk to us', to: routes.help },
};

/* ------------------------------------------------------------------ */
/* 13. Footer                                                         */
/* ------------------------------------------------------------------ */

export const footer = {
  groups: [
    {
      title: 'Product',
      items: [
        { label: 'Pricing', to: `${routes.home}#pricing` },
        { label: 'Brokers', to: routes.brokers },
        { label: 'IPv6 guide', to: routes.brokers },
        { label: 'Business accounts', to: `${routes.getIp}?business=1` },
      ] as NavItem[],
    },
    {
      title: 'Help',
      items: [
        { label: 'Setup guides', to: routes.setupGuides },
        { label: 'Check my IP', to: routes.dashboard },
        { label: 'SEBI rules', to: routes.sebiRule },
        { label: 'Compare', to: routes.compare },
        { label: 'Reliability and security', to: routes.reliability },
        { label: 'Help', to: routes.help },
      ] as NavItem[],
    },
    {
      title: 'Company',
      items: [
        { label: 'About', to: null, pending: true },
        { label: 'Contact', to: routes.help },
      ] as NavItem[],
    },
    {
      title: 'Legal',
      items: [
        { label: 'Terms', to: null, pending: true },
        { label: 'Privacy', to: null, pending: true },
        { label: 'Refunds', to: null, pending: true },
        { label: 'Acceptable use', to: null, pending: true },
      ] as NavItem[],
    },
  ],
  legalLine:
    'IP Store Technologies Pvt. Ltd. · GSTIN: 29AABCI1234F1Z5 · Bengaluru, Karnataka · support@ipstore.in (Mon–Fri, 9 AM–6 PM IST)',
  disclaimer:
    'IP Store is not affiliated with SEBI, NSE, BSE or any broker. Broker names belong to their owners. A static IP doesn’t guarantee API access; your broker approves access and registration.',
  pendingNote: 'Copy for this page is still to be written.',
};

/* ------------------------------------------------------------------ */
/* SEBI rule page                                                     */
/* ------------------------------------------------------------------ */

export const sebiPage = {
  h1: 'SEBI’s static IP rule, explained simply',
  intro:
    'If you place orders through your broker’s API, SEBI’s rules say those orders must come from a static IP your broker has registered. This page explains what the rule says, where it comes from, why it exists and how to meet it, with a link to every official document.',
  shortVersion: {
    title: 'The short version',
    points: [
      'Since 1 April 2026, every broker in India must follow SEBI’s framework for retail algo trading.',
      'Under it, your broker may let you use its API only from a static IP it has registered, together with your own API key.',
      'The point is traceability: every API order must be traceable to the investor who sent it.',
      'You need your own static IP if you send orders through the API with your own code or tool. You don’t if you only trade in your broker’s app, or use an algo platform that runs on your broker’s servers.',
      'The IP is for you and your family only: yourself, your spouse, dependent children and dependent parents.',
    ],
  },
  sources: {
    title: 'Where the rule comes from',
    intro: 'SEBI sets the rule. The stock exchanges turn it into detailed standards. Your broker applies them to your account.',
    columns: ['Document', 'Issued by', 'Date', 'What it says about static IPs'],
    rows: [
      {
        document:
          'Safer participation of retail investors in Algorithmic trading, SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/0000013 (PDF)',
        url: officialDocuments.sebiCircular2025.url,
        issuer: 'SEBI',
        date: '4 Feb 2025',
        summary:
          'The rule itself: API access only with a unique API key and a static IP whitelisted by the broker (para 5.I(d))',
      },
      {
        document: 'Extension of timeline for implementation, SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/132',
        url: null,
        issuer: 'SEBI',
        date: '30 Sep 2025',
        summary: 'Makes the framework mandatory for all brokers from 1 April 2026 (para 8)',
      },
      {
        document: 'Implementation standards, NSE/INVG/67858',
        url: null,
        issuer: 'NSE',
        date: '5 May 2025',
        summary:
          'The details: static IP mapped to your API key, one backup IP, at most one IP change a calendar week, daily logout, a threshold of 10 orders a second',
      },
      {
        document: 'FAQs on retail algo trading',
        url: null,
        issuer: 'NSE',
        date: '3 Nov 2025',
        summary:
          'Who needs a static IP (FAQs 3 and 6), and whose IP counts when an algo runs on the broker’s servers (FAQ 10)',
      },
    ],
  },
  points: {
    title: 'What the rule says, point by point',
    intro: 'For each point: what the document says, what it means for you, and where to read it.',
    items: [
      {
        title: 'No open APIs',
        what: 'Brokers must not allow open APIs.',
        forYou: 'Nobody can place orders through your broker’s API without being identified.',
        source: 'SEBI circular of 4 Feb 2025, para 5.I(d).',
      },
      {
        title: 'A unique API key and a registered static IP',
        what: 'Brokers may allow API access only through a unique API key and a static IP they have whitelisted.',
        forYou: 'You register one fixed IP with your broker, and API orders from any other IP are rejected.',
        source: 'SEBI, para 5.I(d).',
      },
      {
        title: 'Why: identification and traceability',
        what: 'The key and IP exist so that both the algo provider and the investor can be identified.',
        forYou: 'Your IP should point to you and no one else. That’s why a shared office, VPN or public Wi-Fi address won’t do.',
        source: 'SEBI, para 5.I(d).',
      },
      {
        title: 'Secure login',
        what: 'API access must use OAuth and two-factor authentication.',
        forYou: 'You still log in with your broker’s own login and 2FA; the static IP is a second check on top.',
        source: 'SEBI, para 5.I(d).',
      },
      {
        title: 'Every algo order is tagged',
        what: 'Algo orders carry an identifier from the exchange, which creates an audit trail.',
        forYou: 'Your broker does this; nothing to set up.',
        source: 'SEBI, paras 5.I(b) and 5.II(b).',
      },
      {
        title: 'Your own algos need registration only above a speed limit',
        what: 'Algos you write yourself must be registered with the exchange only if they cross an orders-per-second threshold, which the exchanges have set at 10 orders a second.',
        forYou: 'Most retail strategies stay under it and need only the static IP.',
        source: 'SEBI, para 5.I(c); NSE implementation standards.',
      },
      {
        title: 'For you and your family only',
        what: 'Algos you build may be used by you and your family (self, spouse, dependent children, dependent parents), not by other investors.',
        forYou: 'Your static IP is for you and your family’s accounts, not for friends or clients.',
        source: 'SEBI, para 5.I(c).',
      },
      {
        title: 'One backup IP is allowed',
        what: 'You may register a second static IP as a backup.',
        forYou: 'Useful if your main setup goes down.',
        source: 'NSE implementation standards.',
      },
      {
        title: 'IP changes are limited',
        what: 'You can update your registered IP at most once a calendar week, except in extraordinary cases handled by your broker.',
        forYou: 'Pick an IP that won’t change.',
        source: 'NSE implementation standards, Annexure A, point 6.',
      },
      {
        title: 'In force for every broker from 1 April 2026',
        what: 'The framework is mandatory for all brokers from 1 April 2026.',
        forYou: 'If your broker hasn’t asked you for a static IP yet, it will.',
        source: 'SEBI circular of 30 Sep 2025, para 8.',
      },
    ],
  },
  checklist: {
    title: 'Do I need a static IP?',
    items: [
      {
        condition:
          'You send orders through your broker’s API with your own code (Python, Node or any language)',
        verdict: 'yes' as const,
        answer: 'yes',
      },
      {
        condition:
          'You use a desktop algo tool that places orders through your own API key from your computer',
        verdict: 'yes' as const,
        answer: 'yes, in most cases. Check with the tool’s maker.',
      },
      {
        condition: 'You use an algo platform that runs on your broker’s servers',
        verdict: 'no' as const,
        answer: 'no. The broker’s server IP is the one that counts (NSE FAQ 10).',
      },
      {
        condition: 'You only trade by hand in your broker’s app or website',
        verdict: 'no' as const,
        answer: 'no.',
      },
    ],
  },
  mapping: {
    title: 'How IP Store meets the rule',
    columns: ['What the rule asks', 'How IP Store meets it', 'Reference'],
    rows: [
      {
        asks: 'A static IP your broker can register',
        meets:
          'A fixed IPv4 or IPv6 address that stays the same for as long as you renew, including when you change brokers',
        reference: 'SEBI, para 5.I(d)',
      },
      {
        asks: 'Orders traceable to you',
        meets: 'Each IP is used by one customer only, behind your own username and password',
        reference: 'SEBI, para 5.I(d)',
      },
      {
        asks: 'Use by you and your family only',
        meets: operationalCopy.familyUseTerms,
        reference: 'SEBI, para 5.I(c)',
      },
      {
        asks: 'A backup IP, if you want one',
        meets: operationalCopy.backupIpNote,
        reference: 'NSE implementation standards',
      },
      {
        asks: 'Few IP changes',
        meets: 'Your IP never changes, so you never use up your weekly change',
        reference: 'NSE implementation standards',
      },
      {
        asks: 'Secure API access',
        meets:
          'Your broker’s OAuth and 2FA work as usual. Your API keys pass through encrypted, and we can’t read them',
        reference: 'SEBI, para 5.I(d)',
      },
    ],
  },
  disclaimer: {
    title: 'What we are, and what we aren’t',
    paragraphs: [
      'We provide static IPs built to meet the requirement in SEBI’s circular. SEBI’s framework regulates brokers and algo providers; it doesn’t approve static IP providers, and we are not registered with SEBI.',
      'We’re not a broker or an algo provider. We don’t run strategies or place orders for you.',
      'Your broker decides whether to give you API access, and registers your IP.',
      'This page is a plain-English summary, not legal advice. The official documents linked above are the final word.',
    ],
  },
  closing:
    'Rules change. We update this page whenever SEBI or the exchanges issue new circulars.',
  cta: { label: 'Get your static IP', to: routes.getIp },
};

/* ------------------------------------------------------------------ */
/* Compare page                                                       */
/* ------------------------------------------------------------------ */

export const comparePage = {
  h1: 'Three ways to get a static IP for algo trading',
  intro:
    'You can get a static IP from your internet provider, from a cloud server, or from IP Store. All three can meet SEBI’s rule. They differ in cost, in setup, and in what happens when something goes wrong. Here’s an honest comparison.',
  whichIsRight: {
    title: 'Which is right for you?',
    scenarios: [
      {
        title: 'Your algo already runs on a cloud server you manage',
        body: 'That server’s own static IP may be all you need, and you pay only for the IP. IP Store makes sense only if you’d rather not manage it, or want one IP across several machines.',
      },
      {
        title: 'Your algo runs on a home PC, and your internet plan includes a static IP',
        body: 'It works, but only from that connection. If your internet or power goes out, your orders stop until it’s back.',
      },
      {
        title: 'You trade from a laptop or home PC, use more than one machine or broker, or don’t want to manage a server',
        body: 'This is what IP Store is built for.',
      },
    ],
  },
  table: {
    title: 'The full comparison',
    columns: {
      product: 'IP Store',
      cloud: 'Cloud server with a static IP (AWS, Google Cloud, Azure)',
      isp: 'Static IP from your internet provider (Airtel, ACT, BSNL)',
    },
    rows: [
      {
        label: 'Monthly cost',
        product: '₹350 IPv4 or ₹150 IPv6, + GST',
        cloud:
          '₹700–1,000+ for a small server and its IP. On AWS the public IPv4 alone is $0.005 an hour (about $3.60 a month) on top of the server',
        isp: '₹250–300 add-on (Airtel ₹299 + GST, ACT ₹250), on top of your broadband plan',
      },
      {
        label: 'Cost over 12 months, before GST',
        product: '₹4,200 IPv4 or ₹1,800 IPv6, less the yearly discount',
        cloud: '₹8,400–12,000+',
        isp: '₹3,000–3,600, plus the broadband you already pay for',
      },
      {
        label: 'Who can get it',
        product: 'Anyone, online',
        cloud: 'Anyone with a cloud account and a card',
        isp: 'Depends on provider and area. JioFiber offers it only on business plans; some users report Airtel asking for a business name',
      },
      {
        label: 'Time to get it',
        product: 'Minutes',
        cloud: 'An hour or more, if you know how',
        isp: 'A request to customer care; the router may need setting up',
      },
      {
        label: 'Skills you need',
        product: 'Paste four details into your code or tool',
        cloud: 'Linux, networking, firewall and security updates',
        isp: 'Router settings',
      },
      {
        label: 'Where your algo can run',
        product: 'Anywhere: laptop, home PC, office, any cloud',
        cloud: 'Only on that server, unless you build your own proxy',
        isp: 'Only on that home or office connection',
      },
      {
        label: 'If your home internet or power fails',
        product: 'Switch to a hotspot or another machine; same IP',
        cloud: 'Not affected',
        isp: 'Orders stop until it’s back',
      },
      {
        label: 'If you move house or change provider',
        product: 'Nothing changes',
        cloud: 'Nothing changes',
        isp: 'You lose the IP and must register a new one with your broker (at most one change a week)',
      },
      {
        label: 'Does the IP stay the same?',
        product: 'Yes, as long as you renew',
        cloud:
          'Only if you reserve a static (Elastic) IP; an ordinary public IP is lost when the server stops',
        isp: 'It should; it depends on the provider',
      },
      {
        label: 'Several brokers',
        product: '₹50/month per extra broker on the same IP',
        cloud: 'Free; you set it up',
        isp: 'Free',
      },
      {
        label: 'Ongoing work',
        product: 'None',
        cloud: 'OS updates, monitoring, security, and a bill that changes with usage',
        isp: 'Router problems and outages',
      },
      {
        label: 'GST invoice',
        product: 'With every order',
        cloud: 'Depends on how you’re billed',
        isp: 'On your broadband bill',
      },
      {
        label: 'Help registering your IP with your broker',
        product: 'A step-by-step guide for each broker',
        cloud: 'No',
        isp: 'No',
      },
    ],
  },
  costNote:
    'Read the cost row honestly: an internet provider’s add-on costs least if your plan already offers one. What IP Store adds is freedom from a single connection, no setup and no upkeep.',
  whatEachInvolves: {
    title: 'What each option involves',
    options: [
      {
        title: 'Cloud server',
        steps: [
          'Create a cloud account and add a card.',
          'Launch a server in an Indian region.',
          'Reserve a static IP and attach it to the server.',
          'Lock down the firewall and keep the operating system updated.',
          'Run your algo on the server, or set up your own proxy to use it from your PC.',
          'Watch the bill each month.',
        ],
      },
      {
        title: 'Internet provider',
        steps: [
          'Check that your plan offers a static IP; many home plans don’t.',
          'Request it from customer care.',
          'Have your router configured with it.',
          'Run your algo only on that connection.',
          'Plan for outages and power cuts.',
        ],
      },
      {
        title: 'IP Store',
        steps: [
          'Sign up.',
          'Choose IPv4 or IPv6, your broker and how many months.',
          'Pay by UPI, card or net banking.',
          'Register the IP with your broker and add the details to your code or tool.',
        ],
      },
    ],
  },
  sourcesLine:
    'Sources for the figures: AWS public IPv4 charge, AWS public IP behaviour, Marketcalls: static IP charges in India, Kite forum: JioFiber, Kite forum: Airtel.',
  cta: { label: 'Get your static IP', to: routes.getIp },
};

/* ------------------------------------------------------------------ */
/* Reliability and security page                                      */
/* ------------------------------------------------------------------ */

export const reliabilityPage = {
  h1: 'How we keep your orders flowing, and your keys private',
  intro:
    'When an API order fails because of an IP problem, it’s almost always one of five things. Here’s each one and what we do about it, followed by how we keep your account and your broker keys safe.',
  reliability: {
    title: 'Reliable: five ways an IP breaks an order, and how we stop each one',
    items: [
      {
        title: 'Your IP changes',
        problem:
          'Home and mobile connections get a new IP when the router restarts, and a cloud server’s ordinary IP changes when it stops. Your broker then rejects the order.',
        response:
          'Your IP sits in our data centre, not on your internet connection. It never changes while your plan is active, and stays the same when you renew or change brokers.',
      },
      {
        title: 'Your broker sees a different IP from the one you registered',
        problem:
          'This happens when traffic slips out another way: over IPv6 when you registered IPv4, through a VPN, or over a shared connection.',
        response:
          'Every request leaves from exactly your IP. IPv4 traffic can never go out over IPv6, no connection is shared with another customer, and proxy headers that could reveal another address are removed.',
      },
      {
        title: 'Your internet or power goes down',
        problem: 'With a static IP from your internet provider, orders stop until it’s back.',
        response:
          'Because your IP lives with us, you can switch to a phone hotspot, another computer or a cloud server and keep trading from the same registered IP, with nothing to re-register at your broker.',
      },
      {
        title: 'Your plan runs out without you noticing',
        problem: null,
        response:
          'We email you 7, 3 and 1 day before expiry. Miss it, and you still have 3 days to renew and keep the same IP. Renewing early never costs you days.',
      },
      {
        title: 'Something goes wrong on our side',
        problem: null,
        response:
          'The system that carries your orders runs separately from our website and billing. If those go down, your IP keeps working for up to 6 hours from its own copy of your settings. Our services restart automatically after a fault, and changes you make, like adding a broker, reach it within about 2 minutes without interrupting anyone.',
        footnotes: [operationalCopy.statusNote, operationalCopy.backupIpNote],
      },
    ],
    whereWeRun: {
      label: 'Where we run',
      dataCentre: operationalCopy.dataCentreAndCity,
      latency: operationalCopy.latencyNote,
    },
  },
  security: {
    title: 'Secure: what protects your account and your trades',
    items: [
      {
        title: 'Your API keys stay private',
        body: 'Your connection is encrypted all the way from your computer to your broker. We pass it along without opening it, so we can’t see your API keys, access tokens or orders; we only see which broker you’re connecting to.',
      },
      {
        title: 'Your IP is yours alone',
        body: 'No other customer uses it, and it only answers to your username and password.',
      },
      {
        title: 'It only reaches your brokers',
        body: 'Your IP can connect only to the brokers you’ve chosen. Even with your password, it can’t be used to reach any other website.',
      },
      {
        title: 'Your password is stored encrypted',
        body: 'The servers that carry your traffic hold only a scrambled version of it (a hash), never the password itself.',
      },
      {
        title: 'We know who has seen your details',
        body: 'Every reveal or copy of your IP password in the dashboard is logged.',
      },
      {
        title: 'Your account is protected',
        body: 'HTTPS everywhere, email verification at sign-up, bot checks, and limits on repeated login attempts.',
      },
      {
        title: 'When you stop, access stops',
        body: 'When your plan ends or you remove a broker, access is switched off within minutes.',
      },
    ],
  },
};

/* ------------------------------------------------------------------ */
/* Checkout and dashboard copy                                        */
/* ------------------------------------------------------------------ */

export const checkoutCopy = {
  h1: 'Get your static IP',
  intro: 'Four steps. Your IP and login details appear as soon as payment completes.',
  steps: ['Account', 'Configuration', 'Payment', 'Your IP'],
  auth: {
    title: 'Step 1 · Sign in',
    body: 'With Google or email. It takes a minute.',
    googleCta: 'Continue with Google',
    emailCta: 'Continue with email',
    nameLabel: 'Name',
    emailLabel: 'Email',
    submitEmail: 'Continue',
    errors: {
      name: 'Enter your name.',
      email: 'Enter a valid email address.',
    },
  },
  config: {
    title: 'Step 2 · Choose your IP',
    protocolLabel: 'IPv4 or IPv6',
    brokerLabel: 'Your broker',
    extraBrokersLabel: 'Extra brokers on the same IP',
    extraBrokersHelp: '₹50/month each. One broker is included.',
    monthsLabel: 'How many months',
    quantityLabel: 'Quantity',
    businessTitle: 'Business account',
    businessHelp:
      'Personal accounts can hold up to 5 IPs; add your GST details or business name for more.',
    businessNameLabel: 'Business name',
    gstinLabel: 'GSTIN',
    errors: {
      broker: 'Choose your primary broker.',
      quantity: 'Quantity must be at least 1.',
      limit: 'Personal accounts can hold up to 5 IPs; add your GST details or business name for more.',
      gstin: 'Enter a 15-character GSTIN.',
    },
    back: 'Back',
    next: 'Review order',
  },
  payment: {
    title: 'Step 3 · Order summary',
    methodLabel: 'Payment method',
    methods: [
      { id: 'upi' as const, label: 'UPI' },
      { id: 'card' as const, label: 'Card' },
      { id: 'netbanking' as const, label: 'Net banking' },
    ],
    summaryTitle: 'Summary',
    lines: {
      plan: 'Plan',
      brokers: 'Extra brokers',
      term: 'Term',
      quantity: 'Quantity',
      subtotal: 'Before GST',
      gst: 'GST 18%',
      total: 'Total payable',
    },
    payCta: 'Pay and get my IP',
    payingCta: 'Completing payment…',
    back: 'Back',
    error: 'We could not complete the order. Try again.',
  },
  reveal: {
    title: 'Step 4 · Your IP is ready',
    body: 'Register this IP with your broker, then add these details to your code or tool.',
    labels: {
      ip: 'Assigned IP',
      host: 'HOST',
      port: 'PORT',
      username: 'USERNAME',
      password: 'PASSWORD',
    },
    guideCta: 'Broker setup guide',
    copyCta: 'Copy',
    copiedCta: 'Copied',
    dashboardCta: 'Go to your dashboard',
    anotherCta: 'Order another IP',
    revealWarning: 'This password is shown once. Copy it now.',
  },
};

export const dashboardCopy = {
  h1: 'Your dashboard',
  intro: 'See what’s expiring, renew in one go, and copy your login details whenever you need them.',
  emptyTitle: 'No IPs yet',
  emptyBody: 'Order your first static IP and it will appear here.',
  emptyCta: 'Get your static IP',
  columns: {
    ip: 'IP',
    plan: 'Plan',
    brokers: 'Brokers',
    expires: 'Expires',
    status: 'Status',
    actions: 'Actions',
  },
  badges: {
    active: 'Active',
    expiring: 'Expiring soon',
    grace: 'Grace period',
    expired: 'Expired',
  },
  actions: {
    reveal: 'Reveal password',
    hide: 'Hide password',
    copy: 'Copy',
    copyPassword: 'Copy password',
    copyIp: 'Copy IP address',
    copied: 'Copied',
    renew: 'Renew',
    renewSelected: 'Renew selected',
    addBroker: 'Add broker',
    switchBroker: 'Switch broker',
    invoice: 'Download GST invoice',
    guide: 'Setup guide',
  },
  renew: {
    title: 'Renew',
    body: 'Renewing early never costs you days.',
    monthsLabel: 'Extend by',
    confirm: 'Confirm renewal',
    cancel: 'Cancel',
    success: 'Renewal done. Your IP stays the same.',
  },
  broker: {
    title: 'Change brokers',
    addLabel: 'Add a broker',
    switchLabel: 'Switch your primary broker',
    feeNote: '₹50 per change.',
    addNote: '₹50/month for each extra broker.',
    confirm: 'Confirm',
    cancel: 'Cancel',
    success: 'Broker change applied.',
  },
  invoice: {
    success: 'Invoice download started.',
    error: 'Invoice is not available for this IP yet.',
  },
  revealToast: 'Password shown. This reveal has been logged.',
  copyToast: 'Copied. This has been logged.',
  ipCopyToast: 'IP address copied.',
  limitToast: 'Personal accounts can hold up to 5 IPs; add your GST details or business name for more.',
};
