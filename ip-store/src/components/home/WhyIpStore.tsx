import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { whyIpStore } from '@/config/siteConfig';
import { SmartLink } from '@/components/ui/SmartLink';
import { Reveal } from '@/components/ui/Reveal';
import { ScrollableRail } from '@/components/ui/ScrollableRail';
import { cn } from '@/lib/cn';

const cardIds = new Set(whyIpStore.cards.map((card) => card.id));

function PillarSvg({ id }: { id: string }) {
  if (id === 'why-compliant') {
    return (
      <div
        aria-hidden="true"
        className="mt-5 rounded-xl border border-line bg-[#F8FAFC] p-3"
      >
        <svg viewBox="0 0 260 66" className="h-auto w-full" fill="none">
          <rect x="2" y="13" width="52" height="40" rx="8" fill="#E7F4EB" stroke="#BCE2CB" />
          <path d="M28 21 38 25.5v6.2c0 5.4-3.7 9.2-10 11.3-6.3-2.1-10-5.9-10-11.3v-6.2L28 21Z" stroke="#047857" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="m24 32 3 3 5.5-5.5" stroke="#047857" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M58 33h18" stroke="#A7F3D0" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M58 33h18" stroke="#059669" strokeWidth="1.7" strokeLinecap="round" className="packet-flow" />
          <rect x="78" y="13" width="82" height="40" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="119" y="30" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="600" fontFamily="ui-monospace, monospace">
            103.x.x.x
          </text>
          <text x="119" y="43" textAnchor="middle" fill="#64748B" fontSize="8.5" fontFamily="Inter, sans-serif">
            Dedicated IP
          </text>
          <path d="M164 33h16" stroke="#A7F3D0" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M164 33h16" stroke="#059669" strokeWidth="1.7" strokeLinecap="round" className="packet-flow" />
          <rect x="182" y="13" width="76" height="40" rx="8" fill="#FFFFFF" stroke="#A7F3D0" />
          <text x="220" y="30" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Audit trace
          </text>
          <text x="220" y="43" textAnchor="middle" fill="#047857" fontSize="8.5" fontFamily="Inter, sans-serif">
            SEBI 5.I(d) ✓
          </text>
        </svg>
      </div>
    );
  }

  if (id === 'why-reliable') {
    return (
      <div
        aria-hidden="true"
        className="mt-5 rounded-xl border border-line bg-[#F8FAFC] p-3"
      >
        <svg viewBox="0 0 260 66" className="h-auto w-full" fill="none">
          <rect x="2" y="4" width="72" height="24" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="38" y="19" textAnchor="middle" fill="#0F172A" fontSize="9" fontWeight="600" fontFamily="Inter, sans-serif">
            Route A · Live
          </text>
          <rect x="2" y="38" width="72" height="24" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="38" y="53" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="500" fontFamily="Inter, sans-serif">
            Route B · Standby
          </text>
          <path d="M74 16c18 0 18 17 36 17" stroke="#A7F3D0" strokeWidth="1.6" />
          <path d="M74 16c18 0 18 17 36 17" stroke="#059669" strokeWidth="1.8" className="packet-flow" />
          <path d="M74 50c18 0 18-17 36-17" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 2" />
          <rect x="112" y="13" width="146" height="40" rx="8" fill="#E7F4EB" stroke="#BCE2CB" />
          <circle cx="126" cy="27" r="3.5" fill="#047857" />
          <text x="135" y="30" fill="#047857" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Data centre static IP
          </text>
          <text x="135" y="43" fill="#047857" fontSize="8.5" fontFamily="Inter, sans-serif">
            Unchanged if Wi-Fi drops
          </text>
        </svg>
      </div>
    );
  }

  if (id === 'why-secure') {
    return (
      <div
        aria-hidden="true"
        className="mt-5 rounded-xl border border-line bg-[#F8FAFC] p-3"
      >
        <svg viewBox="0 0 260 66" className="h-auto w-full" fill="none">
          <rect x="2" y="13" width="70" height="40" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="37" y="30" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">
            API Keys
          </text>
          <text x="37" y="43" textAnchor="middle" fill="#64748B" fontSize="8.5" fontFamily="Inter, sans-serif">
            Encrypted
          </text>
          <path d="M76 33h18" stroke="#A7F3D0" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M76 33h18" stroke="#059669" strokeWidth="1.7" strokeLinecap="round" className="packet-flow" />
          <rect x="96" y="13" width="68" height="40" rx="8" fill="#0F172A" />
          <rect x="122" y="29" width="16" height="12" rx="2.5" stroke="#6EE7B7" strokeWidth="1.4" />
          <path d="M126 29v-3a4 4 0 0 1 8 0v3" stroke="#6EE7B7" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M168 33h16" stroke="#A7F3D0" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M168 33h16" stroke="#059669" strokeWidth="1.7" strokeLinecap="round" className="packet-flow" />
          <rect x="186" y="13" width="72" height="40" rx="8" fill="#E7F4EB" stroke="#BCE2CB" />
          <text x="222" y="30" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">
            Isolated IP
          </text>
          <text x="222" y="43" textAnchor="middle" fill="#047857" fontSize="8.5" fontFamily="Inter, sans-serif">
            Own password
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="mt-5 rounded-xl border border-line bg-[#F8FAFC] p-3"
    >
      <svg viewBox="0 0 260 66" className="h-auto w-full" fill="none">
        <rect x="2" y="14" width="68" height="38" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
        <text x="36" y="30" textAnchor="middle" fill="#0F172A" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">
          1. Pay
        </text>
        <text x="36" y="43" textAnchor="middle" fill="#64748B" fontSize="8.5" fontFamily="Inter, sans-serif">
          UPI / Card
        </text>
        <path d="M74 33h14" stroke="#A7F3D0" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M74 33h14" stroke="#059669" strokeWidth="1.7" strokeLinecap="round" className="packet-flow" />
        <rect x="90" y="14" width="78" height="38" rx="8" fill="#E7F4EB" stroke="#BCE2CB" />
        <text x="129" y="30" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="600" fontFamily="Inter, sans-serif">
          2. Issued
        </text>
        <text x="129" y="43" textAnchor="middle" fill="#047857" fontSize="8.5" fontFamily="ui-monospace, monospace">
          On screen
        </text>
        <path d="M172 33h14" stroke="#A7F3D0" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M172 33h14" stroke="#059669" strokeWidth="1.7" strokeLinecap="round" className="packet-flow" />
        <rect x="188" y="14" width="70" height="38" rx="8" fill="#FFFFFF" stroke="#A7F3D0" />
        <path d="m224 22-4 7h4.5l-2 7 6-8.5H224l2-5.5Z" fill="#059669" />
        <text x="223" y="45" textAnchor="middle" fill="#047857" fontSize="8.5" fontWeight="600" fontFamily="Inter, sans-serif">
          Minutes
        </text>
      </svg>
    </div>
  );
}

/**
 * Section 6: the tagline unpacked. Each card carries an `id` so the hero
 * eyebrow links (#why-compliant …) land on it and trigger a brief highlight.
 */
export function WhyIpStore() {
  const [highlightedId, setHighlightedId] = useState<string | null>(null);
  const timerRef = useRef<number | undefined>();
  const { hash } = useLocation();

  const triggerHighlight = useCallback((id: string) => {
    if (!cardIds.has(id)) return;
    setHighlightedId(id);
    window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setHighlightedId(null), 1600);
  }, []);

  useEffect(() => {
    if (hash) triggerHighlight(hash.slice(1));
  }, [hash, triggerHighlight]);

  useEffect(() => {
    const onCustomHighlight = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      if (detail) triggerHighlight(detail);
    };

    const onHashChange = () => {
      const id = window.location.hash.slice(1);
      if (id) triggerHighlight(id);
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
    <section id="why-ip-store" className="scroll-mt-[88px] border-b border-line bg-gradient-to-b from-[#F4F5F7] to-[#F8FAFC] py-16 sm:py-20">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="eyebrow">{whyIpStore.eyebrow}</p>
          <h2 className="mt-3 h2">{whyIpStore.h2}</h2>
          <p className="mt-4 body-lg">{whyIpStore.sub}</p>
        </div>

        <ScrollableRail
          className="mt-8 pb-1 sm:overflow-visible"
          ariaLabel="Why IP Store pillars"
          hint="Swipe pillars"
        >
          <Reveal className="reveal-stagger flex snap-x snap-mandatory gap-4 sm:grid sm:grid-cols-2">
            {whyIpStore.cards.map((card) => {
              const isHighlighted = highlightedId === card.id;
              return (
                <article
                  key={card.id}
                  id={card.id}
                  className={cn(
                    'group card flex w-[84%] max-w-[330px] shrink-0 snap-start scroll-mt-[88px] flex-col justify-between p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md sm:w-auto sm:max-w-none sm:p-7',
                    isHighlighted && 'ring-2 ring-emerald-500/60 -translate-y-0.5 shadow-md bg-emerald-50/40',
                  )}
                >
                  <div>
                    <div className="flex items-baseline gap-2.5">
                      <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-green-700">
                        {card.title}
                      </h3>
                      <span aria-hidden="true" className="h-px flex-1 bg-line" />
                    </div>
                    <p className="mt-3 h3 leading-snug text-ink">{card.lead}</p>
                    <p className="mt-2.5 body-sm">{card.body}</p>
                    <PillarSvg id={card.id} />
                  </div>
                  {card.link ? (
                    <SmartLink to={card.link.to} className="link-underline mt-4 inline-flex text-base">
                      {card.link.label}
                    </SmartLink>
                  ) : null}
                </article>
              );
            })}
          </Reveal>
        </ScrollableRail>
      </div>
    </section>
  );
}
