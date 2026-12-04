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
                className="group flex w-full items-start justify-between gap-6 py-5 text-left transition-colors duration-200 ease-out hover:text-green-700 active:scale-[0.998]"
              >
                <span className="text-[16.5px] font-medium leading-snug sm:text-[17px]">{item.question}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    'mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-line text-slate-600 transition-all duration-200 ease-out group-hover:border-emerald-500/50 group-hover:text-green-700',
                    isOpen && 'rotate-45 border-emerald-500/50 bg-mint text-green-700',
                  )}
                >
                  <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
                    <path d="M6 1v10M1 6h10" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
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
