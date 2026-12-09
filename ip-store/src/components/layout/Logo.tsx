import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';
import { brand, routes } from '@/config/siteConfig';

interface LogoProps {
  tone?: 'dark' | 'light';
  size?: 'sm' | 'md';
  showTagline?: boolean;
  className?: string;
}

/**
 * Geometric fintech wordmark for IP Store. Clicking navigates to `/` and scrolls to top.
 */
export function Logo({ tone = 'dark', size = 'md', showTagline = false, className }: LogoProps) {
  const handleClick = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <Link
      to={routes.home}
      onClick={handleClick}
      className={cn(
        'group inline-flex shrink-0 cursor-pointer flex-col rounded-lg leading-none focus-visible:outline-none',
        className,
      )}
      aria-label={`${brand.name} — ${brand.tagline}`}
    >
      <span className="inline-flex items-center gap-2.5 whitespace-nowrap">
        <span
          aria-hidden="true"
          className={cn(
            'grid h-7 w-7 shrink-0 place-items-center rounded-lg border transition-all duration-200 ease-smooth group-hover:scale-105',
            tone === 'dark'
              ? 'border-slate-900 bg-ink text-emerald-400 group-hover:bg-slate-800'
              : 'border-white/20 bg-white/10 text-emerald-300',
          )}
        >
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
            <rect x="2" y="2" width="5" height="5" rx="1" stroke="currentColor" strokeWidth="1.6" />
            <rect x="9" y="9" width="5" height="5" rx="1" fill="currentColor" />
            <path d="M7 4.5h3.5a1 1 0 0 1 1 1V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </span>
        <span
          className={cn(
            'font-display font-bold tracking-[-0.025em] whitespace-nowrap',
            size === 'md' ? 'text-[18px]' : 'text-[16px]',
            tone === 'dark' ? 'text-ink' : 'text-white',
          )}
        >
          {brand.name}
        </span>
      </span>
      {showTagline ? (
        <span
          className={cn(
            'mt-1 whitespace-nowrap font-display text-[9px] font-semibold uppercase tracking-[0.07em] leading-none sm:text-[9.5px]',
            tone === 'dark' ? 'text-slate-600' : 'text-slate-400',
          )}
        >
          {brand.tagline}
        </span>
      ) : null}
    </Link>
  );
}
