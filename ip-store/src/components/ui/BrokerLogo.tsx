import { cn } from '@/lib/cn';

interface BrokerLogoProps {
  id: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  sm: 'h-7 w-7 rounded-lg',
  md: 'h-9 w-9 rounded-xl',
  lg: 'h-11 w-11 rounded-xl',
};

/**
 * Distinct vector brand emblems for each supported Indian broker.
 */
export function BrokerLogo({ id, size = 'md', className }: BrokerLogoProps) {
  const wrapClass = cn(
    'grid shrink-0 place-items-center border bg-white shadow-sm transition-transform duration-200',
    sizeMap[size],
    className,
  );

  switch (id) {
    case 'zerodha':
      return (
        <span className={cn(wrapClass, 'border-sky-200/90 bg-sky-50/70')} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M5 18.5 14.5 9l4.5 4.5-9.5 5H5Z" fill="#0284C7" />
            <path d="M5 10.5 11.5 4H19l-7.5 7.5L5 10.5Z" fill="#F97316" />
          </svg>
        </span>
      );

    case 'upstox':
      return (
        <span className={cn(wrapClass, 'border-indigo-200/90 bg-indigo-50/70')} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path
              d="M6.5 6.5v7.2a5.5 5.5 0 0 0 11 0V9.5"
              stroke="#4F46E5"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <path d="m14.5 10.5 3-3.5 3 3.5" stroke="#7C3AED" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      );

    case 'angel-one':
      return (
        <span className={cn(wrapClass, 'border-amber-200/90 bg-amber-50/80')} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="m4.5 17.5 7.5-12 7.5 12h-3.6L12 10.6l-3.9 6.9H4.5Z" fill="#F59E0B" />
            <path d="M9.4 17.5 12 13l2.6 4.5H9.4Z" fill="#0F172A" />
          </svg>
        </span>
      );

    case 'dhan':
      return (
        <span className={cn(wrapClass, 'border-emerald-200/90 bg-emerald-50/80')} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="4" width="16" height="16" rx="4" fill="#059669" />
            <path
              d="M9 8h3.5a3.5 3.5 0 0 1 0 7H9V8Z"
              stroke="#FFFFFF"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      );

    case 'fyers':
      return (
        <span className={cn(wrapClass, 'border-blue-200/90 bg-blue-50/80')} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M6 6.5h12l-3.2 4H6v-4Z" fill="#2563EB" />
            <path d="M6 12.5h9l-3 4H6v-4Z" fill="#0EA5E9" />
            <rect x="6" y="6.5" width="3.5" height="12" rx="1" fill="#1D4ED8" />
          </svg>
        </span>
      );

    case 'kotak-neo':
      return (
        <span className={cn(wrapClass, 'border-rose-200/90 bg-rose-50/80')} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="9" cy="12" r="4.5" stroke="#E11D48" strokeWidth="2.3" />
            <circle cx="15" cy="12" r="4.5" stroke="#1E3A8A" strokeWidth="2.3" />
          </svg>
        </span>
      );

    case 'groww':
      return (
        <span className={cn(wrapClass, 'border-teal-200/90 bg-teal-50/80')} aria-hidden="true">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="8" fill="#10B981" />
            <path d="M4.2 13.5a8 8 0 0 0 15.6 0H4.2Z" fill="#38BDF8" />
          </svg>
        </span>
      );

    default:
      return (
        <span className={cn(wrapClass, 'border-slate-200 bg-slate-50 font-display text-xs font-bold text-slate-800')} aria-hidden="true">
          {id.slice(0, 2).toUpperCase()}
        </span>
      );
  }
}
