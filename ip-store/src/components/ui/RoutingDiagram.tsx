import { useState } from 'react';
import { TiltCard } from '@/components/ui/Card3D';
import { cn } from '@/lib/cn';

/**
 * Architectural 3-node routing diagram showing how orders flow from a trader's
 * code or algo tool through their dedicated static IP to the broker's API.
 * Includes pointer-reactive 3D tilt, interactive node highlight, and smooth
 * traveling signal pulse indicators along the links.
 */
export function RoutingDiagram({
  className,
  variant = 'light',
}: {
  className?: string;
  variant?: 'light' | 'tinted';
}) {
  const [activeNode, setActiveNode] = useState<0 | 1 | 2>(1);

  return (
    <TiltCard maxTilt={3} className={className}>
      <div
        className={cn(
          'fx-card relative overflow-hidden p-6 sm:p-7',
          variant === 'tinted' ? 'bg-white' : 'bg-white',
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="eyebrow text-slate-600">How orders reach your broker</span>
          <span className="font-mono text-xs font-semibold text-emerald-700">
            One fixed source IP · Dedicated exit
          </span>
        </div>

        {/* Horizontal / responsive 3-node routing flow */}
        <div className="mt-6 grid items-stretch gap-4 md:grid-cols-[1fr_auto_1.2fr_auto_1fr]">
          {/* Node 1: Trader setup */}
          <button
            type="button"
            onMouseEnter={() => setActiveNode(0)}
            onClick={() => setActiveNode(0)}
            aria-pressed={activeNode === 0}
            className={cn(
              'flex min-w-0 flex-col justify-between rounded-2xl border bg-white p-5 text-left transition-all duration-300 ease-smooth',
              activeNode === 0
                ? 'border-emerald-500/70 shadow-[0_12px_28px_-12px_rgba(5,150,105,0.22)] ring-1 ring-emerald-500/20'
                : 'border-slate-200/90 shadow-xs hover:border-slate-300',
            )}
          >
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  'grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-colors duration-200',
                  activeNode === 0
                    ? 'border-emerald-500 bg-emerald-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-700',
                )}
              >
                <svg width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <rect x="2" y="3" width="12" height="8.5" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
                  <path d="M5.5 14h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="font-display text-[15px] font-semibold text-ink">Your trading setup</p>
                <p className="text-[13px] text-slate-500">Python script or algo tool</p>
              </div>
            </div>
            <p className="mt-3.5 truncate border-t border-slate-100 pt-3 font-mono text-xs text-slate-600">
              Home Wi-Fi · Laptop · VPS
            </p>
          </button>

          {/* Connector 1 */}
          <div className="flex flex-col items-center justify-center gap-1.5 text-center" aria-hidden="true">
            <span className="font-mono text-xs font-medium text-slate-600">
              HTTPS / SOCKS5
            </span>
            <svg
              width="58"
              height="16"
              viewBox="0 0 58 16"
              fill="none"
              className="hidden text-emerald-600 md:block"
            >
              <path d="M2 8h48" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M2 8h48" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
              <circle cx="4" cy="8" r="2.8" fill="#10B981" className="packet-pulse-x" />
              <path d="m47.5 4.5 4.5 3.5-4.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg
              width="16"
              height="26"
              viewBox="0 0 16 26"
              fill="none"
              className="text-emerald-600 md:hidden"
            >
              <path d="M8 2v19" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M8 2v19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
              <circle cx="8" cy="4" r="2.6" fill="#10B981" className="packet-pulse-y" />
              <path d="m4.5 18.5 3.5 4.5 3.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Node 2: Dedicated IP Store gateway */}
          <button
            type="button"
            onMouseEnter={() => setActiveNode(1)}
            onClick={() => setActiveNode(1)}
            aria-pressed={activeNode === 1}
            className={cn(
              'surface-dark relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-5 text-left text-white transition-all duration-300 ease-smooth',
              activeNode === 1 && 'border-emerald-400/55 ring-1 ring-emerald-400/25',
            )}
          >
            <div
              aria-hidden="true"
              className="flow-beam pointer-events-none absolute -top-16 left-0 h-36 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
            />
            <div className="relative flex items-center justify-between gap-2">
              <span className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-emerald-400">
                IP Store Gateway
              </span>
              <span className="font-mono text-xs text-slate-400">Dedicated</span>
            </div>
            <p className="relative mt-2.5 break-anywhere font-mono text-xl font-semibold tracking-tight text-white num">
              103.x.x.x
            </p>
            <p className="relative mt-2.5 border-t border-white/10 pt-2.5 text-[13px] text-slate-300">
              Same IP on every request · Used only by you
            </p>
          </button>

          {/* Connector 2 */}
          <div className="flex flex-col items-center justify-center gap-1.5 text-center" aria-hidden="true">
            <span className="font-mono text-xs font-semibold text-emerald-700">
              Whitelisted IP
            </span>
            <svg
              width="58"
              height="16"
              viewBox="0 0 58 16"
              fill="none"
              className="hidden text-emerald-600 md:block"
            >
              <path d="M2 8h48" stroke="#A7F3D0" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M2 8h48" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
              <circle cx="4" cy="8" r="2.8" fill="#059669" className="packet-pulse-x packet-pulse-delay" />
              <path d="m47.5 4.5 4.5 3.5-4.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg
              width="16"
              height="26"
              viewBox="0 0 16 26"
              fill="none"
              className="text-emerald-600 md:hidden"
            >
              <path d="M8 2v19" stroke="#A7F3D0" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M8 2v19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
              <circle cx="8" cy="4" r="2.6" fill="#059669" className="packet-pulse-y packet-pulse-delay" />
              <path d="m4.5 18.5 3.5 4.5 3.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          {/* Node 3: Broker API */}
          <button
            type="button"
            onMouseEnter={() => setActiveNode(2)}
            onClick={() => setActiveNode(2)}
            aria-pressed={activeNode === 2}
            className={cn(
              'flex min-w-0 flex-col justify-between rounded-2xl border bg-white p-5 text-left transition-all duration-300 ease-smooth',
              activeNode === 2
                ? 'border-emerald-500/70 shadow-[0_12px_28px_-12px_rgba(5,150,105,0.22)] ring-1 ring-emerald-500/20'
                : 'border-slate-200/90 shadow-xs hover:border-slate-300',
            )}
          >
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  'grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-colors duration-200',
                  activeNode === 2
                    ? 'border-emerald-500 bg-emerald-600 text-white'
                    : 'border-emerald-200 bg-emerald-50 text-emerald-700',
                )}
              >
                <svg width="17" height="17" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M8 2.2 13 4.5v3.4c0 3.2-2.1 5.4-5 6.1-2.9-.7-5-2.9-5-6.1V4.5l5-2.3Z" stroke="currentColor" strokeWidth="1.4" />
                  <path d="m5.8 8.1 1.6 1.6 3-3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <div className="min-w-0">
                <p className="font-display text-[15px] font-semibold text-ink">Broker order API</p>
                <p className="text-[13px] text-slate-500">Zerodha, Upstox, Dhan &amp; more</p>
              </div>
            </div>
            <p className="mt-3.5 truncate border-t border-slate-100 pt-3 font-mono text-xs font-semibold text-emerald-700">
              IP check passed ✓
            </p>
          </button>
        </div>
      </div>
    </TiltCard>
  );
}
