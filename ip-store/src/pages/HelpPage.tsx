import { faqs, withPlaceholder , seo} from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { Accordion } from '@/components/ui/Accordion';
import { ButtonLink } from '@/components/ui/Button';

/** /help — all questions, plus the support-hours line. */
export function HelpPage() {
  useDocumentMeta({ title: seo.help.title, description: seo.home.description });

  return (
    <>
      <PageHeader
        eyebrow="Help"
        title="Questions before you start"
        intro={<p>{withPlaceholder.supportHours()}</p>}
      />

      <section className="bg-white py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[1.4fr_0.6fr]">
          <Accordion
            defaultOpenId={faqs[0]?.id ?? null}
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

          <aside className="h-fit rounded-xl border border-line bg-paper/60 p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md">
            <p className="text-[15px] font-semibold text-ink">Ready to start?</p>
            <p className="mt-2 body-sm">
              Pay, and your IP and login details appear on screen straight away.
            </p>
            <ButtonLink to="/get-ip" full className="mt-4">
              Get your static IP
            </ButtonLink>
          </aside>
        </div>
      </section>
    </>
  );
}
