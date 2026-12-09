import { Reveal } from '@/components/ui/Reveal';
import { SmartLink } from '@/components/ui/SmartLink';

export function NotFoundPage() {
  return (
    <section className="bg-fintech-hero bg-fintech-grid-light relative overflow-hidden py-20 sm:py-24">
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura -right-16 -top-16 h-72 w-72 bg-emerald-400/20"
      />
      <Reveal className="shell relative">
        <div className="fx-card max-w-xl p-8 sm:p-10">
          <p className="eyebrow">404</p>
          <h1 className="h1 mt-3">That page isn’t here</h1>
          <p className="body mt-3 max-w-lg">
            The link may be old, or the page may not have been written yet.
          </p>
          <SmartLink to="/" className="link-underline mt-6 text-base">
            Back to the homepage →
          </SmartLink>
        </div>
      </Reveal>
    </section>
  );
}
