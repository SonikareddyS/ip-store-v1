import { seo } from '@/config/siteConfig';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { Hero } from '@/components/home/Hero';
import { BrokerCheck } from '@/components/home/BrokerCheck';
import { WhyYouNeed } from '@/components/home/WhyYouNeed';
import { PickSetup } from '@/components/home/PickSetup';
import { WhyIpStore } from '@/components/home/WhyIpStore';
import { HowItWorks } from '@/components/home/HowItWorks';
import { PricingSection } from '@/components/home/PricingSection';
import { ComparePreview } from '@/components/home/ComparePreview';
import { DashboardPreview } from '@/components/home/DashboardPreview';
import { FaqPreview } from '@/components/home/FaqPreview';
import { FinalCta } from '@/components/home/FinalCta';

/** Homepage — sections 2 to 12 of the copy deck, in order. */
export function HomePage() {
  useDocumentMeta(seo.home);

  return (
    <>
      <Hero />
      <BrokerCheck />
      <WhyYouNeed />
      <PickSetup />
      <WhyIpStore />
      <HowItWorks />
      <PricingSection />
      <ComparePreview />
      <DashboardPreview />
      <FaqPreview />
      <FinalCta />
    </>
  );
}
