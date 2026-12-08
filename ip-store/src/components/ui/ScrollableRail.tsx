import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

/**
 * Reusable horizontal scroll wrapper with crisp touch momentum and subtle
 * previous/next controls for side-flowable card strips and wide tables.
 * Contained strictly inside its container so the document itself never overflows.
 */
export function ScrollableRail({
  children,
  className,
  controlsClassName,
  ariaLabel = 'Scrollable content',
  hint = 'Swipe or scroll sideways',
  desktopControls = false,
}: {
  children: ReactNode;
  className?: string;
  controlsClassName?: string;
  ariaLabel?: string;
  hint?: string;
  desktopControls?: boolean;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const syncScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(maxScroll - el.scrollLeft > 4);
  }, []);

  useEffect(() => {
    syncScrollState();
    const el = scrollerRef.current;
    if (!el) return;

    const onResize = () => syncScrollState();
    window.addEventListener('resize', onResize, { passive: true });
    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== 'undefined') {
      observer = new ResizeObserver(() => syncScrollState());
      observer.observe(el);
    }
    return () => {
      window.removeEventListener('resize', onResize);
      observer?.disconnect();
    };
  }, [syncScrollState]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.max(220, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const hasOverflow = canScrollLeft || canScrollRight;

  return (
    <div className="max-w-full">
      {hasOverflow ? (
        <div
          className={cn(
            'mb-2.5 flex items-center justify-between gap-3 text-xs text-slate-500',
            !desktopControls && 'lg:hidden',
            controlsClassName,
          )}
        >
          <span>{hint}</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              disabled={!canScrollLeft}
              aria-label={`Scroll ${ariaLabel} left`}
              className="grid h-7 w-7 place-items-center rounded-md border border-line bg-white text-ink transition-all duration-200 ease-out hover:border-slate-300 hover:bg-paper disabled:cursor-not-allowed disabled:opacity-40"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              disabled={!canScrollRight}
              aria-label={`Scroll ${ariaLabel} right`}
              className="grid h-7 w-7 place-items-center rounded-md border border-line bg-white text-ink transition-all duration-200 ease-out hover:border-slate-300 hover:bg-paper disabled:cursor-not-allowed disabled:opacity-40"
            >
              →
            </button>
          </div>
        </div>
      ) : null}

      <div
        ref={scrollerRef}
        onScroll={syncScrollState}
        role="region"
        aria-label={ariaLabel}
        className={cn('table-scroll-wrap', className)}
      >
        {children}
      </div>
    </div>
  );
}
