import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'accent' | 'outline' | 'ghost' | 'mint' | 'inverse';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex max-w-full items-center justify-center gap-2 whitespace-normal text-center sm:whitespace-nowrap shrink-0 rounded-lg font-medium transition-all duration-150 ease-smooth active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50';

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-white shadow-sm hover:bg-slate-800',
  accent: 'bg-green text-white shadow-sm hover:bg-green-700',
  outline: 'border border-slate-300 bg-white text-ink hover:border-slate-400 hover:bg-slate-50',
  ghost: 'text-slate-700 hover:bg-slate-100 hover:text-ink',
  mint: 'bg-mint text-green-700 border border-mint-300 hover:bg-mint-200',
  inverse: 'bg-white/10 text-white border border-white/20 hover:bg-white/15',
};

const sizes: Record<Size, string> = {
  sm: 'px-3.5 py-2 text-[13.5px]',
  md: 'px-4 py-2.5 text-[14.5px]',
  lg: 'px-6 py-3 text-[15px]',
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
