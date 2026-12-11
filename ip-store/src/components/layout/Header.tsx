import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { header, routes } from '@/config/siteConfig';
import { useAuth } from '@/context/AuthContext';
import { Logo } from '@/components/layout/Logo';
import { ButtonLink } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

/** Section 1 of the copy deck: clean 3-zone top navigation bar. */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { status, user, signOut } = useAuth();
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = header.nav.filter((item) => item.label !== 'Log in');
  const isHome = location.pathname === routes.home;

  const scrollTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-all duration-300 ease-smooth',
        scrolled
          ? 'border-slate-200/90 bg-white/95 shadow-[0_8px_24px_-16px_rgba(15,23,42,0.14)] backdrop-blur-xl'
          : 'border-slate-200/70 bg-[#EDF4F6]/90 backdrop-blur-lg',
      )}
    >
      <div className="shell flex min-h-[58px] items-center justify-between gap-4 py-1.5 sm:min-h-[68px] sm:gap-6 sm:py-2">
        <Logo showTagline />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {!isHome ? (
            <Link to={routes.home} onClick={scrollTop} className="nav-link">
              Home
            </Link>
          ) : null}
          {navItems.map((item) => {
            const to = item.to ?? '#';
            if (to.includes('#')) {
              return (
                <Link key={item.label} to={to} className="nav-link">
                  {item.label}
                </Link>
              );
            }
            return (
              <NavLink
                key={item.label}
                to={to}
                end={to === routes.brokers || to === routes.help || to === routes.setupGuides}
                className={({ isActive }) =>
                  cn(
                    'nav-link transition-all duration-200 ease-smooth',
                    isActive && 'bg-emerald-50/90 font-semibold text-emerald-900',
                  )
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 lg:flex">
          {status === 'authenticated' ? (
            <>
              <Link to={routes.dashboard} className="nav-link">
                Dashboard
              </Link>
              <button type="button" onClick={() => void signOut()} className="nav-link" title={user?.email}>
                Log out
              </button>
            </>
          ) : (
            <Link to={routes.login} className="nav-link">
              Log in
            </Link>
          )}
          <ButtonLink to={routes.getIp} size="sm">
            {header.cta.label}
          </ButtonLink>
        </div>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 bg-white transition-colors duration-150 ease-smooth hover:border-slate-300 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="flex flex-col gap-[3.5px]">
            <span className={cn('h-[1.5px] w-4 bg-ink transition-transform duration-200', open && 'translate-y-[5px] rotate-45')} />
            <span className={cn('h-[1.5px] w-4 bg-ink transition-opacity duration-200', open && 'opacity-0')} />
            <span className={cn('h-[1.5px] w-4 bg-ink transition-transform duration-200', open && '-translate-y-[5px] -rotate-45')} />
          </span>
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="animate-slide-panel border-t border-slate-200 bg-white px-5 pb-5 pt-3 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {!isHome ? (
              <Link
                to={routes.home}
                onClick={scrollTop}
                className="border-b border-slate-100 py-3 text-[15px] font-medium text-ink transition-colors duration-150 ease-smooth hover:text-green-700"
              >
                Home
              </Link>
            ) : null}
            {(status === 'authenticated' ? navItems : header.nav).map((item) => (
              <Link
                key={item.label}
                to={item.to ?? '#'}
                className="border-b border-slate-100 py-3 text-[15px] font-medium text-ink transition-colors duration-150 ease-smooth hover:text-green-700"
              >
                {item.label}
              </Link>
            ))}
            {status === 'authenticated' ? (
              <>
                <Link
                  to={routes.dashboard}
                  className="border-b border-slate-100 py-3 text-[15px] font-medium text-ink transition-colors duration-150 ease-smooth hover:text-green-700"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="border-b border-slate-100 py-3 text-left text-[15px] font-medium text-ink transition-colors duration-150 ease-smooth hover:text-green-700"
                >
                  Log out
                </button>
              </>
            ) : null}
          </nav>
          <ButtonLink to={routes.getIp} full className="mt-4">
            {header.cta.label}
          </ButtonLink>
        </div>
      ) : null}
    </header>
  );
}
