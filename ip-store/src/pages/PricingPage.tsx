import { useNavigate, useParams } from 'react-router-dom';
import { pricingCopy, seo } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { PricingSection } from '@/components/home/PricingSection';
import { terms } from '@/config/pricing';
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
      <PageHeader eyebrow={pricingCopy.eyebrow} title={pricingCopy.h2} intro={<p>{pricingCopy.sub}</p>} />
      <PricingSection
        showHeading={false}
        months={months}
        onMonthsChange={(next) => navigate(`/pricing/${next}`, { replace: true })}
      />
    </>
  );
}
