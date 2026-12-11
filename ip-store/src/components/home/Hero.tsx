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
    <section className="relative isolate flex flex-col justify-between overflow-hidden border-b border-slate-900/20 bg-[#060913] text-slate-50">
      {/* Subtle top atmospheric glow behind centered hero copy */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(ellipse_60%_55%_at_50%_0%,rgba(29,78,216,0.16),rgba(16,185,129,0.08)_48%,transparent_78%)]"
      />

      {/* Top Zone — All Hero Text & CTAs Centered and Completely Unobstructed */}
      <div className="relative z-20 mx-auto w-full max-w-5xl px-4 pb-2 pt-14 sm:px-6 sm:pb-2 sm:pt-20 lg:pb-2 lg:pt-24">
        <Reveal className="flex flex-col items-center text-center">
          {/* Eyebrow pill / anchor line */}
          <div className="inline-flex max-w-full flex-wrap items-center justify-center gap-x-2 gap-y-1">
            {hero.eyebrow.map((word, index) => (
              <span key={word.label} className="inline-flex items-center gap-2">
                <a
                  href={word.anchor}
                  onClick={(event) => scrollToAndHighlight(event, word.anchor.slice(1))}
                  className="font-display text-[11px] font-semibold uppercase tracking-[0.16em] text-emerald-300/90 transition-colors duration-200 ease-smooth hover:text-emerald-200 sm:text-[11.5px]"
                >
                  {word.label}
                </a>
                {index < hero.eyebrow.length - 1 ? (
                  <span aria-hidden="true" className="text-[11px] text-slate-600">
                    ·
                  </span>
                ) : null}
              </span>
            ))}
          </div>

          {/* Centered Bold Display Headline with Blue-to-Emerald Gradient Accent */}
          <h1 className="h1 mt-4 max-w-[18ch] text-center text-white sm:mt-5">
            <span className="block text-white">{headline.line1}</span>
            <span className="mt-1 block bg-gradient-to-r from-[#38BDF8] via-[#2DD4BF] to-[#10B981] bg-clip-text text-transparent">
              {headline.line2}
            </span>
          </h1>

          {/* Centered Subheadline */}
          <p className="mt-4 max-w-[56ch] text-center text-[15px] leading-[1.65] text-slate-300 sm:mt-5 sm:text-[17.5px]">
            {hero.sub}
          </p>

          {/* Centered Primary & Secondary CTA Buttons */}
          <div className="mt-6 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-7 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <Link
              to={hero.primaryCta.to}
              className="inline-flex max-w-full items-center justify-center gap-2 whitespace-normal rounded-xl bg-gradient-to-r from-[#2563EB] via-[#0EA5A4] to-[#10B981] px-6 py-3 text-center text-[15px] font-semibold text-white shadow-[0_12px_30px_-8px_rgba(16,185,129,0.55)] transition-all duration-200 ease-smooth hover:brightness-110 hover:shadow-[0_16px_36px_-8px_rgba(16,185,129,0.65)] active:scale-[0.99] sm:whitespace-nowrap sm:px-7 sm:py-3.5"
            >
              {hero.primaryCta.label}
            </Link>
            <a
              href={hero.secondaryCta.to}
              onClick={(event) => scrollToAndHighlight(event, hero.secondaryCta.to.slice(1))}
              className="inline-flex max-w-full items-center justify-center gap-2 whitespace-normal rounded-xl border border-white/15 bg-[#0D1426]/85 px-6 py-3 text-center text-[15px] font-medium text-slate-100 backdrop-blur-md transition-all duration-200 ease-smooth hover:border-emerald-400/45 hover:bg-white/[0.1] hover:text-white active:scale-[0.99] sm:whitespace-nowrap sm:px-7 sm:py-3.5"
            >
              {hero.secondaryCta.label}
            </a>
          </div>

          {/* Centered Trust Strip */}
          <a
            href="#pricing"
            onClick={(event) => scrollToAndHighlight(event, 'pricing')}
            className="group mt-5 inline-flex max-w-full flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs font-medium text-slate-400 transition-colors duration-200 ease-smooth hover:text-slate-200 sm:mt-6 sm:gap-x-3 sm:text-[13.5px]"
          >
            {hero.trustStrip.map((item, index) => (
              <span key={item} className="inline-flex items-center gap-2.5 sm:gap-3">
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

      {/* Bottom Zone — Full-Width Looping Isometric Bridge Animation Closely Framed Below Buttons */}
      <div className="relative z-10 -mt-10 h-[225px] w-full overflow-hidden min-[440px]:h-[255px] sm:-mt-16 sm:h-[305px] md:-mt-20 md:h-[345px] lg:-mt-24 lg:h-[385px]">
        <HeroAnimationSlot />

        {/* Soft top feather so upper tower edges blend smoothly into the dark hero backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-14 bg-gradient-to-b from-[#060913] via-[#060913]/55 to-transparent sm:h-20"
        />
      </div>
    </section>
  );
}
