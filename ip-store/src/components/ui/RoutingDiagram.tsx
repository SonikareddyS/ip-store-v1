import { cn } from '@/lib/cn';

/**
 * Architectural 3-node routing diagram showing how orders flow from a trader's
 * code or algo tool through their dedicated static IP to the broker's API.
 */
export function RoutingDiagram({
  className,
  variant = 'light',
}: {
  className?: string;
  variant?: 'light' | 'tinted';
}) {
  return (
    <div
      className={cn(
        'fx-card relative overflow-hidden p-6 sm:p-7',
        variant === 'tinted' ? 'bg-white/90' : 'bg-white/95',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/45 to-transparent"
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
        <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700">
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
        </div>

        {/* Connector 1 */}
        <div className="flex flex-col items-center justify-center gap-1.5 text-center" aria-hidden="true">
          <span className="font-mono text-xs font-medium text-slate-600">
            HTTPS / SOCKS5
          </span>
          <svg
            width="50"
            height="14"
            viewBox="0 0 50 14"
            fill="none"
            className="hidden text-emerald-600 md:block"
          >
            <path d="M2 7h42" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M2 7h42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
            <path d="m41.5 3.5 4.5 3.5-4.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg
            width="14"
            height="24"
            viewBox="0 0 14 24"
            fill="none"
            className="text-emerald-600 md:hidden"
          >
            <path d="M7 2v17" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M7 2v17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
            <path d="m3.5 16.5 3.5 4.5 3.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Node 2: Dedicated IP Store gateway */}
        <div className="surface-dark flex min-w-0 flex-col justify-between overflow-hidden rounded-2xl bg-[#0B1215] p-5 text-white">
          <div className="flex items-center justify-between gap-2">
            <span className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-emerald-400">
              IP Store Gateway
            </span>
            <span className="font-mono text-xs text-slate-400">Dedicated</span>
          </div>
          <p className="mt-2.5 break-anywhere font-mono text-xl font-semibold tracking-tight text-white num">
            103.x.x.x
          </p>
          <p className="mt-2.5 border-t border-white/10 pt-2.5 text-[13px] text-slate-300">
            Same IP on every request · Used only by you
          </p>
        </div>

        {/* Connector 2 */}
        <div className="flex flex-col items-center justify-center gap-1.5 text-center" aria-hidden="true">
          <span className="font-mono text-xs font-semibold text-emerald-700">
            Whitelisted IP
          </span>
          <svg
            width="50"
            height="14"
            viewBox="0 0 50 14"
            fill="none"
            className="hidden text-emerald-600 md:block"
          >
            <path d="M2 7h42" stroke="#A7F3D0" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M2 7h42" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
            <path d="m41.5 3.5 4.5 3.5-4.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <svg
            width="14"
            height="24"
            viewBox="0 0 14 24"
            fill="none"
            className="text-emerald-600 md:hidden"
          >
            <path d="M7 2v17" stroke="#A7F3D0" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M7 2v17" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
            <path d="m3.5 16.5 3.5 4.5 3.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>

        {/* Node 3: Broker API */}
        <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700">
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
        </div>
      </div>
    </div>
  );
}
