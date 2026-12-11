import { useState } from 'react';
import { TiltCard } from '@/components/ui/Card3D';
import { cn } from '@/lib/cn';

/**
 * Architectural 3-node routing diagram showing how orders flow from a trader's
 * code or algo tool through their dedicated static IP to the broker's API.
 * Supports light, tinted, and deep obsidian-emerald dark console variants.
 */
export function RoutingDiagram({
  className,
  variant = 'light',
}: {
  className?: string;
  variant?: 'light' | 'tinted' | 'dark';
}) {
  const [activeNode, setActiveNode] = useState<0 | 1 | 2>(1);
  const isDark = variant === 'dark';

  return (
    <TiltCard maxTilt={3} tone={isDark ? 'dark' : 'light'} className={className}>
      <div
        className={cn(
          'relative w-full min-w-0 overflow-hidden rounded-2xl p-4 sm:p-7',
          isDark
            ? 'surface-dark bg-fintech-grid-dark text-white'
            : 'fx-card bg-white',
        )}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/55 to-transparent"
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={cn(
              'eyebrow',
              isDark ? 'text-emerald-400' : 'text-slate-600',
            )}
          >
            How orders reach your broker
          </span>
          <span
            className={cn(
              'inline-flex items-center rounded-full px-3 py-1 font-mono text-xs font-semibold',
              isDark
                ? 'border border-emerald-400/25 bg-emerald-500/10 text-emerald-300'
                : 'border border-emerald-200 bg-emerald-50 text-emerald-700',
            )}
          >
            One fixed source IP · Dedicated exit
          </span>
        </div>

        {/* Horizontal / responsive 3-node routing flow */}
        <div className="mt-6 grid grid-cols-1 items-stretch gap-4 md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1.2fr)_auto_minmax(0,1fr)]">
          {/* Node 1: Trader setup */}
          <button
            type="button"
            onMouseEnter={() => setActiveNode(0)}
            onClick={() => setActiveNode(0)}
            aria-pressed={activeNode === 0}
            className={cn(
              'flex min-w-0 flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 ease-smooth',
              isDark
                ? activeNode === 0
                  ? 'border-emerald-400/60 bg-white/[0.08] ring-1 ring-emerald-400/25'
                  : 'border-white/12 bg-white/[0.035] hover:border-white/25 hover:bg-white/[0.06]'
                : activeNode === 0
                  ? 'border-emerald-500/70 bg-white shadow-[0_12px_28px_-12px_rgba(5,150,105,0.22)] ring-1 ring-emerald-500/20'
                  : 'border-slate-200/90 bg-white shadow-xs hover:border-slate-300',
            )}
          >
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  'grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-colors duration-200',
                  isDark
                    ? activeNode === 0
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                      : 'border-white/15 bg-white/[0.06] text-slate-200'
                    : activeNode === 0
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
                <p className={cn('font-display text-[15px] font-semibold', isDark ? 'text-white' : 'text-ink')}>
                  Your trading setup
                </p>
                <p className={cn('text-[13px]', isDark ? 'text-slate-300' : 'text-slate-500')}>
                  Python script or algo tool
                </p>
              </div>
            </div>
            <p
              className={cn(
                'mt-3.5 truncate border-t pt-3 font-mono text-xs',
                isDark ? 'border-white/10 text-slate-300' : 'border-slate-100 text-slate-600',
              )}
            >
              Home Wi-Fi · Laptop · VPS
            </p>
          </button>

          {/* Connector 1 */}
          <div className="flex flex-col items-center justify-center gap-1.5 text-center" aria-hidden="true">
            <span className={cn('font-mono text-xs font-medium', isDark ? 'text-slate-300' : 'text-slate-600')}>
              HTTPS / SOCKS5
            </span>
            <svg
              width="58"
              height="16"
              viewBox="0 0 58 16"
              fill="none"
              className={cn('hidden md:block', isDark ? 'text-emerald-400' : 'text-emerald-600')}
            >
              <path d="M2 8h48" stroke={isDark ? 'rgba(148,163,184,0.35)' : '#CBD5E1'} strokeWidth="1.6" strokeLinecap="round" />
              <path d="M2 8h48" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
              <circle cx="4" cy="8" r="2.8" fill="#10B981" className="packet-pulse-x" />
              <path d="m47.5 4.5 4.5 3.5-4.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg
              width="16"
              height="26"
              viewBox="0 0 16 26"
              fill="none"
              className={cn('md:hidden', isDark ? 'text-emerald-400' : 'text-emerald-600')}
            >
              <path d="M8 2v19" stroke={isDark ? 'rgba(148,163,184,0.35)' : '#CBD5E1'} strokeWidth="1.6" strokeLinecap="round" />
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
              'relative flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl p-5 text-left text-white transition-all duration-300 ease-smooth',
              isDark
                ? 'border border-emerald-400/40 bg-[#05070D]/80'
                : 'surface-dark',
              activeNode === 1 && 'border-emerald-400/70 ring-1 ring-emerald-400/35',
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
              <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-emerald-300">
                Dedicated
              </span>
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
            <span className={cn('font-mono text-xs font-semibold', isDark ? 'text-emerald-300' : 'text-emerald-700')}>
              Whitelisted IP
            </span>
            <svg
              width="58"
              height="16"
              viewBox="0 0 58 16"
              fill="none"
              className={cn('hidden md:block', isDark ? 'text-emerald-400' : 'text-emerald-600')}
            >
              <path d="M2 8h48" stroke={isDark ? 'rgba(52,211,153,0.35)' : '#A7F3D0'} strokeWidth="1.6" strokeLinecap="round" />
              <path d="M2 8h48" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
              <circle cx="4" cy="8" r="2.8" fill="#10B981" className="packet-pulse-x packet-pulse-delay" />
              <path d="m47.5 4.5 4.5 3.5-4.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <svg
              width="16"
              height="26"
              viewBox="0 0 16 26"
              fill="none"
              className={cn('md:hidden', isDark ? 'text-emerald-400' : 'text-emerald-600')}
            >
              <path d="M8 2v19" stroke={isDark ? 'rgba(52,211,153,0.35)' : '#A7F3D0'} strokeWidth="1.6" strokeLinecap="round" />
              <path d="M8 2v19" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
              <circle cx="8" cy="4" r="2.6" fill="#10B981" className="packet-pulse-y packet-pulse-delay" />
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
              'flex min-w-0 flex-col justify-between rounded-2xl border p-5 text-left transition-all duration-300 ease-smooth',
              isDark
                ? activeNode === 2
                  ? 'border-emerald-400/60 bg-white/[0.08] ring-1 ring-emerald-400/25'
                  : 'border-white/12 bg-white/[0.035] hover:border-white/25 hover:bg-white/[0.06]'
                : activeNode === 2
                  ? 'border-emerald-500/70 bg-white shadow-[0_12px_28px_-12px_rgba(5,150,105,0.22)] ring-1 ring-emerald-500/20'
                  : 'border-slate-200/90 bg-white shadow-xs hover:border-slate-300',
            )}
          >
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  'grid h-9 w-9 shrink-0 place-items-center rounded-xl border transition-colors duration-200',
                  isDark
                    ? activeNode === 2
                      ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                      : 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300'
                    : activeNode === 2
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
                <p className={cn('font-display text-[15px] font-semibold', isDark ? 'text-white' : 'text-ink')}>
                  Broker order API
                </p>
                <p className={cn('text-[13px]', isDark ? 'text-slate-300' : 'text-slate-500')}>
                  Zerodha, Upstox, Dhan &amp; more
                </p>
              </div>
            </div>
            <p
              className={cn(
                'mt-3.5 truncate border-t pt-3 font-mono text-xs font-semibold',
                isDark ? 'border-white/10 text-emerald-300' : 'border-slate-100 text-emerald-700',
              )}
            >
              IP check passed ✓
            </p>
          </button>
        </div>
      </div>
    </TiltCard>
  );
}
