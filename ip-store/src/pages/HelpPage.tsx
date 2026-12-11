import { useMemo, useState } from 'react';
import { faqs, withPlaceholder, seo } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { Accordion } from '@/components/ui/Accordion';
import { ButtonLink } from '@/components/ui/Button';
import { TiltCard } from '@/components/ui/Card3D';
import { Reveal } from '@/components/ui/Reveal';
import { cn } from '@/lib/cn';

type TopicId = 'all' | 'eligibility' | 'brokers' | 'pricing' | 'renewals';

const helpTopics: {
  id: Exclude<TopicId, 'all'>;
  title: string;
  subtitle: string;
  faqIds: string[];
  activeBg: string;
  iconBg: string;
  icon: JSX.Element;
}[] = [
  {
    id: 'eligibility',
    title: 'Need & SEBI rule',
    subtitle: 'Do I need one & why brokers ask',
    faqIds: ['need-one', 'why'],
    activeBg: 'border-emerald-600 bg-[#ECFDF5]/80 ring-2 ring-emerald-500/30',
    iconBg: 'border-emerald-200 bg-[#ECFDF5] text-emerald-700',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3 19 6v5c0 4.5-3 7.8-7 9.5C8 18.8 5 15.5 5 11V6l7-3Z"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path d="m9.5 12 1.8 1.8 3.5-3.6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'brokers',
    title: 'Brokers & multi-broker',
    subtitle: 'Supported brokers & extra slots',
    faqIds: ['brokers', 'several-brokers'],
    activeBg: 'border-indigo-600 bg-[#EEF2FF]/80 ring-2 ring-indigo-500/30',
    iconBg: 'border-indigo-200 bg-[#EEF2FF] text-indigo-700',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="5" width="7" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <rect x="14" y="4" width="7" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <rect x="14" y="14" width="7" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10 8h4M10 8c2 0 2 9 4 9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'pricing',
    title: 'Pricing & setup speed',
    subtitle: 'IPv4/IPv6 rates & 4-step launch',
    faqIds: ['price', 'setup'],
    activeBg: 'border-sky-600 bg-[#E0F2FE]/80 ring-2 ring-sky-500/30',
    iconBg: 'border-sky-200 bg-[#E0F2FE]/70 text-sky-700',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 7.5v5l3.2 2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'renewals',
    title: 'Renewals & outages',
    subtitle: 'Reminders, grace period & hotspot',
    faqIds: ['renewal', 'internet-down'],
    activeBg: 'border-teal-600 bg-[#ECFDF5]/85 ring-2 ring-teal-500/30',
    iconBg: 'border-teal-200 bg-[#D1FAE5]/55 text-teal-800',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="16" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.6" />
        <rect x="4" y="13" width="16" height="7" rx="1.8" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="8" cy="7.5" r="1" fill="currentColor" />
        <circle cx="8" cy="16.5" r="1" fill="currentColor" />
      </svg>
    ),
  },
];

/** /help — interactive topic filters, live FAQ search, smooth accordion, and dark CTA panel. */
export function HelpPage() {
  useDocumentMeta({ title: seo.help.title, description: seo.home.description });
  const [activeTopic, setActiveTopic] = useState<TopicId>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFaqId, setSelectedFaqId] = useState<string | null>(faqs[0]?.id ?? null);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const byTopic =
      activeTopic === 'all'
        ? faqs
        : faqs.filter((f) => helpTopics.find((t) => t.id === activeTopic)?.faqIds.includes(f.id));
    if (!q) return byTopic;
    return byTopic.filter(
      (faq) =>
        faq.question.toLowerCase().includes(q) ||
        faq.answer.some((line) => line.toLowerCase().includes(q)),
    );
  }, [activeTopic, searchQuery]);

  const handleSelectTopic = (topicId: TopicId) => {
    setActiveTopic(topicId);
    if (topicId === 'all') {
      setSelectedFaqId(faqs[0]?.id ?? null);
    } else {
      const topic = helpTopics.find((t) => t.id === topicId);
      setSelectedFaqId(topic?.faqIds[0] ?? null);
    }
  };

  return (
    <>
      <PageHeader
        eyebrow="Help"
        title="Questions before you start"
        intro={<p>{withPlaceholder.supportHours()}</p>}
      />

      {/* Visual topic filter cards + instant FAQ keyword search */}
      <section className="bg-fintech-mint border-b border-slate-200 py-10 sm:py-12">
        <div className="shell">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow">Browse by topic</p>
              <h2 className="mt-1 font-display text-lg font-semibold text-ink">
                Pick a topic or search questions directly
              </h2>
            </div>
            {(activeTopic !== 'all' || searchQuery.trim().length > 0) ? (
              <button
                type="button"
                onClick={() => {
                  handleSelectTopic('all');
                  setSearchQuery('');
                }}
                className="whitespace-nowrap shrink-0 rounded-lg border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors duration-200 ease-smooth hover:border-slate-400 hover:bg-slate-50"
              >
                Show all {faqs.length} questions
              </button>
            ) : null}
          </div>

          <Reveal className="reveal-stagger mt-6 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {helpTopics.map((topic) => {
              const selected = activeTopic === topic.id;
              return (
                <TiltCard key={topic.id} maxTilt={3} className="h-full">
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => handleSelectTopic(selected ? 'all' : topic.id)}
                    className={cn(
                      'group fx-card flex h-full w-full flex-col justify-between p-6 text-left transition-all duration-200 ease-smooth',
                      selected
                        ? 'border-emerald-600 bg-white ring-2 ring-emerald-500'
                        : 'hover:border-emerald-500/40',
                    )}
                  >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={cn(
                          'grid h-10 w-10 shrink-0 place-items-center rounded-xl border transition-colors duration-200 ease-smooth',
                          selected ? 'border-emerald-600 bg-emerald-600 text-white' : topic.iconBg,
                        )}
                      >
                        {topic.icon}
                      </span>
                      <span
                        className={cn(
                          'font-mono text-[11px] font-semibold uppercase tracking-[0.06em]',
                          selected ? 'text-emerald-700' : 'text-slate-400',
                        )}
                      >
                        {selected ? 'Active' : 'Topic'}
                      </span>
                    </div>
                    <p className="mt-4 font-display text-[15.5px] font-semibold leading-snug text-ink">
                      {topic.title}
                    </p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-slate-600">
                      {topic.subtitle}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5 text-xs">
                    <span className="font-mono font-medium text-slate-500 num">
                      {topic.faqIds.length} questions
                    </span>
                    <span
                      aria-hidden="true"
                      className={cn(
                        'font-medium transition-transform duration-200 ease-smooth group-hover:translate-x-1',
                        selected ? 'text-emerald-700' : 'text-slate-400 group-hover:text-emerald-700',
                      )}
                    >
                      {selected ? 'Selected ✓' : 'Filter →'}
                    </span>
                    </div>
                  </button>
                </TiltCard>
              );
            })}
          </Reveal>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="w-full max-w-xl">
              <label htmlFor="help-search" className="sr-only">
                Search help questions
              </label>
              <div className="relative">
                <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                    <circle cx="7" cy="7" r="4.6" stroke="currentColor" strokeWidth="1.5" />
                    <path d="m10.6 10.6 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                  </svg>
                </span>
                <input
                  id="help-search"
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                  placeholder="Search e.g. GST, grace period, IPv6, family, refund…"
                  className="w-full rounded-xl border border-slate-200 bg-white py-3 pl-10 pr-4 text-[15px] text-ink shadow-xs placeholder:text-slate-400 transition-colors focus:border-emerald-600 focus:outline-none focus:ring-4 focus:ring-emerald-500/10"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <p
                aria-live="polite"
                className="font-mono text-xs font-medium text-slate-600 num"
              >
                Showing {filteredFaqs.length} of {faqs.length} questions
              </p>
              {(activeTopic !== 'all' || searchQuery.trim().length > 0) ? (
                <button
                  type="button"
                  onClick={() => {
                    handleSelectTopic('all');
                    setSearchQuery('');
                  }}
                  className="whitespace-nowrap shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-ink transition-colors duration-200 ease-smooth hover:border-emerald-500/50 hover:bg-emerald-50/60"
                >
                  Clear filters
                </button>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      <section id="faq-list" className="bg-fintech-indigo scroll-mt-[84px] py-14 sm:py-16">
        <div className="shell grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,0.6fr)] lg:gap-10">
          <div key={`${activeTopic}-${searchQuery}-${selectedFaqId ?? ''}`} className="pop-in min-w-0">
            {filteredFaqs.length > 0 ? (
              <div className="fx-card px-5 py-1 sm:px-7">
                <Accordion
                  defaultOpenId={selectedFaqId ?? filteredFaqs[0]?.id ?? null}
                  className="border-y-0"
                  items={filteredFaqs.map((faq) => ({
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
            ) : (
              <div className="fx-card p-6 text-center sm:p-8">
                <p className="font-display text-base font-semibold text-ink">
                  No matching questions found
                </p>
                <p className="mt-1.5 body-sm">
                  Try clearing your search filter to see all {faqs.length} frequently asked questions.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    handleSelectTopic('all');
                  }}
                  className="mt-4 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  Reset search
                </button>
              </div>
            )}
          </div>

          <TiltCard maxTilt={3.2} float className="lg:sticky lg:top-24">
            <aside className="surface-dark relative overflow-hidden rounded-2xl p-6 text-white">
              <div
                aria-hidden="true"
                className="ambient-glow drift-aura -right-8 -top-8 h-36 w-36 bg-emerald-400/25"
              />
              <div
                aria-hidden="true"
                className="flow-beam pointer-events-none absolute -top-20 left-0 h-40 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
              />
              <p className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-emerald-400">
                Ready in minutes
              </p>
              <p className="mt-2 font-display text-lg font-semibold text-white">Ready to start?</p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Pay, and your IP and login details appear on screen straight away.
              </p>
              <ButtonLink to="/get-ip" variant="accent" full className="mt-5">
                Get your static IP
              </ButtonLink>
            </aside>
          </TiltCard>
        </div>
      </section>
    </>
  );
}
