import { officialDocuments, whyYouNeed } from '@/config/siteConfig';
import { SmartLink } from '@/components/ui/SmartLink';
import { Reveal } from '@/components/ui/Reveal';

/** Section 4: the April 2026 mandate, the citation, and the three problems. */
export function WhyYouNeed() {
  return (
    <section id="why-you-need-one" className="scroll-mt-[88px] border-b border-line bg-paper py-16 sm:py-20">
      <div className="shell">
        <div className="min-w-0 max-w-3xl">
          <p className="eyebrow">{whyYouNeed.eyebrow}</p>
          <h2 className="mt-3 h2">
            {whyYouNeed.h2}
          </h2>
          <p className="mt-5 body-lg">{whyYouNeed.sub}</p>
          <p className="mt-3 footnote break-anywhere">
            {whyYouNeed.sourcePrefix}{' '}
            <a
              href={officialDocuments.sebiCircular2025.url}
              target="_blank"
              rel="noreferrer noopener"
              className="break-anywhere underline decoration-ink/20 underline-offset-2 transition-colors duration-200 ease-smooth hover:text-green-700 hover:decoration-green-700"
            >
              {whyYouNeed.sourceCitation}
            </a>
          </p>
        </div>

        <Reveal className="mt-10 grid gap-4 md:grid-cols-3">
          {whyYouNeed.cards.map((card, index) => (
            <article
              key={card.title}
              className="group card p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md"
            >
              <span className="mb-4 grid h-9 w-9 place-items-center rounded-lg bg-mint font-mono text-sm font-semibold text-green-700 transition-colors duration-200 ease-out num group-hover:bg-emerald-600 group-hover:text-white">
                {String(index + 1).padStart(2, '0')}
              </span>
              <h3 className="h3">{card.title}</h3>
              <p className="mt-2.5 body-sm">{card.body}</p>
            </article>
          ))}
        </Reveal>

        <SmartLink to={whyYouNeed.link.to} className="link-underline mt-8 inline-flex text-base">
          {whyYouNeed.link.label}
        </SmartLink>
      </div>
    </section>
  );
}
