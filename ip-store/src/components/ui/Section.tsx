import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  tone?: 'paper' | 'white' | 'ink' | 'mint';
  size?: 'sm' | 'md' | 'lg';
  /** Hairline at the bottom edge, matching the deck's section rhythm. */
  divider?: boolean;
}

const tones = {
  paper: 'bg-paper text-body',
  white: 'bg-white text-body',
  ink: 'bg-ink text-white',
  mint: 'bg-mint text-body',
};

const sizes = {
  sm: 'py-12 sm:py-16',
  md: 'py-14 sm:py-20',
  lg: 'py-16 sm:py-24',
};

export function Section({ id, children, className, tone = 'paper', size = 'md', divider }: SectionProps) {
  return (
    <section
      id={id}
      className={cn('scroll-mt-[88px]', tones[tone], sizes[size], divider && 'border-b border-line', className)}
    >
      <div className="shell">{children}</div>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  sub?: string;
  tone?: 'light' | 'dark';
  as?: 'h1' | 'h2';
  className?: string;
  /** Optional right-hand slot (controls, links). Keeps the row left-aligned. */
  aside?: ReactNode;
}

/**
 * Section heading. Always left-aligned: the deck writes headings as statements,
 * and the site reads left to right without centred blocks.
 */
export function SectionHeading({
  eyebrow,
  title,
  sub,
  tone = 'light',
  as = 'h2',
  className,
  aside,
}: SectionHeadingProps) {
  const Heading = as;

  return (
    <div className={cn('flex flex-col gap-6 md:flex-row md:items-end md:justify-between', className)}>
      <div className="max-w-3xl">
        {eyebrow ? (
          <p className={cn('eyebrow mb-3', tone === 'dark' && 'text-green-300')}>{eyebrow}</p>
        ) : null}
        <Heading className={cn('h2', tone === 'dark' && 'text-white')}>{title}</Heading>
        {sub ? (
          <p className={cn('body mt-3 max-w-2xl', tone === 'dark' && 'text-white/80')}>{sub}</p>
        ) : null}
      </div>
      {aside ? <div className="shrink-0">{aside}</div> : null}
    </div>
  );
}
