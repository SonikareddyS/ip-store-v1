import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'accent' | 'outline' | 'ghost' | 'mint' | 'inverse';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg font-medium transition-all duration-200 ease-out active:translate-y-0 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-white hover:bg-ink-700 shadow-sm hover:-translate-y-0.5 hover:shadow-md active:bg-ink-800',
  accent: 'bg-green text-white hover:bg-green-700 shadow-sm hover:-translate-y-0.5 hover:shadow-md active:bg-green-700',
  outline: 'border border-ink/20 bg-white text-ink hover:-translate-y-0.5 hover:border-ink/40 hover:bg-paper/40 hover:shadow-sm active:bg-paper',
  ghost: 'text-ink-700 hover:bg-ink/5 hover:text-ink active:bg-ink/10',
  mint: 'bg-mint text-green-700 border border-mint-300 hover:bg-mint-200 active:bg-mint-300/60',
  inverse: 'bg-white/10 text-white border border-white/25 hover:bg-white/15 active:bg-white/20',
};

const sizes: Record<Size, string> = {
  sm: 'px-3.5 py-2 text-[15px]',
  md: 'px-4 py-2.5 text-[15px]',
  lg: 'px-6 py-3 text-[15.5px]',
};

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  full?: boolean;
}

export function Button({ variant = 'primary', size = 'md', full, className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], full && 'w-full', className)}
      {...props}
    />
  );
}

export interface ButtonLinkProps {
  to: string;
  variant?: Variant;
  size?: Size;
  full?: boolean;
  className?: string;
  children: ReactNode;
  onClick?: () => void;
}

/** Router link that looks like a button; falls back to <a> for hash targets. */
export function ButtonLink({
  to,
  variant = 'primary',
  size = 'md',
  full,
  className,
  children,
  onClick,
}: ButtonLinkProps) {
  const classes = cn(base, variants[variant], sizes[size], full && 'w-full', className);

  if (to.startsWith('#') || to.startsWith('http')) {
    return (
      <a href={to} className={classes} onClick={onClick}>
        {children}
      </a>
    );
  }

  return (
    <Link to={to} className={classes} onClick={onClick}>
      {children}
    </Link>
  );
}
