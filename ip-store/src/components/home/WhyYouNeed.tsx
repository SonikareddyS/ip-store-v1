import { useEffect, useState } from 'react';
import { officialDocuments, whyYouNeed } from '@/config/siteConfig';
import { SmartLink } from '@/components/ui/SmartLink';
import { Reveal } from '@/components/ui/Reveal';
import { ScrollableRail } from '@/components/ui/ScrollableRail';

const dynamicIps = ['49.36.12.88', '49.36.91.14', '49.36.44.07'];

function WhyCardVisual({ index }: { index: number }) {
  const [ipStep, setIpStep] = useState(0);

  useEffect(() => {
    if (index !== 0) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setIpStep((prev) => (prev + 1) % dynamicIps.length);
    }, 1800);
    return () => window.clearInterval(timer);
  }, [index]);

  if (index === 0) {
    const prevIp = dynamicIps[ipStep];
    const nextIp = dynamicIps[(ipStep + 1) % dynamicIps.length];
    return (
      <div
        aria-hidden="true"
        className="mt-5 rounded-xl border border-line bg-[#F8FAFC] p-3.5"
      >
        <svg viewBox="0 0 280 86" className="h-auto w-full" fill="none">
          {/* Top row: Router reconnect -> live cycling IP -> Broker rejects */}
          <rect x="2" y="4" width="84" height="28" rx="6" fill="#FFFFFF" stroke="#E2E8F0" />
          <text x="10" y="21" fill="#475569" fontSize="10" fontFamily="ui-monospace, monospace">
            {prevIp}
          </text>
          <path d="M90 18h20" stroke="#94A3B8" strokeWidth="1.5" className="packet-flow" strokeLinecap="round" />
          <path d="m106 14 4 4-4 4" stroke="#94A3B8" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="114" y="4" width="84" height="28" rx="6" fill="#FFFFFF" stroke="#FCA5A5" />
          <text x="122" y="21" fill="#DC2626" fontSize="10" fontFamily="ui-monospace, monospace">
            {nextIp}
          </text>
          <path d="M202 18h14" stroke="#EF4444" strokeWidth="1.5" strokeLinecap="round" />
          <rect x="218" y="4" width="60" height="28" rx="6" fill="#FEF2F2" stroke="#FECACA" />
          <text x="248" y="21" textAnchor="middle" fill="#B91C1C" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
            Blocked
          </text>

          {/* Bottom row: Static IP locked with animated green beam */}
          <line x1="2" y1="44" x2="278" y2="44" stroke="#E2E8F0" strokeWidth="1" />
          <rect x="2" y="54" width="120" height="28" rx="6" fill="#E7F4EB" stroke="#BCE2CB" />
          <circle cx="14" cy="68" r="3.5" fill="#047857" />
          <text x="24" y="71" fill="#047857" fontSize="10.5" fontWeight="600" fontFamily="ui-monospace, monospace">
            103.x.x.x Fixed
          </text>
          <path d="M128 68h74" stroke="#A7F3D0" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M128 68h74" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
          <path d="m197 64 5 4-5 4" stroke="#059669" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="206" y="54" width="72" height="28" rx="6" fill="#FFFFFF" stroke="#A7F3D0" />
          <text x="242" y="71" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
            Accepted ✓
          </text>
        </svg>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div
        aria-hidden="true"
        className="mt-5 rounded-xl border border-line bg-[#F8FAFC] p-3.5"
      >
        <svg viewBox="0 0 280 86" className="h-auto w-full" fill="none">
          {/* Animated single encrypted beam from investor node to broker trace */}
          <rect x="2" y="4" width="76" height="32" rx="7" fill="#FFFFFF" stroke="#E2E8F0" />
          <circle cx="16" cy="18" r="4" stroke="#047857" strokeWidth="1.4" />
          <path d="M10 28c1.5-3 10.5-3 12 0" stroke="#047857" strokeWidth="1.4" strokeLinecap="round" />
          <text x="27" y="23" fill="#0F172A" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">
            You
          </text>

          <path d="M82 20h20" stroke="#A7F3D0" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M82 20h20" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
          <rect x="104" y="4" width="90" height="32" rx="7" fill="#E7F4EB" stroke="#BCE2CB" />
          <text x="149" y="23" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="600" fontFamily="ui-monospace, monospace">
            103.x.x.x
          </text>

          <path d="M198 20h14" stroke="#A7F3D0" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M198 20h14" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />
          <rect x="214" y="4" width="64" height="32" rx="7" fill="#FFFFFF" stroke="#A7F3D0" />
          <text x="246" y="23" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="600" fontFamily="Inter, sans-serif">
            Traced ✓
          </text>

          {/* Shared VPN dimmed */}
          <rect x="2" y="50" width="166" height="30" rx="6" fill="#FFFFFF" stroke="#E2E8F0" opacity="0.7" />
          <text x="12" y="69" fill="#64748B" fontSize="10" fontFamily="Inter, sans-serif">
            Shared VPN / Public Wi-Fi
          </text>
          <path d="M172 65h16" stroke="#CBD5E1" strokeWidth="1.4" strokeDasharray="3 2" />
          <rect x="190" y="50" width="88" height="30" rx="6" fill="#F1F5F9" stroke="#CBD5E1" />
          <text x="234" y="69" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="500" fontFamily="Inter, sans-serif">
            No clear trace
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="mt-5 rounded-xl border border-line bg-[#F8FAFC] p-3.5"
    >
      <svg viewBox="0 0 280 86" className="h-auto w-full" fill="none">
        <text x="2" y="16" fill="#0F172A" fontSize="10.5" fontWeight="600" fontFamily="Inter, sans-serif">
          Weekly exchange window
        </text>
        <rect x="184" y="3" width="94" height="20" rx="10" fill="#E7F4EB" stroke="#BCE2CB" />
        <text x="231" y="16" textAnchor="middle" fill="#047857" fontSize="9.5" fontWeight="600" fontFamily="ui-monospace, monospace">
          Max 1 / week
        </text>

        {/* Animated weekly lock beam connecting Monday through Sunday */}
        <line x1="19" y1="30" x2="259" y2="30" stroke="#E2E8F0" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="19" y1="30" x2="259" y2="30" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" className="packet-flow" />

        {/* 7-day calendar strip */}
        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => {
          const x = 2 + idx * 40;
          const active = idx === 0;
          return (
            <g key={`${day}-${idx}`}>
              <rect
                x={x}
                y="34"
                width="34"
                height="44"
                rx="6"
                fill={active ? '#E7F4EB' : '#FFFFFF'}
                stroke={active ? '#059669' : '#E2E8F0'}
              />
              <text
                x={x + 17}
                y="51"
                textAnchor="middle"
                fill={active ? '#047857' : '#64748B'}
                fontSize="10"
                fontWeight="600"
                fontFamily="ui-monospace, monospace"
              >
                {day}
              </text>
              {active ? (
                <circle cx={x + 17} cy="66" r="4" fill="#059669" />
              ) : (
                <path
                  d={`M${x + 14} 64v-2a3 3 0 0 1 6 0v2m-7 0h8v6h-8z`}
                  stroke="#94A3B8"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** Section 4: the April 2026 mandate, the citation, and the three problems. */
export function WhyYouNeed() {
  return (
    <section id="why-you-need-one" className="scroll-mt-[88px] border-b border-line bg-[#F8FAFC] py-16 sm:py-20">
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

        <ScrollableRail
          className="mt-8 pb-1 md:overflow-visible"
          ariaLabel="Why static IP rules matter"
          hint="Swipe cards"
        >
          <Reveal className="reveal-stagger flex snap-x snap-mandatory gap-4 md:grid md:grid-cols-3">
            {whyYouNeed.cards.map((card, index) => (
              <article
                key={card.title}
                className="group card flex w-[84%] max-w-[330px] shrink-0 snap-start flex-col justify-between p-6 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md md:w-auto md:max-w-none"
              >
                <div>
                  <span className="mb-4 grid h-9 w-9 place-items-center rounded-lg bg-mint font-mono text-sm font-semibold text-green-700 transition-colors duration-200 ease-out num group-hover:bg-emerald-600 group-hover:text-white">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="h3">{card.title}</h3>
                  <p className="mt-2.5 body-sm">{card.body}</p>
                </div>
                <WhyCardVisual index={index} />
              </article>
            ))}
          </Reveal>
        </ScrollableRail>

        <SmartLink to={whyYouNeed.link.to} className="link-underline mt-8 inline-flex text-base">
          {whyYouNeed.link.label}
        </SmartLink>
      </div>
    </section>
  );
}
