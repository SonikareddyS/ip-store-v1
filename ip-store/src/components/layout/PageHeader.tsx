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
    <section className={cn('bg-fintech-hero relative overflow-x-clip border-b border-slate-200', className)}>
      <div className="shell relative pb-12 pt-10 sm:pb-16 sm:pt-14 lg:pt-16">
        <div className={cn('grid gap-10 lg:items-start', aside ? 'lg:grid-cols-[1.25fr_0.75fr]' : '')}>
          <div className="min-w-0 animate-rise-in">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1 className="h1 mt-3 max-w-[22ch]">{title}</h1>
            <div className="body-lg mt-5 max-w-3xl">{intro}</div>
          </div>
          {aside ? (
            <div
              className="min-w-0 max-w-full animate-rise-in lg:pt-2"
              style={{ animationDelay: '90ms' }}
            >
              {aside}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
