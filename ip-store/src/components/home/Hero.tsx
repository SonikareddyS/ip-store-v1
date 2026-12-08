import { hero } from '@/config/siteConfig';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

/** Section 2: the IP card visual — a flagship fintech panel with drifting glow & live packet telemetry. */
function IpCard() {
  return (
    <div className="relative overflow-visible">
      <div
        aria-hidden="true"
        className="drift-aura pointer-events-none absolute -inset-6 rounded-[28px] bg-gradient-to-tr from-emerald-500/25 via-mint/85 to-sky-400/25 opacity-95 blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-8 -top-8 h-40 w-40 rounded-full bg-emerald-300/35 blur-2xl"
      />
      <div className="surface-dark overflow-hidden rounded-2xl p-6 shadow-lift transition-all duration-300 ease-smooth hover:-translate-y-0.5 hover:border-emerald-400/50 sm:p-7">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full bg-emerald-400/15 blur-2xl"
        />
        <div className="relative flex flex-wrap items-center justify-between gap-2">
          <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white/80">
            Static IP
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/10 px-2.5 py-0.5 text-xs font-medium text-white/90">
              Dedicated IPv4/IPv6
            </span>
            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-300/30 bg-emerald-400/15 px-2.5 py-0.5 text-xs font-medium text-emerald-200">
              Built for SEBI’s rule
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-green-300/35 bg-green-300/15 px-2.5 py-0.5 text-xs font-medium text-green-300">
              <span className="relative flex h-2 w-2 items-center justify-center">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-300 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-300" />
              </span>
              Registered
            </span>
          </div>
        </div>

        <div className="relative mt-4 flex flex-wrap items-baseline justify-between gap-2">
          <p className="break-anywhere font-mono text-[28px] tracking-tight text-white num sm:text-[32px]">
            {hero.card.ip}
          </p>
          <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] text-white/80">
            HTTPS · SOCKS5
          </span>
        </div>

        {/* Live packet-flow telemetry diagram inside the Hero card */}
        {/* SVG connection/status visual: laptop · home PC · server -> your IP -> broker */}
        <div aria-hidden="true" className="relative mt-4 rounded-xl border border-white/10 bg-white/[0.04] p-3">
          <svg viewBox="0 0 300 92" className="h-auto w-full" fill="none">
            {['Laptop', 'Home PC', 'Server'].map((label, i) => (
              <g key={label}>
                <rect x="2" y={4 + i * 30} width="70" height="24" rx="6" fill="rgba(255,255,255,0.06)" stroke="rgba(226,232,240,0.22)" />
                <text x="37" y={20 + i * 30} textAnchor="middle" fill="#E2E8F0" fontSize="10" fontFamily="Inter, sans-serif">
                  {label}
                </text>
                <path d={`M72 ${16 + i * 30} C 96 ${16 + i * 30}, 96 46, 118 46`} stroke="rgba(226,232,240,0.18)" strokeWidth="1.4" />
                <path d={`M72 ${16 + i * 30} C 96 ${16 + i * 30}, 96 46, 118 46`} stroke="#6EE7B7" strokeWidth="1.6" className="packet-flow" />
              </g>
            ))}
            <rect x="118" y="30" width="86" height="32" rx="8" fill="rgba(16,185,129,0.16)" stroke="rgba(110,231,183,0.55)" />
            <circle cx="131" cy="46" r="3.5" fill="#6EE7B7" />
            <text x="140" y="50" fill="#D1FAE5" fontSize="11" fontWeight="600" fontFamily="ui-monospace, monospace">
              {hero.card.ip}
            </text>
            <path d="M204 46h30" stroke="rgba(226,232,240,0.18)" strokeWidth="1.4" />
            <path d="M204 46h30" stroke="#6EE7B7" strokeWidth="1.6" className="packet-flow" />
            <path d="m230 42 4 4-4 4" stroke="#6EE7B7" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="236" y="30" width="62" height="32" rx="8" fill="rgba(255,255,255,0.06)" stroke="rgba(226,232,240,0.22)" />
            <text x="267" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
              Zerodha
            </text>
            <text x="267" y="56" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontFamily="Inter, sans-serif">
              ✓ Registered
            </text>
          </svg>
        </div>

        <div className="relative mt-4 space-y-2.5 border-t border-white/15 pt-4">
          <div className="flex items-center gap-2.5 text-base text-white/95">
            <CheckIcon />
            {hero.card.lines[0]}
          </div>
          <div className="flex items-center gap-2.5 text-base text-white/95">
            <CheckIcon />
            {hero.card.lines[1]}
          </div>
        </div>

        <div className="relative mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3.5">
          <span className="text-sm text-white/85 num">{hero.card.validTill}</span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
            Ready to pair
          </span>
        </div>
      </div>
    </div>
  );
}

function CheckIcon() {
  return (
    <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-green-300/20">
      <svg width="9" height="9" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M1.5 6.5 4.5 9.5 10.5 3" stroke="#8FD8B6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </span>
  );
}

export function Hero() {
  const headline = hero.headline[hero.activeHeadline];

  const scrollToAndHighlight = (event: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    const target = document.getElementById(targetId);
    if (!target) return;
    event.preventDefault();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${targetId}`);
    window.dispatchEvent(new CustomEvent('ipstore:highlight', { detail: targetId }));
  };

  return (
    <section className="bg-fintech-hero relative overflow-hidden border-b border-line">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-noise opacity-40" />
      <div aria-hidden="true" className="ambient-glow -left-32 top-10 h-[380px] w-[380px] bg-[#EBFBF5]" />
      <div aria-hidden="true" className="ambient-glow -right-24 top-0 h-[340px] w-[340px] bg-[#EEF4FF]" />

      <div className="shell relative grid grid-cols-1 items-center gap-10 pb-12 pt-8 sm:pb-16 sm:pt-12 lg:grid-cols-2 lg:gap-12 lg:pb-20 lg:pt-14">
        <Reveal className="min-w-0 overflow-visible">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            {hero.eyebrow.map((word, index) => (
              <span key={word.label} className="flex items-center gap-2.5">
                <a
                  href={word.anchor}
                  onClick={(event) => scrollToAndHighlight(event, word.anchor.slice(1))}
                  className="rounded text-[12.5px] font-semibold uppercase tracking-[0.08em] text-green-700 underline decoration-green-300 decoration-1 underline-offset-[6px] transition-all duration-200 ease-out hover:text-emerald-800 hover:decoration-emerald-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 sm:text-[13px]"
                >
                  {word.label}
                </a>
                {index < hero.eyebrow.length - 1 ? (
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-green-700/40" />
                ) : null}
              </span>
            ))}
          </div>

          <h1 className="h1 mt-6 max-w-[18ch]">
            <span className="block">{headline.line1}</span>
            <span className="block text-[#059669]">{headline.line2}</span>
          </h1>

          <p className="body-lg mt-6 max-w-[56ch]">{hero.sub}</p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <ButtonLink to={hero.primaryCta.to} size="lg" className="w-full justify-center sm:w-auto">
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink
              to={hero.secondaryCta.to}
              variant="outline"
              size="lg"
              className="w-full justify-center sm:w-auto"
            >
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>

          <a
            href="#pricing"
            onClick={(event) => scrollToAndHighlight(event, 'pricing')}
            className="group mt-6 inline-flex max-w-full flex-wrap items-center gap-x-2.5 gap-y-1.5 rounded-lg border border-transparent px-2.5 py-1.5 text-sm font-medium text-slate-600 transition-all duration-200 ease-out hover:border-emerald-500/35 hover:bg-mint/60 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 sm:-mx-2.5"
          >
            {hero.trustStrip.map((item, index) => (
              <span key={item} className="flex items-center gap-2.5">
                {index > 0 ? (
                  <span aria-hidden="true" className="h-1 w-1 rounded-full bg-ink/30 transition-colors duration-200 group-hover:bg-emerald-600" />
                ) : null}
                <span className="underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-200 group-hover:decoration-emerald-600/50">
                  {item}
                </span>
              </span>
            ))}
          </a>
        </Reveal>

        <Reveal delay={120} className="min-w-0 overflow-visible lg:pl-4">
          <IpCard />
        </Reveal>
      </div>
    </section>
  );
}
