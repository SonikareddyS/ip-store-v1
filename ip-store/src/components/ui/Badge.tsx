import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Tone = 'neutral' | 'green' | 'amber' | 'red' | 'ink' | 'mint';

const tones: Record<Tone, string> = {
  neutral: 'bg-paper text-slate-700 border-line',
  green: 'bg-mint text-green-700 border-mint-300',
  mint: 'bg-mint-200 text-green-700 border-mint-300',
  amber: 'bg-amber-50 text-amber-800 border-amber-200',
  red: 'bg-red-50 text-red-700 border-red-200',
  ink: 'bg-ink text-white border-ink',
};

export function Badge({
  children,
  tone = 'neutral',
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-sm font-medium leading-none',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

export function Dot({ tone = 'green' }: { tone?: 'green' | 'amber' | 'red' | 'neutral' }) {
  const colors = {
    green: 'bg-green',
    amber: 'bg-amber-500',
    red: 'bg-red-500',
    neutral: 'bg-ink/25',
  };
  return <span className={cn('h-1.5 w-1.5 rounded-full', colors[tone])} aria-hidden="true" />;
}
