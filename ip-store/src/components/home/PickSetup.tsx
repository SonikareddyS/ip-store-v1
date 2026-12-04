import { pickSetup } from '@/config/siteConfig';
import { SmartLink } from '@/components/ui/SmartLink';
import { Reveal } from '@/components/ui/Reveal';

/** Section 5: four personas, each with its own path through the site. */
export function PickSetup() {
  return (
    <section id="pick-your-setup" className="scroll-mt-[88px] border-b border-line bg-white py-16 sm:py-20">
      <div className="shell">
        <div className="max-w-2xl">
          <p className="eyebrow">{pickSetup.eyebrow}</p>
          <h2 className="mt-3 h2">{pickSetup.h2}</h2>
        </div>

        <Reveal className="mt-10 grid gap-4 sm:grid-cols-2">
          {pickSetup.personas.map((persona) => (
            <article
              key={persona.title}
              className="group flex flex-col justify-between rounded-xl border border-line bg-paper/50 p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:bg-mint/40 hover:shadow-md active:translate-y-0"
            >
              <div>
                <h3 className="h3">{persona.title}</h3>
                <p className="mt-2 body-sm">{persona.body}</p>
              </div>
              <div className="mt-5">
                {persona.to ? (
                  <SmartLink to={persona.to} className="link-underline text-base">
                    {persona.cta} →
                  </SmartLink>
                ) : (
                  <span className="text-base text-slate-600">{persona.cta}</span>
                )}
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
