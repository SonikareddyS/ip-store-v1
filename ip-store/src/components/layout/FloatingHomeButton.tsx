import { Link, useLocation } from 'react-router-dom';
import { routes } from '@/config/siteConfig';
import { cn } from '@/lib/cn';

/**
 * Always-accessible sideways Home dock across every route.
 * Clicking navigates directly to `/` and scrolls cleanly to the top.
 */
export function FloatingHomeButton() {
  const { pathname } = useLocation();
  const isHome = pathname === routes.home;

  const handleClick = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <>
      {/* Sideways desktop/tablet dock */}
      <Link
        to={routes.home}
        onClick={handleClick}
        aria-label={isHome ? 'IP Store Home (scroll to top)' : 'Go to IP Store Home page'}
        title={isHome ? 'Back to top' : 'IP Store Home'}
        className={cn(
          'group fixed right-3 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-1.5 rounded-2xl border px-2.5 py-3 shadow-[0_8px_28px_-6px_rgba(15,23,42,0.14)] backdrop-blur-xl transition-all duration-200 ease-smooth md:flex',
          isHome
            ? 'border-emerald-200 bg-white/95 text-emerald-800 hover:-translate-x-0.5 hover:border-emerald-400'
            : 'border-slate-200/95 bg-white/95 text-slate-800 hover:-translate-x-0.5 hover:border-emerald-500/60 hover:text-emerald-800',
        )}
      >
        <span
          aria-hidden="true"
          className="grid h-8 w-8 place-items-center rounded-xl bg-ink text-emerald-400 transition-transform duration-200 ease-spring group-hover:scale-105"
        >
          <svg width="15" height="15" viewBox="0 0 20 20" fill="none">
            <path
              d="M3.5 9.2 10 3.5l6.5 5.7v6.8a1 1 0 0 1-1 1H12.2v-4.5a1 1 0 0 0-1-1H8.8a1 1 0 0 0-1 1V17H4.5a1 1 0 0 1-1-1V9.2Z"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="font-display text-[10px] font-bold tracking-[0.04em] text-slate-700 group-hover:text-emerald-800">
          Home
        </span>
      </Link>

      {/* Compact mobile Home quick-return */}
      {!isHome ? (
        <Link
          to={routes.home}
          onClick={handleClick}
          aria-label="Go to IP Store Home page"
          className="fixed bottom-4 right-4 z-30 inline-flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-white/95 px-3.5 text-xs font-semibold text-ink shadow-[0_10px_28px_-6px_rgba(15,23,42,0.18)] backdrop-blur-md transition-transform duration-200 active:scale-95 md:hidden"
        >
          <span className="grid h-6 w-6 place-items-center rounded-lg bg-ink text-emerald-400">
            <svg width="12" height="12" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M3.5 9.2 10 3.5l6.5 5.7v6.8a1 1 0 0 1-1 1H12.2v-4.5a1 1 0 0 0-1-1H8.8a1 1 0 0 0-1 1V17H4.5a1 1 0 0 1-1-1V9.2Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span>Home</span>
        </Link>
      ) : null}
    </>
  );
}
