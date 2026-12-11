import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { FloatingHomeButton } from '@/components/layout/FloatingHomeButton';

/** Scrolls to top on navigation, or to the anchor when the URL carries one. */
function ScrollManager() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash, key]);

  return null;
}

export function Layout() {
  const location = useLocation();

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" className="min-w-0 w-full flex-1 overflow-x-clip">
        {/* Keyed by path: each route mounts with a short rise-in transition. */}
        <div key={location.pathname} className="route-enter min-w-0 w-full">
          <Outlet />
        </div>
      </main>
      <FloatingHomeButton />
      <Footer />
      <ScrollManager />
    </div>
  );
}
