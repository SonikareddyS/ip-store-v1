import { faqs, helpSection } from '@/config/siteConfig';
import { Accordion } from '@/components/ui/Accordion';
import { SmartLink } from '@/components/ui/SmartLink';

/** Section 11: the eight homepage questions, then "See all questions →". */
export function FaqPreview() {
  return (
    <section id="help" className="bg-fintech-warm scroll-mt-[84px] border-b border-slate-200 py-16 sm:py-24">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[0.65fr_1.35fr] lg:gap-16">
          <div className="min-w-0">
            <p className="eyebrow">{helpSection.eyebrow}</p>
            <h2 className="mt-3 h2">{helpSection.h2}</h2>
            <SmartLink to={helpSection.allQuestionsLink.to} className="link-underline mt-5 inline-flex text-[15px]">
              {helpSection.allQuestionsLink.label}
            </SmartLink>
          </div>

          <div className="min-w-0">
            <Accordion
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
          </div>
        </div>
      </div>
    </section>
  );
}
