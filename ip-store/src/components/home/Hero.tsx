import { Link } from 'react-router-dom';
import { hero } from '@/config/siteConfig';
import { Reveal } from '@/components/ui/Reveal';
import { HeroAnimationSlot } from '@/components/home/HeroAnimationSlot';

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
    <section className="bg-fintech-obsidian relative isolate overflow-hidden text-slate-50">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-x-12 gap-y-0 px-4 pb-24 pt-12 sm:px-6 sm:pt-16 lg:grid-cols-12 lg:gap-12 lg:pb-28 lg:pt-24">
        {/* Left Column — High-Contrast Typography (zero animated geometry behind text) */}
        <div className="min-w-0 lg:col-span-7">
          <Reveal className="flex flex-col items-start text-left">
            <div className="inline-flex max-w-full flex-wrap items-center gap-x-2 gap-y-1 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3.5 py-1.5">
              {hero.eyebrow.map((word, index) => (
                <span key={word.label} className="inline-flex items-center gap-2">
                  <a
                    href={word.anchor}
                    onClick={(event) => scrollToAndHighlight(event, word.anchor.slice(1))}
                    className="font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-300 transition-colors duration-200 ease-smooth hover:text-emerald-200"
                  >
                    {word.label.replace(/\.$/, '')}
                  </a>
                  {index < hero.eyebrow.length - 1 ? (
                    <span aria-hidden="true" className="text-[11px] text-emerald-500/60">
                      •
                    </span>
                  ) : null}
                </span>
              ))}
            </div>

            <h1 className="h1 mt-6 max-w-[18ch] text-left text-white">
              <span className="block text-white">{headline.line1}</span>
              <span className="mt-1 block text-[#10B981]">{headline.line2}</span>
            </h1>

            <p className="mt-5 max-w-[54ch] text-left text-base leading-[1.65] text-slate-300 sm:text-[18px]">
              {hero.sub}
            </p>

            <div className="mt-8 flex w-full flex-col items-stretch gap-3.5 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                to={hero.primaryCta.to}
                className="inline-flex max-w-full items-center justify-center gap-2 whitespace-normal rounded-xl bg-[#10B981] px-5 py-3.5 text-center text-[15px] font-semibold text-[#05070D] shadow-[0_10px_28px_-6px_rgba(16,185,129,0.45)] transition-all duration-200 ease-smooth hover:bg-[#34D399] hover:shadow-[0_14px_32px_-6px_rgba(16,185,129,0.55)] active:scale-[0.99] sm:whitespace-nowrap sm:px-6"
              >
                {hero.primaryCta.label}
              </Link>
              <a
                href={hero.secondaryCta.to}
                onClick={(event) => scrollToAndHighlight(event, hero.secondaryCta.to.slice(1))}
                className="inline-flex max-w-full items-center justify-center gap-2 whitespace-normal rounded-xl border border-white/15 bg-white/[0.04] px-5 py-3.5 text-center text-[15px] font-medium text-slate-100 backdrop-blur-md transition-all duration-200 ease-smooth hover:border-emerald-400/40 hover:bg-white/[0.08] hover:text-white active:scale-[0.99] sm:whitespace-nowrap sm:px-6"
              >
                {hero.secondaryCta.label}
              </a>
            </div>

            <a
              href="#pricing"
              onClick={(event) => scrollToAndHighlight(event, 'pricing')}
              className="group mt-8 inline-flex max-w-full flex-wrap items-center justify-start gap-x-3 gap-y-1.5 border-t border-white/10 pt-5 text-sm font-medium text-slate-300 transition-colors duration-200 ease-smooth hover:text-white"
            >
              {hero.trustStrip.map((item, index) => (
                <span key={item} className="inline-flex items-center gap-3">
                  {index > 0 ? (
                    <span aria-hidden="true" className="text-slate-600">
                      /
                    </span>
                  ) : null}
                  <span className="num underline decoration-transparent decoration-1 underline-offset-4 transition-colors duration-200 group-hover:decoration-emerald-400/60">
                    {item}
                  </span>
                </span>
              ))}
            </a>
          </Reveal>
        </div>

        {/* Right Column — Framed Bento Glass Animation Stage (isolated GIF/HTML swap slot) */}
        <div className="relative mt-8 w-full min-w-0 lg:col-span-5 lg:mt-0">
          {/* Subtle low-opacity radial emerald glow behind right column for depth */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-10 -z-10 rounded-full bg-emerald-500/5 blur-3xl"
          />

          <div className="relative h-[300px] w-full overflow-hidden rounded-2xl border border-emerald-500/20 bg-[#0B132B]/90 shadow-[0_0_50px_-12px_rgba(16,185,129,0.2)] backdrop-blur-md md:h-[380px] lg:h-[440px]">
            {/* Live infrastructure visualizer corner status pill */}
            <div className="pointer-events-none absolute left-3 top-3 z-20 inline-flex max-w-[calc(100%-1.5rem)] flex-wrap items-center gap-x-2 gap-y-0.5 rounded-full border border-emerald-500/25 bg-[#05070D]/80 px-3 py-1.5 text-[11px] font-medium tracking-wide text-slate-200 backdrop-blur-md sm:left-4 sm:top-4">
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                <span className="qb-dot-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#10B981]" />
              </span>
              <span>Dedicated Static Route</span>
              <span aria-hidden="true" className="text-emerald-400/60">
                •
              </span>
              <span className="text-emerald-300">Active</span>
            </div>

            {/* Centered 3D isometric routing animation with soft edge mask */}
            <HeroAnimationSlot className="qb-stage-mask" />

            {/* Soft inner border vignette fade so glowing lines never clip harshly */}
            <div
              aria-hidden="true"
              className="qb-stage-vignette pointer-events-none absolute inset-0 z-10 rounded-2xl"
            />
          </div>
        </div>
      </div>

      {/* Smooth atmospheric bottom transition from dark Hero into the pastel-indigo BrokerCheck band */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 sm:h-20"
        style={{ background: 'var(--bg-hero-exit-fade)' }}
      />
    </section>
  );
}
