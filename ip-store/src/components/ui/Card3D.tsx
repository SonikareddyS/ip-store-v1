import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  disabled?: boolean;
  float?: boolean;
}

/**
 * Cursor-reactive 3D tilt container using GPU-only transforms and a subtle
 * pointer-tracked specular light sheen. Clamped to ±4deg, springs cleanly back
 * to 0deg on mouse leave, never shifts inner text on click, and disables on
 * coarse pointers or prefers-reduced-motion.
 */
export function TiltCard({
  children,
  className,
  maxTilt = 3.5,
  disabled = false,
  float = false,
}: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  const [canTilt, setCanTilt] = useState(false);

  const clampedMaxTilt = Math.min(4, Math.max(0, maxTilt));

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    setCanTilt(!reduced && !coarse && !disabled && clampedMaxTilt > 0);
  }, [disabled, clampedMaxTilt]);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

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

  const handleMouseLeave = useCallback(() => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('perspective-1200', float && 'float-subtle', className)}
    >
      <div
        className="tilt-surface relative h-full"
        style={
          canTilt && tilt.active
            ? {
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(0, 0, 0)`,
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                transitionDuration: '140ms',
              }
            : {
                transform: 'rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)',
                transitionTimingFunction: 'cubic-bezier(0.34, 1.36, 0.64, 1)',
                transitionDuration: '520ms',
              }
        }
      >
        {children}
        {canTilt ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-2xl transition-opacity duration-300"
            style={{
              opacity: tilt.active ? 1 : 0,
              background: `radial-gradient(420px circle at ${tilt.gx}% ${tilt.gy}%, rgba(255,255,255,0.22), rgba(16,185,129,0.08) 38%, transparent 72%)`,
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
    <div className={cn('perspective-1200 h-full', className)}>
      <div className="flip-card-inner preserve-3d h-full" data-flipped={flipped}>
        <div
          aria-hidden={flipped}
          className={cn(
            'flip-card-front backface-hidden h-full transition-opacity duration-200 ease-out',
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
            'flip-card-back backface-hidden h-full transition-opacity duration-200 ease-out',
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
