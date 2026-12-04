import { hero } from '@/config/siteConfig';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

/** Section 2: the IP card visual — a dashboard row, not code. */
function IpCard() {
  return (
    <div className="relative overflow-visible">
      <div aria-hidden="true" className="pointer-events-none absolute -right-8 -top-8 h-36 w-36 rounded-full bg-mint blur-2xl" />
      <div className="relative overflow-hidden rounded-2xl border border-navy-600 bg-navy p-6 shadow-lift transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-400/50 sm:p-7">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[12px] font-semibold uppercase tracking-[0.08em] text-white/80">
            Static IP
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-green-300/35 bg-green-300/15 px-2.5 py-1 text-sm font-medium text-green-300">
            <span className="h-1.5 w-1.5 rounded-full bg-green-300" />
            Registered
          </span>
        </div>

        <p className="mt-4 break-anywhere font-mono text-[28px] tracking-tight text-white num sm:text-[32px]">
          {hero.card.ip}
        </p>

        <div className="mt-5 space-y-3 border-t border-white/15 pt-5">
          <div className="flex items-center gap-2.5 text-base text-white/95">
            <CheckIcon />
            {hero.card.lines[0]}
          </div>
          <div className="flex items-center gap-2.5 text-base text-white/95">
            <CheckIcon />
            {hero.card.lines[1]}
          </div>
        </div>

        <div className="mt-5 border-t border-white/15 pt-4">
          <span className="text-sm text-white/85 num">{hero.card.validTill}</span>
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
    <section className="relative overflow-x-clip overflow-y-visible border-b border-line bg-paper">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-noise opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-8 h-[460px] w-[460px] rounded-full bg-mint/70 blur-[110px]"
      />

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
