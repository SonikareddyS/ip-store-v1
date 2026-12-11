import { faqs, helpSection } from '@/config/siteConfig';
import { Accordion } from '@/components/ui/Accordion';
import { Reveal } from '@/components/ui/Reveal';
import { SmartLink } from '@/components/ui/SmartLink';

/** Section 11: the eight homepage questions, then "See all questions →". */
export function FaqPreview() {
  return (
    <section id="help" className="bg-fintech-indigo scroll-mt-[84px] border-b border-slate-200/80 py-16 sm:py-24">
      <div className="shell">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-16">
          <Reveal className="min-w-0">
            <p className="eyebrow">{helpSection.eyebrow}</p>
            <h2 className="mt-3 h2">{helpSection.h2}</h2>
            <SmartLink to={helpSection.allQuestionsLink.to} className="link-underline mt-5 inline-flex text-[15px]">
              {helpSection.allQuestionsLink.label}
            </SmartLink>
          </Reveal>

          <Reveal delay={100} className="min-w-0">
            <Accordion
              className="border-slate-300/80"
              items={faqs.map((faq) => ({
                id: faq.id,
                question: faq.question,
                content: (
                  <div className="space-y-2">
                    {faq.answer.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                ),
              }))}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
