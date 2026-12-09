import { useEffect, useState } from 'react';
import { officialDocuments, whyYouNeed } from '@/config/siteConfig';
import { SmartLink } from '@/components/ui/SmartLink';
import { Reveal } from '@/components/ui/Reveal';
import { TiltCard } from '@/components/ui/Card3D';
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
        className="mt-5 rounded-xl border border-slate-200/90 bg-slate-50/90 p-3.5"
      >
        <svg viewBox="0 0 320 98" className="h-auto w-full" fill="none">
          <rect x="2" y="4" width="102" height="34" rx="7" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="12" y="25" fill="#334155" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            {prevIp}
          </text>
          <path d="M108 21h18" stroke="#F43F5E" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="130" y="4" width="102" height="34" rx="7" fill="#FFF1F2" stroke="#FDA4AF" />
          <text x="140" y="25" fill="#BE123C" fontSize="12" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            {nextIp}
          </text>
          <path d="M236 21h10" stroke="#F43F5E" strokeWidth="1.6" strokeLinecap="round" />
          <rect x="248" y="4" width="70" height="34" rx="7" fill="#FFE4E6" stroke="#FDA4AF" />
          <text x="283" y="25" textAnchor="middle" fill="#BE123C" fontSize="12" fontWeight="700" fontFamily="DM Sans, sans-serif">
            Blocked
          </text>

          <line x1="2" y1="49" x2="318" y2="49" stroke="#E2E8F0" strokeWidth="1" />
          <rect x="2" y="60" width="134" height="34" rx="7" fill="#ECFDF5" stroke="#6EE7B7" />
          <text x="14" y="81" fill="#047857" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            103.x.x.x Fixed
          </text>
          <path d="M142 77h72" stroke="#A7F3D0" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M142 77h72" stroke="#059669" strokeWidth="2" strokeLinecap="round" className="packet-flow" />
          <path d="m209 73 5 4-5 4" stroke="#059669" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="220" y="60" width="98" height="34" rx="7" fill="#D1FAE5" stroke="#34D399" />
          <text x="269" y="81" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="700" fontFamily="DM Sans, sans-serif">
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
        className="mt-5 rounded-xl border border-slate-200/90 bg-slate-50/90 p-3.5"
      >
        <svg viewBox="0 0 320 98" className="h-auto w-full" fill="none">
          <rect x="2" y="4" width="76" height="38" rx="7" fill="#FFFFFF" stroke="#CBD5E1" />
          <circle cx="18" cy="20" r="4.5" stroke="#047857" strokeWidth="1.5" />
          <path d="M11 31c1.8-3.2 12.2-3.2 14 0" stroke="#047857" strokeWidth="1.5" strokeLinecap="round" />
          <text x="31" y="27" fill="#0F172A" fontSize="12.5" fontWeight="700" fontFamily="DM Sans, sans-serif">
            You
          </text>

          <path d="M82 23h22" stroke="#A7F3D0" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M82 23h22" stroke="#059669" strokeWidth="2" strokeLinecap="round" className="packet-flow" />
          <rect x="108" y="4" width="106" height="38" rx="7" fill="#ECFDF5" stroke="#6EE7B7" />
          <text x="161" y="27" textAnchor="middle" fill="#047857" fontSize="12.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            103.x.x.x
          </text>

          <path d="M218 23h16" stroke="#A7F3D0" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M218 23h16" stroke="#059669" strokeWidth="2" strokeLinecap="round" className="packet-flow" />
          <rect x="236" y="4" width="82" height="38" rx="7" fill="#D1FAE5" stroke="#34D399" />
          <text x="277" y="27" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="700" fontFamily="DM Sans, sans-serif">
            Traced ✓
          </text>

          <rect x="2" y="56" width="188" height="36" rx="7" fill="#FFFFFF" stroke="#CBD5E1" />
          <text x="14" y="79" fill="#475569" fontSize="12" fontWeight="500" fontFamily="DM Sans, sans-serif">
            Shared VPN / Café Wi-Fi
          </text>
          <path d="M194 74h14" stroke="#F43F5E" strokeWidth="1.5" strokeDasharray="3 2" />
          <rect x="210" y="56" width="108" height="36" rx="7" fill="#FFF1F2" stroke="#FDA4AF" />
          <text x="264" y="79" textAnchor="middle" fill="#BE123C" fontSize="12" fontWeight="700" fontFamily="DM Sans, sans-serif">
            Unverified ✕
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="mt-5 rounded-xl border border-slate-200/90 bg-slate-50/90 p-3.5"
    >
      <svg viewBox="0 0 320 98" className="h-auto w-full" fill="none">
        <text x="2" y="18" fill="#0F172A" fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          Weekly exchange window
        </text>
        <text x="318" y="18" textAnchor="end" fill="#047857" fontSize="12" fontWeight="700" fontFamily="JetBrains Mono, monospace">
          Max 1 / wk
        </text>

        <line x1="20" y1="33" x2="300" y2="33" stroke="#E2E8F0" strokeWidth="1.6" strokeLinecap="round" />
        <line x1="20" y1="33" x2="300" y2="33" stroke="#059669" strokeWidth="1.8" strokeLinecap="round" className="packet-flow" />

        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, idx) => {
          const x = 2 + idx * 46;
          const active = idx === 0;
          return (
            <g key={`${day}-${idx}`}>
              <rect
                x={x}
                y="40"
                width="38"
                height="50"
                rx="6"
                fill={active ? '#ECFDF5' : '#FFFFFF'}
                stroke={active ? '#059669' : '#CBD5E1'}
              />
              <text
                x={x + 19}
                y="60"
                textAnchor="middle"
                fill={active ? '#047857' : '#475569'}
                fontSize="12"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {day}
              </text>
              {active ? (
                <circle cx={x + 19} cy="77" r="4" fill="#059669" />
              ) : (
                <path
                  d={`M${x + 15} 75v-2.2a3.5 3.5 0 0 1 7 0V75m-8 0h9v7h-9z`}
                  stroke="#94A3B8"
                  strokeWidth="1.4"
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
    <section id="why-you-need-one" className="bg-fintech-mint scroll-mt-[84px] border-b border-slate-200/80 py-16 sm:py-24">
      <div className="shell">
        <Reveal className="min-w-0 max-w-3xl">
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
              className="break-anywhere underline decoration-slate-300 underline-offset-2 transition-colors duration-150 ease-smooth hover:text-green-700 hover:decoration-green-700"
            >
              {whyYouNeed.sourceCitation}
            </a>
          </p>
        </Reveal>

        <ScrollableRail
          className="mt-10 pb-1 md:overflow-visible"
          ariaLabel="Why static IP rules matter"
          hint="Swipe cards"
        >
          <Reveal className="reveal-stagger flex items-stretch snap-x snap-mandatory gap-5 md:grid md:grid-cols-3">
            {whyYouNeed.cards.map((card, index) => (
              <TiltCard
                key={card.title}
                maxTilt={3.2}
                className="h-full w-[84%] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none"
              >
                <article className="group fx-card flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold tracking-wider text-emerald-700 num">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span
                        className={
                          index === 0
                            ? 'font-mono text-[11px] font-semibold text-rose-700'
                            : 'font-mono text-[11px] font-semibold text-emerald-700'
                        }
                      >
                        {index === 0 ? 'Risk · Dynamic IP' : index === 1 ? 'Rule · Traceable' : 'Limit · 1 / week'}
                      </span>
                    </div>
                    <h3 className="h3 mt-3">{card.title}</h3>
                    <p className="mt-2.5 body-sm">{card.body}</p>
                  </div>
                  <div className="mt-auto border-t border-slate-100 pt-1">
                    <WhyCardVisual index={index} />
                  </div>
                </article>
              </TiltCard>
            ))}
          </Reveal>
        </ScrollableRail>

        <SmartLink to={whyYouNeed.link.to} className="link-underline mt-9 inline-flex text-[15px]">
          {whyYouNeed.link.label}
        </SmartLink>
      </div>
    </section>
  );
}
