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
 * Shared top block for content pages. Left-aligned headline column with an
 * optional right-hand panel; the grid is asymmetric so nothing sits centred.
 */
export function PageHeader({ eyebrow, title, intro, aside, className }: PageHeaderProps) {
  return (
    <section className={cn('relative overflow-x-clip overflow-y-visible border-b border-line bg-paper', className)}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-noise opacity-50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-mint/60 blur-[100px]"
      />
      <div className="shell relative pb-12 pt-8 sm:pb-16 sm:pt-12 lg:pt-14">
        <div className={cn('grid gap-10 lg:items-start', aside ? 'lg:grid-cols-[1.25fr_0.75fr]' : '')}>
          <div className="min-w-0">
            {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
            <h1 className="h1 mt-3 max-w-[22ch]">{title}</h1>
            <div className="body-lg mt-5 max-w-3xl">{intro}</div>
          </div>
          {aside ? <div className="min-w-0 max-w-full lg:pt-2">{aside}</div> : null}
        </div>
      </div>
    </section>
  );
}
