import { useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { sebiPage, seo, withPlaceholder } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { TiltCard } from '@/components/ui/Card3D';
import { Reveal } from '@/components/ui/Reveal';
import { RoutingDiagram } from '@/components/ui/RoutingDiagram';
import { ScrollableRail } from '@/components/ui/ScrollableRail';
import { SlidingTabs } from '@/components/ui/SlidingTabs';
import { StackedCardDeck, type DeckTone, type StackedCardItem } from '@/components/ui/StackedCardDeck';
import { SebiRuleGraphic } from '@/components/sebi/SebiRuleGraphics';
import { cn } from '@/lib/cn';

type ChecklistFilter = 'all' | 'yes' | 'no';
type ClauseGroup = 'all' | 'access' | 'safety' | 'limits';
const deckTones: DeckTone[] = ['mint', 'indigo', 'sky', 'teal'];

function toBullets(text: string): string[] {
  const parts = text
    .split(/(?<=[.!?])\s+(?=[A-Z0-9])/)
    .map((part) => part.trim())
    .filter(Boolean);
  return parts.length > 0 ? parts : [text];
}

const whyItMattersCards = [
  {
    id: 'home-ip',
    tag: 'Why static',
    title: 'Home IP changes → Order blocked',
    body: 'Router restarts or mobile hotspots rotate your IP. A data-centre static IP stays fixed so your broker API accepts every order.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4.5 9.5a11 11 0 0 1 15 0M7.5 13a6.8 6.8 0 0 1 9 0"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="12" cy="17" r="1.5" fill="currentColor" />
        <path d="m17.5 4.5-3 3m0-3 3 3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'match-you',
    tag: 'Traceability',
    title: 'Must match you → No shared or VPN IP',
    body: 'Your static IP cannot come from a shared pool or public VPN. Use is restricted to you or your family (self, spouse, dependent children, dependent parents).',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8.5 11V8a3.5 3.5 0 1 1 7 0v3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="12" cy="15.5" r="1.2" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'weekly-limit',
    tag: 'Stability',
    title: 'Max 1 change/week → Keep a steady IP',
    body: 'NSE/INVG/67858 caps changes to once a week and lets you register 1 backup static IP. Keep your IP steady across devices.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="5" width="16" height="15" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M8 3.5V6.5M16 3.5V6.5M4 9.5h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <path d="m10 14.5 1.5 1.5 3-3" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'effective-date',
    tag: 'Deadline',
    title: 'From 1 April 2026 → Mandatory rule',
    body: 'SEBI circular SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/132 (30 Sep 2025) makes registered static IPs required for retail API orders.',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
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
];

const groupByIndex: Record<number, Exclude<ClauseGroup, 'all'>> = {
  0: 'access',
  1: 'access',
  2: 'access',
  3: 'safety',
  4: 'safety',
  5: 'limits',
  6: 'limits',
  7: 'safety',
  8: 'limits',
  9: 'limits',
};

type RuleMotionKind = 'pulse' | 'slide' | 'lock' | 'float';

const ruleMotionMeta: Array<{
  motion: RuleMotionKind;
  badgeShape: string;
  cue: string;
}> = [
  { motion: 'pulse', badgeShape: 'rounded-full', cue: 'Identity gate' },
  { motion: 'slide', badgeShape: 'rounded-lg rotate-45', cue: 'Key + IP pair' },
  { motion: 'pulse', badgeShape: 'rounded-xl', cue: '1-to-1 trace' },
  { motion: 'lock', badgeShape: 'rounded-tl-xl rounded-br-xl rounded-tr-sm rounded-bl-sm', cue: 'OAuth + 2FA' },
  { motion: 'slide', badgeShape: 'rounded-r-xl rounded-l-sm', cue: 'Exchange tag' },
  { motion: 'float', badgeShape: 'rounded-t-full rounded-b-lg', cue: '10 orders/s cap' },
  { motion: 'float', badgeShape: 'rounded-full', cue: 'Family only' },
  { motion: 'lock', badgeShape: 'rounded-xl', cue: '1 backup IP' },
  { motion: 'float', badgeShape: 'rounded-lg', cue: '1 change/week' },
  { motion: 'slide', badgeShape: 'rounded-tr-2xl rounded-bl-2xl rounded-tl-md rounded-br-md', cue: '1 April 2026' },
];

function RuleGlyph({ index }: { index: number }) {
  const unrotate = index === 1 ? '-rotate-45' : '';
  switch (index) {
    case 0:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <circle cx="10" cy="10" r="6.5" stroke="currentColor" strokeWidth="1.6" />
          <path d="m6 14 8-8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 1:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <circle cx="7" cy="10" r="3" stroke="currentColor" strokeWidth="1.6" />
          <path d="M10 10h6m-2 0v2.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 2:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <circle cx="5" cy="10" r="2.2" fill="currentColor" />
          <circle cx="15" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7.5 10h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 3:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <rect x="4.5" y="9" width="11" height="7" rx="2" stroke="currentColor" strokeWidth="1.6" />
          <path d="M7 9V7a3 3 0 0 1 6 0v2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 4:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <path d="M4 5.5h7.5l4.5 4.5-4.5 4.5H4V5.5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
          <circle cx="7.5" cy="10" r="1.2" fill="currentColor" />
        </svg>
      );
    case 5:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <path d="M4 13.5a6.5 6.5 0 0 1 12 0" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="m10 13.5 3-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 6:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <circle cx="7.5" cy="7.5" r="2.3" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="13" cy="8.5" r="1.8" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4 15c.6-2 2.2-3 3.5-3s2.9 1 3.5 3M11.2 15c.4-1.4 1.5-2.2 2.6-2.2s2 .8 2.4 2.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 7:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <rect x="4" y="4.5" width="12" height="4.5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
          <rect x="4" y="11" width="12" height="4.5" rx="1.2" stroke="currentColor" strokeWidth="1.5" strokeDasharray="2.5 2" />
        </svg>
      );
    case 8:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <rect x="4" y="5" width="12" height="11" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M7.5 3.5V6M12.5 3.5V6M4 8.5h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg width="15" height="15" viewBox="0 0 20 20" fill="none" className={unrotate} aria-hidden="true">
          <path d="M10 3.5 16 6v4.2c0 3.4-2.3 5.9-6 7.3-3.7-1.4-6-3.9-6-7.3V6l6-2.5Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="m7.8 10.3 1.5 1.5 3-3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
}

/** /sebi-static-ip-rule — architectural visual storytelling + dark compliance explorer (zero card clutter). */
export function SebiRulePage() {
  useDocumentMeta(seo.sebiRule);
  const { hash } = useLocation();
  const [checklistFilter, setChecklistFilter] = useState<ChecklistFilter>('all');
  const [clauseGroup, setClauseGroup] = useState<ClauseGroup>('all');
  const [activeWhyCard, setActiveWhyCard] = useState(0);
  const [activeRuleIndex, setActiveRuleIndex] = useState(0);
  const [expandedCheck, setExpandedCheck] = useState<string | null>(sebiPage.checklist.items[0].condition);
  const [selectedCircularIndex, setSelectedCircularIndex] = useState<number>(0);

  const filteredChecklist = useMemo(() => {
    if (checklistFilter === 'all') return sebiPage.checklist.items;
    return sebiPage.checklist.items.filter((item) => item.verdict === checklistFilter);
  }, [checklistFilter]);

  const indexedPoints = useMemo(
    () =>
      sebiPage.points.items
        .map((item, originalIndex) => ({ item, originalIndex }))
        .filter(({ originalIndex }) =>
          clauseGroup === 'all' ? true : groupByIndex[originalIndex] === clauseGroup,
        ),
    [clauseGroup],
  );

  // Sync active rule when filter narrows or when user visits #family-accounts
  useEffect(() => {
    if (hash === '#family-accounts') {
      setClauseGroup('all');
      setActiveRuleIndex(6);
    }
  }, [hash]);

  useEffect(() => {
    if (!indexedPoints.some((entry) => entry.originalIndex === activeRuleIndex) && indexedPoints[0]) {
      setActiveRuleIndex(indexedPoints[0].originalIndex);
    }
  }, [indexedPoints, activeRuleIndex]);

  const activePointPosition = Math.max(
    0,
    indexedPoints.findIndex((entry) => entry.originalIndex === activeRuleIndex),
  );
  const activePoint = indexedPoints[activePointPosition] ?? indexedPoints[0];

  return (
    <>
      {/* Chapter 1: Hero on clean fintech slate-emerald atmosphere */}
      <PageHeader
        eyebrow="SEBI rules"
        title={sebiPage.h1}
        intro={
          <>
            <p>{sebiPage.intro}</p>
            <p className="mt-3 small">{withPlaceholder.lastUpdated()}</p>
          </>
        }
        aside={
          <TiltCard maxTilt={3.2} float>
            <div className="surface-dark relative overflow-hidden rounded-2xl p-6 text-white">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="flow-beam pointer-events-none absolute -top-20 left-0 h-44 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
              />
              <div className="depth-layer-1">
                <p className="font-display text-[11.5px] font-semibold uppercase tracking-[0.09em] text-emerald-400">
                  {sebiPage.shortVersion.title}
                </p>
                <ul className="mt-4 space-y-2.5">
                  {sebiPage.shortVersion.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[14px] leading-relaxed text-slate-200">
                      <span
                        aria-hidden="true"
                        className="mt-[8px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </TiltCard>
        }
      />

      {/* Chapter 2: Mint-emerald compliance canvas — 3D stacked deck + hairline numbered list + connected timeline */}
      <section className="bg-fintech-mint border-b border-slate-200/80 py-14 sm:py-20">
        <div className="shell">
          <Reveal>
            <div className="max-w-2xl">
              <p className="eyebrow">At a glance</p>
              <h2 className="mt-2 h2">Why the static IP rule matters</h2>
            </div>
          </Reveal>

          <Reveal className="mt-9 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:gap-12">
            <div className="min-w-0">
              <StackedCardDeck
                activeIndex={activeWhyCard}
                onActiveChange={setActiveWhyCard}
                items={
                  whyItMattersCards.map((card, idx) => ({
                    id: card.id,
                    step: `0${idx + 1}`,
                    tag: card.tag,
                    title: card.title,
                    summary: card.body,
                    highlight:
                      idx === 0
                        ? 'Static IP keeps API orders uninterrupted'
                        : idx === 1
                          ? 'Self · Spouse · Dependent children · Dependent parents'
                          : idx === 2
                            ? '1 backup static IP allowed (NSE/INVG/67858)'
                            : 'SEBI/HO/MIRSD/MIRSD-PoD/P/CIR/2025/132',
                    tone: deckTones[idx],
                    icon: card.icon,
                  })) as StackedCardItem[]
                }
              />
            </div>

            {/* Open hairline-divided selector rows — equal-height aligned to deck */}
            <div className="flex h-full flex-col justify-between divide-y divide-emerald-900/12 border-y border-emerald-900/12">
              {whyItMattersCards.map((card, idx) => {
                const selected = activeWhyCard === idx;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onMouseEnter={() => setActiveWhyCard(idx)}
                    onClick={() => setActiveWhyCard(idx)}
                    aria-pressed={selected}
                    className={cn(
                      'group relative flex flex-1 min-h-[82px] w-full items-center gap-4 px-4 py-4 text-left transition-all duration-[240ms] ease-smooth sm:px-5',
                      selected ? 'bg-white/95' : 'hover:bg-white/60',
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        'absolute inset-y-2.5 left-0 w-[3px] rounded-full transition-all duration-[240ms] ease-smooth',
                        selected ? 'bg-emerald-600 opacity-100' : 'bg-emerald-500/45 opacity-0 group-hover:opacity-65',
                      )}
                    />
                    <span
                      className={cn(
                        'grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors duration-[240ms] ease-smooth',
                        selected ? 'bg-emerald-600 text-white' : 'bg-emerald-100/90 text-emerald-800',
                      )}
                    >
                      {card.icon}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-800">
                          {card.tag}
                        </span>
                        <span className="font-mono text-xs font-medium text-slate-600 num">0{idx + 1}</span>
                      </div>
                      <h3 className="mt-1 font-display text-[15.5px] font-semibold leading-snug text-ink">
                        {card.title}
                      </h3>
                    </div>
                  </button>
                );
              })}
            </div>
          </Reveal>

          {/* True Horizontal Connected Regulatory Timeline (shaped nodes, not square boxes) */}
          <Reveal delay={80} className="mt-12 border-t border-emerald-900/10 pt-8">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-slate-600">
                Regulatory timeline · Select any milestone
              </span>
              <span className="font-mono text-xs font-medium text-emerald-700">
                {sebiPage.sources.rows[selectedCircularIndex]?.date} · {sebiPage.sources.rows[selectedCircularIndex]?.issuer}
              </span>
            </div>

            <div className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              {/* Connecting horizontal rail on desktop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-6 right-6 top-[15px] hidden h-[2px] bg-emerald-900/15 lg:block"
              />
              {sebiPage.sources.rows.map((row, idx) => {
                const selected = selectedCircularIndex === idx;
                return (
                  <button
                    key={row.document}
                    type="button"
                    onClick={() => {
                      setSelectedCircularIndex(idx);
                      document.getElementById('official-circulars')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    aria-pressed={selected}
                    className="group relative flex flex-col items-start text-left transition-transform duration-200 ease-smooth hover:-translate-y-0.5"
                  >
                    <div className="relative z-10 flex items-center gap-2.5">
                      <span
                        className={cn(
                          'grid h-8 w-8 place-items-center rounded-full border-2 font-mono text-xs font-bold transition-all duration-200 num',
                          selected
                            ? 'border-emerald-600 bg-emerald-600 text-white shadow-sm ring-4 ring-emerald-500/20'
                            : 'border-emerald-700/30 bg-white text-emerald-800 group-hover:border-emerald-600',
                        )}
                      >
                        {idx + 1}
                      </span>
                      <span className="font-mono text-xs font-semibold text-emerald-800 num">
                        {row.date}
                      </span>
                      <span className="font-mono text-[11px] text-slate-500">· {row.issuer}</span>
                    </div>
                    <p
                      className={cn(
                        'mt-3 line-clamp-2 font-display text-sm font-semibold leading-snug transition-colors',
                        selected ? 'text-ink' : 'text-slate-700 group-hover:text-ink',
                      )}
                    >
                      {row.document}
                    </p>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Chapter 3: Indigo-slate Band — Live Network Routing Pipeline & Official Circulars */}
      <section id="official-circulars" className="bg-fintech-indigo scroll-mt-[84px] border-b border-slate-200/80 py-14 sm:py-20">
        <div className="shell space-y-12">
          <Reveal>
            <RoutingDiagram variant="light" />
          </Reveal>

          <Reveal delay={70}>
            <div className="max-w-2xl">
              <p className="eyebrow">Official circulars</p>
              <h2 className="mt-2 h2">{sebiPage.sources.title}</h2>
              <p className="mt-3 body">{sebiPage.sources.intro}</p>
            </div>

            <div className="fx-card mt-7 max-w-full overflow-hidden">
              <ScrollableRail
                ariaLabel="SEBI and NSE source documents table"
                hint="Scroll table horizontally"
                controlsClassName="mb-0 border-b border-slate-200 bg-slate-50 px-4 py-2"
              >
                <table className="doc-table">
                  <thead>
                    <tr>
                      {sebiPage.sources.columns.map((column) => (
                        <th key={column} scope="col">
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sebiPage.sources.rows.map((row, idx) => (
                      <tr
                        key={row.document}
                        onClick={() => setSelectedCircularIndex(idx)}
                        className={cn(
                          'cursor-pointer transition-colors duration-150',
                          selectedCircularIndex === idx && 'bg-emerald-50/70',
                        )}
                      >
                        <td className="break-anywhere font-medium text-ink">
                          {row.url ? (
                            <a
                              href={row.url}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="link-underline break-anywhere"
                            >
                              {row.document}
                            </a>
                          ) : (
                            row.document
                          )}
                        </td>
                        <td className="whitespace-nowrap font-mono text-xs font-medium text-slate-700">
                          {row.issuer}
                        </td>
                        <td className="whitespace-nowrap font-mono text-xs text-slate-600 num">
                          {row.date}
                        </td>
                        <td>{row.summary}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </ScrollableRail>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Chapter 4: Deep Obsidian Compliance Stage — Aligned Left Points + Fixed-Size Non-Scrollable Right Popup Card */}
      <section className="surface-dark bg-fintech-grid-dark relative overflow-hidden border-y border-white/10 py-16 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="ambient-glow drift-aura -left-24 top-10 h-80 w-80 bg-emerald-400/20"
        />
        <div
          aria-hidden="true"
          className="ambient-glow drift-aura -bottom-16 right-8 h-72 w-72 bg-sky-400/15"
          style={{ animationDelay: '-10s' }}
        />
        <div className="shell relative">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-display text-[12px] font-semibold uppercase tracking-[0.1em] text-emerald-400">
                  Visual rule guide
                </p>
                <h2 className="mt-3 font-display text-[28px] font-bold leading-[1.15] tracking-[-0.025em] text-white sm:text-[38px]">
                  {sebiPage.points.title}
                </h2>
                <p className="mt-3 text-[16px] leading-relaxed text-slate-300">
                  {sebiPage.points.intro}
                </p>
              </div>

              <SlidingTabs
                role="group"
                tone="dark"
                ariaLabel="Filter SEBI rule points by topic"
                value={clauseGroup}
                onChange={setClauseGroup}
                options={[
                  { id: 'all', label: 'All 10 points' },
                  { id: 'access', label: 'API & IP access' },
                  { id: 'safety', label: 'Security & backup' },
                  { id: 'limits', label: 'Family, limits & date' },
                ]}
              />
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-[minmax(0,1fr)_500px] xl:grid-cols-[minmax(0,1fr)_540px] lg:gap-10">
            {/* Left: Uniformly aligned rule points list with distinct badge shapes & micro-motion */}
            <ol key={clauseGroup} className="rule-panel-enter flex h-full min-w-0 flex-col gap-2.5">
              {indexedPoints.map(({ item, originalIndex }) => {
                const isActive = activePoint?.originalIndex === originalIndex;
                const isFamilyAnchor = item.title === 'For you and your family only';
                const visual = ruleMotionMeta[originalIndex] ?? ruleMotionMeta[0];
                const badgeAnimClass =
                  visual.motion === 'pulse'
                    ? 'sebi-anim-pulse'
                    : visual.motion === 'slide'
                      ? 'sebi-anim-slide'
                      : visual.motion === 'lock'
                        ? 'sebi-anim-lock'
                        : '';
                return (
                  <li
                    key={item.title}
                    id={isFamilyAnchor ? 'family-accounts' : undefined}
                    className="min-w-0 scroll-mt-[88px]"
                  >
                    <button
                      type="button"
                      data-active={isActive}
                      onMouseEnter={() => setActiveRuleIndex(originalIndex)}
                      onFocus={() => setActiveRuleIndex(originalIndex)}
                      onClick={() => setActiveRuleIndex(originalIndex)}
                      aria-current={isActive ? 'step' : undefined}
                      className={cn(
                        'sebi-rule-item group relative flex min-h-[78px] w-full min-w-0 items-center gap-3.5 overflow-hidden rounded-xl border px-3.5 py-3 text-left transition-all duration-[260ms] ease-smooth sm:gap-4 sm:px-5 lg:h-[84px] lg:min-h-[84px]',
                        visual.motion === 'float' && 'sebi-motion-float',
                        isActive
                          ? 'border-emerald-400/60 bg-white/[0.095] shadow-[0_12px_28px_-14px_rgba(16,185,129,0.35)]'
                          : 'border-white/12 bg-white/[0.03] hover:border-emerald-400/35 hover:bg-white/[0.06]',
                      )}
                    >
                      <span
                        className={cn(
                          'grid h-9 w-9 shrink-0 place-items-center border transition-all duration-[260ms] ease-smooth',
                          visual.badgeShape,
                          badgeAnimClass,
                          isActive
                            ? 'border-emerald-400 bg-emerald-500/20 text-emerald-300'
                            : 'border-white/15 bg-white/[0.05] text-slate-300 group-hover:border-emerald-400/50 group-hover:text-emerald-300',
                        )}
                      >
                        <RuleGlyph index={originalIndex} />
                      </span>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 sm:flex-nowrap">
                          <div className="flex min-w-0 items-center gap-2">
                            <span
                              className={cn(
                                'shrink-0 font-mono text-xs font-semibold transition-colors duration-[240ms] ease-smooth num',
                                isActive ? 'text-emerald-300' : 'text-slate-400 group-hover:text-slate-200',
                              )}
                            >
                              {String(originalIndex + 1).padStart(2, '0')}
                            </span>
                            <h3
                              className={cn(
                                'line-clamp-2 font-display text-[14.5px] font-semibold leading-snug transition-colors duration-[240ms] ease-smooth sm:truncate sm:text-[15px]',
                                isActive ? 'text-white' : 'text-slate-100 group-hover:text-white',
                              )}
                            >
                              {item.title}
                            </h3>
                          </div>
                          <span
                            className={cn(
                              'shrink-0 font-mono text-[10.5px] uppercase tracking-wider transition-all duration-[240ms] ease-smooth',
                              visual.motion === 'slide' && 'sebi-anim-slide',
                              isActive ? 'text-emerald-300' : 'text-slate-400 group-hover:text-emerald-300',
                            )}
                          >
                            {visual.cue}
                          </span>
                        </div>
                        <p
                          className={cn(
                            'mt-1 truncate text-[13px] leading-snug transition-colors duration-[240ms] ease-smooth sm:text-[13.5px]',
                            isActive ? 'text-slate-200' : 'text-slate-300/90 group-hover:text-slate-200',
                          )}
                        >
                          {item.forYou}
                        </p>
                      </div>
                    </button>

                    {/* Inline morph-expanding mobile/tablet visual preview */}
                    <div data-open={isActive} className="morph-expand lg:hidden">
                      <div className="px-2 pb-3 pt-2">
                        <SebiRuleGraphic index={originalIndex} compact />
                        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-emerald-300">
                          Rule summary
                        </p>
                        <p className="mt-1 text-sm leading-relaxed text-slate-100">{item.what}</p>
                        <p className="mt-2 font-mono text-[11.5px] text-slate-300">
                          Source: {item.source}
                        </p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Right: Fixed-width (500px/540px) & Fixed-height (480px) NON-SCROLLABLE popup card (Desktop) */}
            {activePoint ? (
              <div className="hidden h-full w-full min-w-0 lg:block">
                <div className="w-full lg:sticky lg:top-24">
                  {(() => {
                    const activeMeta = ruleMotionMeta[activePoint.originalIndex] ?? ruleMotionMeta[0];
                    const panelAnimClass =
                      activeMeta.motion === 'pulse'
                        ? 'sebi-panel-pulse'
                        : activeMeta.motion === 'slide'
                          ? 'sebi-panel-slide'
                          : activeMeta.motion === 'lock'
                            ? 'sebi-panel-lock'
                            : 'sebi-panel-float';
                    return (
                      <div className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 text-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.55)] lg:h-[480px] lg:min-h-[480px] lg:max-h-[480px]">
                        <div
                          key={activePoint.originalIndex}
                          className={cn(panelAnimClass, 'flex h-full w-full flex-col justify-between overflow-hidden')}
                        >
                          {/* Top section: fixed header, fixed 2-line title slot, fixed graphic slot, and fixed 2-column explanation */}
                          <div className="flex w-full flex-col overflow-hidden">
                            <div className="flex h-9 shrink-0 items-center justify-between gap-3 border-b border-slate-200/90 pb-2.5">
                              <div className="flex min-w-0 items-center gap-2">
                                <span
                                  className={cn(
                                    'grid h-6 w-6 shrink-0 place-items-center border border-emerald-200 bg-emerald-50 text-emerald-800',
                                    activeMeta.badgeShape,
                                  )}
                                >
                                  <RuleGlyph index={activePoint.originalIndex} />
                                </span>
                                <span className="shrink-0 whitespace-nowrap font-mono text-xs font-bold text-emerald-800 num">
                                  Rule {String(activePoint.originalIndex + 1).padStart(2, '0')} / 10
                                </span>
                                <span className="shrink-0 text-slate-300">·</span>
                                <span className="truncate whitespace-nowrap font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-700">
                                  {groupByIndex[activePoint.originalIndex] === 'access'
                                    ? 'API & IP access'
                                    : groupByIndex[activePoint.originalIndex] === 'safety'
                                      ? 'Security & backup'
                                      : 'Family, limits & date'}
                                </span>
                              </div>

                              <div className="flex shrink-0 items-center gap-1.5">
                                <button
                                  type="button"
                                  aria-label="Previous rule"
                                  onClick={() => {
                                    const prevIdx =
                                      (activePointPosition - 1 + indexedPoints.length) % indexedPoints.length;
                                    setActiveRuleIndex(indexedPoints[prevIdx].originalIndex);
                                  }}
                                  className="grid h-7 w-7 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-slate-800 transition-colors duration-[240ms] ease-smooth hover:border-emerald-500/60 hover:bg-emerald-50 hover:text-emerald-800"
                                >
                                  ←
                                </button>
                                <button
                                  type="button"
                                  aria-label="Next rule"
                                  onClick={() => {
                                    const nextIdx = (activePointPosition + 1) % indexedPoints.length;
                                    setActiveRuleIndex(indexedPoints[nextIdx].originalIndex);
                                  }}
                                  className="grid h-7 w-7 place-items-center rounded-lg border border-slate-200 bg-slate-50 text-slate-800 transition-colors duration-[240ms] ease-smooth hover:border-emerald-500/60 hover:bg-emerald-50 hover:text-emerald-800"
                                >
                                  →
                                </button>
                              </div>
                            </div>

                            {/* Fixed-height title slot so graphic & text align identically across all 10 rules */}
                            <div className="mt-3 flex h-[48px] shrink-0 items-center">
                              <h3 className="line-clamp-2 font-display text-[19px] font-bold leading-[1.25] tracking-[-0.02em] text-ink">
                                {activePoint.item.title}
                              </h3>
                            </div>

                            {/* Fixed-height visual diagram slot */}
                            <div className="mt-2.5 shrink-0">
                              <SebiRuleGraphic index={activePoint.originalIndex} compact />
                            </div>

                            {/* Fixed 2-column non-scrollable explanation fitted cleanly inside 500-540px × 480px */}
                            <div className="mt-3.5 grid grid-cols-2 items-start gap-5 border-t border-slate-200/85 pt-3">
                              <div className="min-w-0">
                                <p className="font-display text-[10.5px] font-semibold uppercase tracking-[0.08em] text-slate-600">
                                  Rule summary
                                </p>
                                <ul className="mt-1.5 space-y-1">
                                  {toBullets(activePoint.item.what).map((line) => (
                                    <li key={line} className="text-[13.5px] leading-[1.48] text-slate-800">
                                      {line}
                                    </li>
                                  ))}
                                </ul>
                              </div>

                              <div className="min-w-0">
                                <p className="font-display text-[10.5px] font-semibold uppercase tracking-[0.08em] text-emerald-800">
                                  What it means for you
                                </p>
                                <ul className="mt-1.5 space-y-1">
                                  {toBullets(activePoint.item.forYou).map((line) => (
                                    <li key={line} className="text-[13.5px] font-medium leading-[1.48] text-ink">
                                      {line}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </div>

                          {/* Fixed bottom source footer */}
                          <p className="shrink-0 truncate border-t border-slate-200/90 pt-2.5 font-mono text-[11.5px] font-medium text-slate-700">
                            Source: {activePoint.item.source}
                          </p>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      {/* Chapter 5: Warm Slate — Morph-Expanding Decision Matrix (no checklist card grid) */}
      <section className="bg-fintech-warm border-b border-slate-200/80 py-14 sm:py-20">
        <div className="shell">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">Quick check</p>
                <h2 className="mt-2 h2">{sebiPage.checklist.title}</h2>
              </div>

              <SlidingTabs
                role="group"
                tone="soft"
                ariaLabel="Filter checklist scenarios"
                value={checklistFilter}
                onChange={setChecklistFilter}
                options={[
                  { id: 'all', label: 'All setups' },
                  { id: 'yes', label: 'Static IP needed' },
                  { id: 'no', label: 'Not needed' },
                ]}
              />
            </div>
          </Reveal>

          {/* Hairline-separated decision rows with smooth morph-expand detail */}
          <ul key={checklistFilter} className="fx-card fade-in mt-8 divide-y divide-slate-200/80 overflow-hidden">
            {filteredChecklist.map((item) => {
              const isRequired = item.verdict === 'yes';
              const isOpen = expandedCheck === item.condition;
              return (
                <li key={item.condition}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedCheck(isOpen ? null : item.condition)}
                    className="group flex w-full items-start justify-between gap-4 px-5 py-5 text-left transition-colors duration-150 hover:bg-white sm:items-center sm:px-7"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
                      <span
                        className={cn(
                          'inline-flex w-fit shrink-0 items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider',
                          isRequired ? 'text-emerald-800' : 'text-slate-600',
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'h-2 w-2 rounded-full',
                            isRequired ? 'bg-emerald-600' : 'bg-slate-500',
                          )}
                        />
                        {isRequired ? 'Static IP needed' : 'Not needed'}
                      </span>
                      <span className="font-display text-[16px] font-semibold leading-snug text-ink">
                        {item.condition}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={cn(
                        'grid h-8 w-8 shrink-0 place-items-center rounded-lg border text-sm font-semibold transition-all duration-[240ms] ease-smooth',
                        isOpen
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-200 bg-white text-slate-600 group-hover:border-slate-300',
                      )}
                    >
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>

                  <div data-open={isOpen} className="morph-expand">
                    <div>
                      <div className="flex flex-col justify-between gap-4 border-t border-slate-100 bg-white px-5 py-5 sm:flex-row sm:items-center sm:px-7">
                        <p className="max-w-2xl text-[15px] leading-relaxed text-slate-700">
                          {item.answer}
                        </p>
                        {isRequired ? (
                          <ButtonLink to="/get-ip" variant="accent" size="sm" className="shrink-0">
                            Get your static IP →
                          </ButtonLink>
                        ) : (
                          <span className="shrink-0 font-mono text-xs text-slate-600">
                            Applies only if placing orders through broker APIs.
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Chapter 6: Sky Blue Compliance Mapping & Open Architectural Boundaries (no box-in-box) */}
      <section className="bg-fintech-sky border-b border-slate-200/80 py-14 sm:py-20">
        <div className="shell space-y-16">
          <div>
            <Reveal>
              <p className="eyebrow">Compliance mapping</p>
              <h2 className="mt-2 h2">{sebiPage.mapping.title}</h2>
            </Reveal>
            <Reveal delay={80}>
              <div className="fx-card mt-7 max-w-full overflow-hidden">
                <ScrollableRail
                  ariaLabel="SEBI rule to setup mapping table"
                  hint="Scroll table horizontally"
                  controlsClassName="mb-0 border-b border-slate-200 bg-slate-50 px-4 py-2"
                >
                  <table className="doc-table">
                    <thead>
                      <tr>
                        {sebiPage.mapping.columns.map((column) => (
                          <th key={column} scope="col">
                            {column}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sebiPage.mapping.rows.map((row) => (
                        <tr key={row.asks}>
                          <th scope="row">{row.asks}</th>
                          <td>{row.meets}</td>
                          <td className="whitespace-nowrap font-mono text-xs text-slate-600">
                            {row.reference}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </ScrollableRail>
              </div>
            </Reveal>
          </div>

          {/* Open Editorial Boundaries Split — zero boxed wrapper */}
          <Reveal delay={80} className="border-t border-slate-200/90 pt-14">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:items-start">
              <div>
                <p className="eyebrow">Scope &amp; boundaries</p>
                <h2 className="mt-2 h2">{sebiPage.disclaimer.title}</h2>
                <p className="mt-4 max-w-md body-sm">{sebiPage.closing}</p>
                <p className="mt-2 footnote">{withPlaceholder.lastChecked()}</p>
                <ButtonLink to={sebiPage.cta.to} size="lg" className="mt-6">
                  {sebiPage.cta.label}
                </ButtonLink>
              </div>

              <ol className="divide-y divide-slate-200 border-y border-slate-200">
                {sebiPage.disclaimer.paragraphs.map((paragraph, idx) => (
                  <li key={paragraph} className="flex items-start gap-4 py-5">
                    <span className="mt-0.5 font-mono text-xs font-semibold text-emerald-700 num">
                      0{idx + 1}
                    </span>
                    <p className="text-[15.5px] leading-relaxed text-slate-700">{paragraph}</p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
