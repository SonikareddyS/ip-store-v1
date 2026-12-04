import { useCallback, useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { whyIpStore } from '@/config/siteConfig';
import { SmartLink } from '@/components/ui/SmartLink';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';

const cardIds = new Set(whyIpStore.cards.map((card) => card.id));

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
    <section id="why-ip-store" className="scroll-mt-[88px] border-b border-line bg-paper py-16 sm:py-20">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="eyebrow">{whyIpStore.eyebrow}</p>
          <h2 className="mt-3 h2">{whyIpStore.h2}</h2>
          <p className="mt-4 body-lg">{whyIpStore.sub}</p>
        </div>

        <Reveal className="mt-10 grid gap-4 sm:grid-cols-2">
          {whyIpStore.cards.map((card) => {
            const isHighlighted = highlightedId === card.id;
            return (
              <article
                key={card.id}
                id={card.id}
                className={cn(
                  'group card scroll-mt-[88px] p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md sm:p-7',
                  isHighlighted && 'ring-2 ring-emerald-500/60 -translate-y-0.5 shadow-md bg-emerald-50/40',
                )}
              >
                <div className="flex items-baseline gap-2.5">
                  <h3 className="text-[13px] font-semibold uppercase tracking-[0.08em] text-green-700">
                    {card.title}
                  </h3>
                  <span aria-hidden="true" className="h-px flex-1 bg-line" />
                </div>
                <p className="mt-3 h3 leading-snug text-ink">{card.lead}</p>
                <p className="mt-2.5 body-sm">{card.body}</p>
                {card.link ? (
                  <SmartLink to={card.link.to} className="link-underline mt-4 inline-flex text-base">
                    {card.link.label}
                  </SmartLink>
                ) : null}
              </article>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
