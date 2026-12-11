import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  intro: ReactNode;
  aside?: ReactNode;
  className?: string;
}

/**
 * Shared top block for content pages with staggered entrance motion on headline
 * copy and optional right-hand summary panel.
 */
export function PageHeader({ eyebrow, title, intro, aside, className }: PageHeaderProps) {
  return (
    <section
      className={cn(
        'bg-fintech-hero bg-fintech-grid-light relative overflow-hidden border-b border-slate-200/80',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura -left-20 -top-24 h-72 w-72 bg-emerald-400/20"
      />
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura -bottom-24 right-4 h-72 w-72 bg-sky-400/20"
        style={{ animationDelay: '-9s' }}
      />
      <div className="shell relative pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pt-16">
        <div className={cn('grid grid-cols-1 gap-10 lg:items-start', aside ? 'lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]' : '')}>
          <div className="min-w-0 animate-rise-in">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1 className="h1 mt-3 max-w-[22ch]">{title}</h1>
            <div className="body-lg mt-5 max-w-3xl">{intro}</div>
          </div>
          {aside ? (
            <div
              className="min-w-0 max-w-full animate-rise-in lg:pt-2"
              style={{ animationDelay: '140ms' }}
            >
              {aside}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
