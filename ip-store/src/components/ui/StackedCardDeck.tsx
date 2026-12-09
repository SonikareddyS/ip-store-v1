import { useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export type DeckTone = 'mint' | 'indigo' | 'sky' | 'teal';

export interface StackedCardItem {
  id: string;
  step: string;
  tag: string;
  title: string;
  summary: string;
  highlight?: string;
  tone: DeckTone;
  icon: ReactNode;
}

const cardToneStyles: Record<DeckTone, { bg: string; backShell: string; badge: string; iconBox: string }> = {
  mint: {
    bg: 'border-emerald-200 bg-[#F4FBF8]',
    backShell: 'border-emerald-200 bg-[#ECFDF5]',
    badge: 'text-emerald-800',
    iconBox: 'border-emerald-200 bg-white text-emerald-700',
  },
  indigo: {
    bg: 'border-indigo-200 bg-[#F5F7FF]',
    backShell: 'border-indigo-200 bg-[#EEF2FF]',
    badge: 'text-indigo-800',
    iconBox: 'border-indigo-200 bg-white text-indigo-700',
  },
  sky: {
    bg: 'border-sky-200 bg-[#F0F9FF]',
    backShell: 'border-sky-200 bg-[#E0F2FE]',
    badge: 'text-sky-800',
    iconBox: 'border-sky-200 bg-white text-sky-700',
  },
  teal: {
    bg: 'border-teal-200 bg-[#F2FBF9]',
    backShell: 'border-teal-200 bg-[#E6F7F4]',
    badge: 'text-teal-900',
    iconBox: 'border-teal-200 bg-white text-teal-800',
  },
};

interface StackedCardDeckProps {
  items: StackedCardItem[];
  activeIndex?: number;
  onActiveChange?: (index: number) => void;
  className?: string;
}

/**
 * Interactive layered/stacked cards deck. Only the active card renders visible text
 * while behind cards fan cleanly with opaque shells so background text never bleeds through.
 */
export function StackedCardDeck({
  items,
  activeIndex: controlledIndex,
  onActiveChange,
  className,
}: StackedCardDeckProps) {
  const [internalIndex, setInternalIndex] = useState(0);
  const active = controlledIndex ?? internalIndex;

  const setActive = (next: number) => {
    const wrapped = (next + items.length) % items.length;
    setInternalIndex(wrapped);
    onActiveChange?.(wrapped);
  };

  return (
    <div className={cn('perspective-1200 select-none', className)}>
      <div className="preserve-3d relative min-h-[264px] sm:min-h-[252px]">
        {items.map((item, idx) => {
          const offset = (idx - active + items.length) % items.length;
          const isFront = offset === 0;
          const isVisibleBackLayer = offset === 1 || offset === 2;
          const styles = cardToneStyles[item.tone];

          const depthTransform =
            offset === 0
              ? 'perspective(1400px) translate3d(0, 0px, 0px) rotateX(0deg) scale(1)'
              : offset === 1
                ? 'perspective(1400px) translate3d(0, 16px, -44px) rotateX(-3.5deg) scale(0.962)'
                : offset === 2
                  ? 'perspective(1400px) translate3d(0, 30px, -84px) rotateX(-6deg) scale(0.924)'
                  : 'perspective(1400px) translate3d(0, 38px, -110px) rotateX(-8deg) scale(0.89)';

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActive(isFront ? active + 1 : idx)}
              aria-current={isFront ? 'true' : undefined}
              aria-hidden={!isFront}
              tabIndex={isFront ? 0 : -1}
              style={{
                transform: depthTransform,
                zIndex: items.length - offset,
              }}
              className={cn(
                'backface-hidden absolute inset-x-0 top-0 flex min-h-[222px] w-full flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-[620ms] ease-spring sm:p-6',
                isFront
                  ? cn(
                      styles.bg,
                      'pointer-events-auto opacity-100 shadow-[0_18px_40px_-12px_rgba(15,23,42,0.16)] ring-1 ring-ink/5',
                    )
                  : isVisibleBackLayer
                    ? cn(styles.backShell, 'pointer-events-none opacity-100 shadow-card')
                    : 'pointer-events-none opacity-0',
              )}
            >
              <div
                className={cn(
                  'transition-opacity duration-200',
                  isFront ? 'opacity-100' : 'pointer-events-none opacity-0 select-none',
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={cn(
                      'grid h-10 w-10 shrink-0 place-items-center rounded-xl border',
                      styles.iconBox,
                    )}
                  >
                    {item.icon}
                  </span>
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold num">
                    <span className={styles.badge}>{item.tag}</span>
                    <span aria-hidden="true" className="text-slate-300">·</span>
                    <span className="text-slate-500">{item.step}</span>
                  </div>
                </div>

                <h3 className="mt-4 font-display text-lg font-semibold leading-snug text-ink sm:text-[19px]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-slate-700">{item.summary}</p>
              </div>

              <div
                className={cn(
                  'mt-4 flex items-center justify-between gap-3 border-t border-slate-200/75 pt-3 text-xs transition-opacity duration-200',
                  isFront ? 'opacity-100' : 'pointer-events-none opacity-0 select-none',
                )}
              >
                <span className={cn('font-medium', styles.badge)}>
                  {item.highlight ?? 'Click card for next →'}
                </span>
                <span className="font-mono text-slate-500">
                  {isFront ? 'Next →' : ''}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Tactile step selector controls underneath */}
      <div className="mt-9 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Select stacked card">
          {items.map((item, idx) => {
            const selected = idx === active;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(idx)}
                className={cn(
                  'whitespace-nowrap rounded-lg px-2.5 py-1 font-mono text-xs font-medium transition-all duration-200 ease-smooth num',
                  selected
                    ? 'bg-ink text-white shadow-xs'
                    : 'bg-white/90 text-slate-600 ring-1 ring-slate-200 hover:text-ink',
                )}
              >
                {item.step}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setActive(active + 1)}
          className="whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors duration-200 ease-smooth hover:border-emerald-500 hover:bg-emerald-50"
        >
          Next card →
        </button>
      </div>
    </div>
  );
}
