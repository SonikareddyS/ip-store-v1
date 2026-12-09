import { useId, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

export interface AccordionItem {
  id: string;
  question: string;
  content: ReactNode;
}

interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string | null;
  className?: string;
}

/** Accessible disclosure list: one panel open at a time, keyboard friendly. */
export function Accordion({ items, defaultOpenId = null, className }: AccordionProps) {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId);
  const baseId = useId();

  return (
    <div className={cn('divide-y divide-line border-y border-line', className)}>
      {items.map((item) => {
        const isOpen = openId === item.id;
        const panelId = `${baseId}-${item.id}-panel`;
        const buttonId = `${baseId}-${item.id}-button`;
        return (
          <div key={item.id}>
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : item.id)}
                className="group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors duration-150 ease-smooth hover:text-ink"
              >
                <span className="font-display text-[16px] font-semibold leading-snug text-ink sm:text-[17px]">{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'relative mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors duration-200 ease-smooth group-hover:border-emerald-500/40 group-hover:text-emerald-700',
                    isOpen && 'border-emerald-600 bg-emerald-600 text-white group-hover:border-emerald-600 group-hover:text-white',
                  )}
                >
                  <span className="h-[1.75px] w-3 rounded-full bg-current" />
                  <span
                    className={cn(
                      'absolute h-3 w-[1.75px] rounded-full bg-current transition-all duration-200 ease-smooth',
                      isOpen && 'rotate-90 scale-y-0 opacity-0',
                    )}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              data-open={isOpen}
              aria-hidden={!isOpen}
              className="accordion-panel"
            >
              <div>
                <div className={cn('pb-6 pr-10 body', !isOpen && 'invisible')}>{item.content}</div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
