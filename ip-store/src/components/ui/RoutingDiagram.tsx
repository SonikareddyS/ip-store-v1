import { cn } from '@/lib/cn';

/**
 * Clean visual connection diagram showing how traffic flows from a trader's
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
        'rounded-2xl border border-line p-5 sm:p-6',
        variant === 'tinted'
          ? 'bg-gradient-to-br from-white via-paper to-mint/30'
          : 'bg-paper/70',
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="eyebrow text-slate-600">How orders reach your broker</span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-mint px-2.5 py-0.5 text-xs font-medium text-green-700">
          <span className="h-1.5 w-1.5 rounded-full bg-green-700" />
          One fixed source IP
        </span>
      </div>

      {/* Horizontal / responsive 3-node routing flow */}
      <div className="mt-5 grid items-center gap-3 md:grid-cols-[1fr_auto_1.15fr_auto_1fr]">
        {/* Node 1: Trader setup */}
        <div className="min-w-0 rounded-xl border border-line bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-700">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <rect x="2" y="3" width="12" height="8.5" rx="1.5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M5.5 14h5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">Your trading setup</p>
              <p className="text-xs text-slate-500">Python script or algo tool</p>
            </div>
          </div>
          <p className="mt-2.5 truncate rounded bg-paper px-2 py-1 font-mono text-[11px] text-slate-500">
            Home Wi-Fi · Laptop · VPS
          </p>
        </div>

        {/* Connector 1 */}
        <div className="flex flex-col items-center justify-center gap-1 text-center" aria-hidden="true">
          <span className="rounded-full border border-line bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-600 shadow-sm">
            HTTPS / SOCKS5
          </span>
          <svg
            width="44"
            height="14"
            viewBox="0 0 44 14"
            fill="none"
            className="hidden text-emerald-600 md:block"
          >
            <path d="M2 7h36" stroke="#CBD5E1" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M2 7h36" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
            <path d="m35.5 3.5 4.5 3.5-4.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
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
        <div className="relative min-w-0 overflow-hidden rounded-xl border border-navy-600 bg-gradient-to-br from-[#0f1c3f] via-[#132248] to-[#0b1530] p-4 text-white shadow-card">
          <div
            aria-hidden="true"
            className="drift-aura pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-emerald-400/20 blur-xl"
          />
          <div className="relative flex items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-300">
              IP Store Gateway
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/15 px-2 py-0.5 text-[11px] font-medium text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
              Dedicated
            </span>
          </div>
          <p className="relative mt-2 break-anywhere font-mono text-lg font-medium tracking-tight text-white num">
            103.x.x.x
          </p>
          <p className="relative mt-1 text-xs text-white/80">
            Same IP on every request · Used only by you
          </p>
        </div>

        {/* Connector 2 */}
        <div className="flex flex-col items-center justify-center gap-1 text-center" aria-hidden="true">
          <span className="rounded-full border border-emerald-200 bg-mint px-2.5 py-0.5 text-[11px] font-medium text-green-700 shadow-sm">
            Whitelisted IP
          </span>
          <svg
            width="44"
            height="14"
            viewBox="0 0 44 14"
            fill="none"
            className="hidden text-emerald-600 md:block"
          >
            <path d="M2 7h36" stroke="#A7F3D0" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M2 7h36" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
            <path d="m35.5 3.5 4.5 3.5-4.5 3.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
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
        <div className="min-w-0 rounded-xl border border-line bg-white p-4 shadow-sm">
          <div className="flex items-center gap-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-mint text-green-700">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 2.2 13 4.5v3.4c0 3.2-2.1 5.4-5 6.1-2.9-.7-5-2.9-5-6.1V4.5l5-2.3Z" stroke="currentColor" strokeWidth="1.4" />
                <path d="m5.8 8.1 1.6 1.6 3-3.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-ink">Broker order API</p>
              <p className="text-xs text-slate-500">Zerodha, Upstox, Dhan &amp; more</p>
            </div>
          </div>
          <p className="mt-2.5 truncate rounded bg-mint/70 px-2 py-1 font-mono text-[11px] font-medium text-green-700">
            IP check passed ✓
          </p>
        </div>
      </div>
    </div>
  );
}
