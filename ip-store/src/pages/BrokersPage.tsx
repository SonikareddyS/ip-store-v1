import { Link } from 'react-router-dom';
import { brokerCheck, routes, seo } from '@/config/siteConfig';
import { brokers } from '@/config/brokers';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { BrokerCheck } from '@/components/home/BrokerCheck';
import { ComparePreview } from '@/components/home/ComparePreview';
import { Badge } from '@/components/ui/Badge';

/** /brokers — search plus a data-driven list linking to /brokers/:brokerId. */
export function BrokersPage() {
  useDocumentMeta({ title: seo.brokers.title, description: seo.home.description });

  return (
    <>
      <PageHeader
        eyebrow="Brokers"
        title={brokerCheck.label}
        intro={<p>Search your broker below to check protocol support and open its step-by-step setup guide.</p>}
      />

      <BrokerCheck />

      <section className="border-b border-line bg-paper py-12 sm:py-14">
        <div className="shell">
          <h2 className="h3">Brokers</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {brokers.map((broker) => (
              <li key={broker.id}>
                <Link
                  to={`${routes.brokers}/${broker.id}`}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3.5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md active:translate-y-0"
                >
                  <span className="text-[15.5px] font-medium text-ink">{broker.name}</span>
                  <span className="flex items-center gap-2">
                    {broker.protocols ? (
                      <Badge tone="mint">
                        {broker.protocols.map((p) => (p === 'ipv4' ? 'IPv4' : 'IPv6')).join(' · ')}
                      </Badge>
                    ) : null}
                    <span className="text-subtle transition-transform duration-200 ease-out group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ComparePreview />
    </>
  );
}
