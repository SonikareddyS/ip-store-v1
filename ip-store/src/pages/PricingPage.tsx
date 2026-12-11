import { useNavigate, useParams } from 'react-router-dom';
import { pricingCopy, seo } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { PricingSection } from '@/components/home/PricingSection';
import { TiltCard } from '@/components/ui/Card3D';
import { pricingConfig, terms } from '@/config/pricing';
import { formatInr } from '@/lib/pricing';
import type { TermMonths } from '@/types';

/** /pricing and /pricing/:term — the term lives in the URL, so it is shareable. */
export function PricingPage() {
  useDocumentMeta({ title: seo.pricing.title, description: seo.home.description });
  const { term } = useParams();
  const navigate = useNavigate();

  const parsed = Number(term);
  const months = (terms.some((t) => t.months === parsed) ? parsed : 1) as TermMonths;

  return (
    <>
      <PageHeader
        eyebrow={pricingCopy.eyebrow}
        title={pricingCopy.h2}
        intro={<p>{pricingCopy.sub}</p>}
        aside={
          <TiltCard maxTilt={3.8} float tone="dark" className="w-full min-w-0">
            <div className="surface-dark relative w-full min-w-0 overflow-hidden rounded-2xl p-5 text-white sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-400/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="flow-beam pointer-events-none absolute -top-20 left-0 h-44 w-1/2 bg-gradient-to-r from-transparent via-emerald-400/10 to-transparent blur-2xl"
              />
              <div className="min-w-0 depth-layer-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="font-display text-xs font-semibold uppercase tracking-[0.09em] text-emerald-400">
                    At a glance
                  </p>
                  <span className="font-mono text-[11px] text-slate-400">INR · Transparent rates</span>
                </div>
                <dl className="mt-4 space-y-2.5 text-sm">
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 border-b border-white/10 pb-2.5">
                    <dt className="text-slate-300">IPv4 static IP</dt>
                    <dd className="font-mono font-semibold text-white num">₹350/mo + GST</dd>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 border-b border-white/10 pb-2.5">
                    <dt className="text-slate-300">IPv6 static IP</dt>
                    <dd className="font-mono font-semibold text-emerald-300 num">₹150/mo + GST</dd>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 border-b border-white/10 pb-2.5">
                    <dt className="text-slate-300">Extra / switch broker</dt>
                    <dd className="font-mono font-medium text-white num">
                      {formatInr(pricingConfig.extraBrokerMonthlyInr)}/mo or change
                    </dd>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 pt-0.5">
                    <dt className="text-slate-300">Tax</dt>
                    <dd className="font-mono text-xs text-slate-300 num">
                      {pricingConfig.gstPercent}% GST invoice
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </TiltCard>
        }
      />
      <PricingSection
        showHeading={false}
        months={months}
        onMonthsChange={(next) => navigate(`/pricing/${next}`, { replace: true })}
      />
    </>
  );
}
