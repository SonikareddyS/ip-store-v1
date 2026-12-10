import { hero } from '@/config/siteConfig';
import { ButtonLink } from '@/components/ui/Button';
import { TiltCard } from '@/components/ui/Card3D';
import { Reveal } from '@/components/ui/Reveal';

/** Section 2: flagship fintech egress console card with crisp routing diagram. */
function IpCard() {
  return (
    <div className="relative overflow-visible">
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura -right-8 -top-10 h-64 w-64 bg-emerald-400/30"
      />
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura -bottom-8 -left-8 h-48 w-48 bg-sky-400/20"
        style={{ animationDelay: '-8s', animationDuration: '27s' }}
      />
      <TiltCard maxTilt={4} float>
        <div className="surface-dark relative overflow-hidden rounded-2xl p-6 transition-shadow duration-300 ease-smooth hover:shadow-lift sm:p-7">
          {/* Specular top edge highlight + slow flowing beam */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
          />
          <div
            aria-hidden="true"
            className="flow-beam pointer-events-none absolute -top-24 left-0 h-48 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
          />

          {/* Console header — unboxed monospace metadata */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3.5">
            <span className="font-display text-[11.5px] font-semibold uppercase tracking-[0.1em] text-slate-400">
              Static IP
            </span>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11.5px] text-slate-400">
              <span>Dedicated IPv4/IPv6</span>
              <span aria-hidden="true" className="text-slate-600">·</span>
              <span className="text-emerald-400">Registered</span>
            </div>
          </div>

          {/* Primary IP readout */}
          <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3">
            <p className="break-anywhere font-mono text-[28px] font-medium tracking-tight text-white num sm:text-[34px]">
              {hero.card.ip}
            </p>
            <span className="font-mono text-xs text-slate-400">
              HTTPS · SOCKS5
            </span>
          </div>

          {/* Live packet-flow routing diagram inside the Hero console */}
          <div aria-hidden="true" className="mt-5 rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
            <svg viewBox="0 0 300 92" className="h-auto w-full" fill="none">
              {['Laptop', 'Home PC', 'Server'].map((label, i) => (
                <g key={label}>
                  <rect x="2" y={4 + i * 30} width="70" height="24" rx="5" fill="rgba(255,255,255,0.04)" stroke="rgba(226,232,240,0.16)" />
                  <text x="37" y={20 + i * 30} textAnchor="middle" fill="#CBD5E1" fontSize="10" fontWeight="500" fontFamily="DM Sans, sans-serif">
                    {label}
                  </text>
                  <path d={`M72 ${16 + i * 30} C 96 ${16 + i * 30}, 96 46, 118 46`} stroke="rgba(226,232,240,0.14)" strokeWidth="1.3" />
                  <path d={`M72 ${16 + i * 30} C 96 ${16 + i * 30}, 96 46, 118 46`} stroke="#34D399" strokeWidth="1.5" className="packet-flow" />
                </g>
              ))}
              <rect x="118" y="30" width="86" height="32" rx="6" fill="rgba(5,150,105,0.14)" stroke="rgba(52,211,153,0.45)" />
              <text x="161" y="50" textAnchor="middle" fill="#6EE7B7" fontSize="11" fontWeight="600" fontFamily="JetBrains Mono, monospace">
                {hero.card.ip}
              </text>
              <path d="M204 46h30" stroke="rgba(226,232,240,0.14)" strokeWidth="1.3" />
              <path d="M204 46h30" stroke="#34D399" strokeWidth="1.5" className="packet-flow" />
              <circle cx="195" cy="46" r="2.2" fill="#6EE7B7" className="packet-pulse-x" />
              <path d="m230 42 4 4-4 4" stroke="#34D399" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              <rect x="236" y="30" width="62" height="32" rx="6" fill="rgba(255,255,255,0.05)" stroke="rgba(226,232,240,0.18)" />
              <text x="267" y="44" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
                Zerodha
              </text>
              <text x="267" y="56" textAnchor="middle" fill="#6EE7B7" fontSize="9" fontFamily="DM Sans, sans-serif">
                ✓ Registered
              </text>
            </svg>
          </div>

          <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
            <div className="flex items-center gap-2.5 text-[15px] text-slate-200">
              <CheckIcon />
              <span>{hero.card.lines[0]}</span>
            </div>
            <div className="flex items-center gap-2.5 text-[15px] text-slate-200">
              <CheckIcon />
              <span>{hero.card.lines[1]}</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5 text-xs text-slate-400">
            <span className="font-mono num text-slate-300">{hero.card.validTill}</span>
            <span className="text-emerald-400">Built for SEBI’s rule · Ready to pair</span>
          </div>
        </div>
      </TiltCard>
    </div>
  );
}

function CheckIcon() {
  return (
    <span className="grid h-4 w-4 shrink-0 place-items-center rounded bg-emerald-500/15 text-emerald-400">
      <svg width="10" height="10" viewBox="0 0 12 12" fill="none" aria-hidden="true">
        <path d="M1.5 6.5 4.5 9.5 10.5 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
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
    <section className="bg-fintech-hero bg-fintech-grid-light relative overflow-hidden border-b border-slate-200/80">
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura -left-24 -top-24 h-80 w-80 bg-emerald-400/20"
      />
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura bottom-0 right-1/4 h-72 w-72 bg-sky-400/15"
        style={{ animationDelay: '-11s' }}
      />
      <div className="shell relative grid grid-cols-1 items-center gap-12 pb-16 pt-10 sm:pb-20 sm:pt-14 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14 lg:pb-24 lg:pt-16">
        <Reveal className="min-w-0 overflow-visible">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
            {hero.eyebrow.map((word, index) => (
              <span key={word.label} className="flex items-center gap-2.5">
                <a
                  href={word.anchor}
                  onClick={(event) => scrollToAndHighlight(event, word.anchor.slice(1))}
                  className="font-display text-[12px] font-semibold uppercase tracking-[0.1em] text-green-700 underline decoration-emerald-500/30 decoration-1 underline-offset-[5px] transition-colors duration-200 ease-smooth hover:text-emerald-800 hover:decoration-emerald-700"
                >
                  {word.label}
                </a>
                {index < hero.eyebrow.length - 1 ? (
                  <span aria-hidden="true" className="text-slate-300">·</span>
                ) : null}
              </span>
            ))}
          </div>

          <h1 className="h1 mt-6 max-w-[18ch]">
            <span className="block">{headline.line1}</span>
            <span className="block text-green">{headline.line2}</span>
          </h1>

          <p className="body-lg mt-6 max-w-[54ch]">{hero.sub}</p>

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
            className="group mt-8 inline-flex max-w-full flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-slate-200/80 pt-5 text-sm font-medium text-slate-600 transition-colors duration-200 ease-smooth hover:text-ink"
          >
            {hero.trustStrip.map((item, index) => (
              <span key={item} className="flex items-center gap-3">
                {index > 0 ? (
                  <span aria-hidden="true" className="text-slate-300">/</span>
                ) : null}
                <span className="underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-200 group-hover:decoration-emerald-600/50">
                  {item}
                </span>
              </span>
            ))}
          </a>
        </Reveal>

        <Reveal delay={100} className="min-w-0 overflow-visible">
          <IpCard />
        </Reveal>
      </div>
    </section>
  );
}
