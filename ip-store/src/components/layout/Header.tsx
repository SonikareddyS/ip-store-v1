import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { header, routes } from '@/config/siteConfig';
import { useAuth } from '@/context/AuthContext';
import { Logo } from '@/components/layout/Logo';
import { ButtonLink } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

/** Section 1 of the copy deck: logo, six links, one primary CTA. */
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

  return (
    <header
      className={cn(
        'sticky top-0 z-40 border-b transition-all duration-200 ease-smooth',
        scrolled ? 'border-line bg-paper/90 shadow-sm backdrop-blur-md' : 'border-transparent bg-paper',
      )}
    >
      <div className="shell flex h-[68px] items-center justify-between gap-6">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {navItems.map((item) => {
            const to = item.to ?? '#';
            // Hash targets (e.g. /#pricing) are not routes, so they never show
            // an active state.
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
                className={({ isActive }) => cn('nav-link', isActive && 'bg-ink/5 text-ink')}
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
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
          <ButtonLink to={routes.getIp} size="sm" className="ml-1">
            {header.cta.label}
          </ButtonLink>
        </div>

        <button
          type="button"
          className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-white transition-colors duration-200 ease-smooth hover:border-ink/25 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="flex flex-col gap-[3px]">
            <span className={cn('h-[1.5px] w-4 bg-ink transition-transform duration-200', open && 'translate-y-[4.5px] rotate-45')} />
            <span className={cn('h-[1.5px] w-4 bg-ink transition-opacity duration-200', open && 'opacity-0')} />
            <span className={cn('h-[1.5px] w-4 bg-ink transition-transform duration-200', open && '-translate-y-[4.5px] -rotate-45')} />
          </span>
        </button>
      </div>

      {open ? (
        <div id="mobile-nav" className="animate-slide-panel border-t border-line bg-paper px-5 pb-5 pt-3 lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col">
            {(status === 'authenticated' ? navItems : header.nav).map((item) => (
              <Link
                key={item.label}
                to={item.to ?? '#'}
                className="border-b border-line/70 py-3 text-[15px] font-medium text-ink transition-colors duration-200 ease-smooth hover:text-green-700"
              >
                {item.label}
              </Link>
            ))}
            {status === 'authenticated' ? (
              <>
                <Link
                  to={routes.dashboard}
                  className="border-b border-line/70 py-3 text-[15px] font-medium text-ink transition-colors duration-200 ease-smooth hover:text-green-700"
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => void signOut()}
                  className="border-b border-line/70 py-3 text-left text-[15px] font-medium text-ink transition-colors duration-200 ease-smooth hover:text-green-700"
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
