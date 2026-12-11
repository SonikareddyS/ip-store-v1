import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  disabled?: boolean;
  float?: boolean;
  tone?: 'light' | 'dark';
}

/**
 * Cursor-reactive 3D tilt container using GPU-only transforms and a subtle
 * pointer-tracked specular sheen. Clamped to ±4deg, springs cleanly back
 * to 0deg on mouse leave, never shifts inner text on click, keeps overlay
 * opacity low so text stays crisp, and disables on coarse pointers or
 * prefers-reduced-motion.
 */
export function TiltCard({
  children,
  className,
  maxTilt = 3.5,
  disabled = false,
  float = false,
  tone = 'light',
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  const [lifted, setLifted] = useState(false);
  const [canTilt, setCanTilt] = useState(false);

  const clampedMaxTilt = Math.min(4, Math.max(0, maxTilt));

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    setCanTilt(!reduced && !coarse && !disabled && clampedMaxTilt > 0);
  }, [disabled, clampedMaxTilt]);

  const resetPosition = useCallback(() => {
    if (frameRef.current !== null) {
      cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    setLifted(false);
    setTilt((prev) => (prev.active || prev.rx !== 0 || prev.ry !== 0 ? { ...prev, rx: 0, ry: 0, active: false } : prev));
  }, []);

  useEffect(() => {
    window.addEventListener('blur', resetPosition);
    return () => {
      window.removeEventListener('blur', resetPosition);
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, [resetPosition]);

  const handlePointerEnter = useCallback(() => {
    if (disabled) return;
    setLifted(true);
  }, [disabled]);

  const handlePointerDown = useCallback(() => {
    if (disabled) return;
    setLifted(true);
  }, [disabled]);

  const handlePointerUp = useCallback((event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') {
      resetPosition();
    }
  }, [resetPosition]);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (!canTilt || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const nx = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
      const ny = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));
      const px = nx - 0.5;
      const py = ny - 0.5;

      const nextRx = Number(Math.max(-clampedMaxTilt, Math.min(clampedMaxTilt, -py * clampedMaxTilt * 2)).toFixed(2));
      const nextRy = Number(Math.max(-clampedMaxTilt, Math.min(clampedMaxTilt, px * clampedMaxTilt * 2)).toFixed(2));
      const gx = Number((nx * 100).toFixed(1));
      const gy = Number((ny * 100).toFixed(1));

      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        setTilt({ rx: nextRx, ry: nextRy, gx, gy, active: true });
      });
    },
    [canTilt, clampedMaxTilt],
  );

  const sheenBackground =
    tone === 'dark'
      ? `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.075), rgba(16,185,129,0.055) 44%, transparent 74%)`
      : `radial-gradient(360px circle at ${tilt.gx}% ${tilt.gy}%, rgba(16,185,129,0.055), rgba(15,23,42,0.02) 44%, transparent 74%)`;

  return (
    <div
      ref={ref}
      data-lifted={!disabled && lifted ? 'true' : 'false'}
      onPointerEnter={handlePointerEnter}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={resetPosition}
      onPointerLeave={resetPosition}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetPosition}
      className={cn('perspective-1200 w-full min-w-0 max-w-full', !disabled && 'tilt-hover-float', float && 'float-subtle', className)}
    >
      <div
        className="tilt-surface relative h-full w-full min-w-0 max-w-full"
        style={
          canTilt && tilt.active
            ? {
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(0, 0, 0)`,
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                transitionDuration: '160ms',
              }
            : {
                transform: 'rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)',
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                transitionDuration: '340ms',
              }
        }
      >
        {children}
        {canTilt ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10 rounded-2xl transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: sheenBackground,
            }}
          />
        ) : null}
      </div>
    </div>
  );
}

interface FlipCard3DProps {
  flipped: boolean;
  front: ReactNode;
  back: ReactNode;
  className?: string;
}

/**
 * Reusable Y-axis 3D flip card. Uses CSS grid stacking so front and back share
 * identical dimensions with zero layout shift, strict backface hiding, and clean
 * opacity crossfade so inactive face text never bleeds through.
 */
export function FlipCard3D({ flipped, front, back, className }: FlipCard3DProps) {
  return (
    <div className={cn('perspective-1200 h-full w-full min-w-0 max-w-full', className)}>
      <div className="flip-card-inner preserve-3d h-full w-full min-w-0 max-w-full" data-flipped={flipped}>
        <div
          aria-hidden={flipped}
          className={cn(
            'flip-card-front backface-hidden h-full w-full min-w-0 max-w-full transition-opacity duration-200 ease-out',
            flipped
              ? 'pointer-events-none select-none opacity-0 delay-150'
              : 'pointer-events-auto opacity-100 delay-200',
          )}
        >
          {front}
        </div>
        <div
          aria-hidden={!flipped}
          className={cn(
            'flip-card-back backface-hidden h-full w-full min-w-0 max-w-full transition-opacity duration-200 ease-out',
            flipped
              ? 'pointer-events-auto opacity-100 delay-200'
              : 'pointer-events-none select-none opacity-0 delay-150',
          )}
        >
          {back}
        </div>
      </div>
    </div>
  );
}
