import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

type Variant = 'quiet' | 'outline' | 'solid';
type Size = 'sm' | 'md';

const variants: Record<Variant, string> = {
  quiet:
    'text-muted hover:bg-ink/5 hover:text-ink focus-visible:bg-ink/5 active:bg-ink/10',
  outline:
    'border border-line bg-white text-muted hover:border-ink/25 hover:text-ink hover:shadow-sm',
  solid: 'bg-ink text-white hover:bg-ink-700',
};

const sizes: Record<Size, string> = {
  sm: 'h-8 w-8',
  md: 'h-9 w-9',
};

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible name and hover tooltip. Required: the icon alone is not a label. */
  label: string;
  variant?: Variant;
  size?: Size;
  /** Renders as a pressed toggle (e.g. password shown). */
  active?: boolean;
  children: ReactNode;
}

/**
 * Square icon-only action. Keeps a 32/36px hit area, an aria-label, a native
 * tooltip, and a visible focus ring so it stays usable by keyboard and touch.
 */
export function IconButton({
  label,
  variant = 'quiet',
  size = 'sm',
  active = false,
  className,
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={active || undefined}
      title={label}
      className={cn(
        'group relative inline-grid place-items-center rounded-lg transition-all duration-200 ease-smooth',
        sizes[size],
        variants[variant],
        active && 'bg-mint text-green-700 hover:bg-mint-200 hover:text-green-700',
        'disabled:pointer-events-none disabled:opacity-40',
        className,
      )}
      {...props}
    >
      {children}
      <span className="sr-only">{label}</span>
    </button>
  );
}
