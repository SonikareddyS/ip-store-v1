import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
  disabled?: boolean;
}

/**
 * Cursor-reactive 3D tilt container using GPU-only transforms.
 * Automatically disables on coarse pointers and when prefers-reduced-motion is active.
 */
export function TiltCard({ children, className, maxTilt = 3.5, disabled = false }: TiltCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const frameRef = useRef<number | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });
  const [canTilt, setCanTilt] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarse = window.matchMedia('(pointer: coarse)').matches;
    setCanTilt(!reduced && !coarse && !disabled);
  }, [disabled]);

  useEffect(() => {
    return () => {
      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    };
  }, []);

  const handleMouseMove = useCallback(
    (event: React.MouseEvent<HTMLDivElement>) => {
      if (!canTilt || !ref.current) return;
      const target = event.target as HTMLElement | null;
      // Stabilize hit targets: flatten slightly when hovering interactive buttons/inputs/links
      const overInteractive = Boolean(target?.closest('button, a, input, select, label'));
      const rect = ref.current.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      const scale = overInteractive ? 0.35 : 1;
      const nextRx = Number((-py * maxTilt * 2 * scale).toFixed(2));
      const nextRy = Number((px * maxTilt * 2 * scale).toFixed(2));

      if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
      frameRef.current = requestAnimationFrame(() => {
        setTilt({ rx: nextRx, ry: nextRy, active: true });
      });
    },
    [canTilt, maxTilt],
  );

  const handleMouseLeave = useCallback(() => {
    if (frameRef.current !== null) cancelAnimationFrame(frameRef.current);
    setTilt({ rx: 0, ry: 0, active: false });
  }, []);

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('perspective-1200', className)}
    >
      <div
        className="tilt-surface h-full"
        style={
          canTilt && tilt.active
            ? {
                transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translate3d(0, -2px, 0)`,
                transitionDuration: '120ms',
              }
            : {
                transform: 'rotateX(0deg) rotateY(0deg) translate3d(0, 0, 0)',
              }
        }
      >
        {children}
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
 * identical dimensions with zero layout shift and proper backface hiding.
 */
export function FlipCard3D({ flipped, front, back, className }: FlipCard3DProps) {
  return (
    <div className={cn('perspective-1200 h-full', className)}>
      <div className="flip-card-inner h-full" data-flipped={flipped}>
        <div
          aria-hidden={flipped}
          className={cn(
            'flip-card-front backface-hidden h-full transition-opacity duration-[420ms] ease-out',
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
            'flip-card-back backface-hidden h-full transition-opacity duration-[420ms] ease-out',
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
