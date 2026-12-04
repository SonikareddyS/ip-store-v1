import { SmartLink } from '@/components/ui/SmartLink';

export function NotFoundPage() {
  return (
    <section className="bg-paper py-20 sm:py-24">
      <div className="shell">
        <p className="eyebrow">404</p>
        <h1 className="h1 mt-3">That page isn’t here</h1>
        <p className="body mt-3 max-w-lg">
          The link may be old, or the page may not have been written yet.
        </p>
        <SmartLink to="/" className="link-underline mt-6 text-base">
          Back to the homepage →
        </SmartLink>
      </div>
    </section>
  );
}
