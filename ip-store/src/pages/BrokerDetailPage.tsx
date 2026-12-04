import { Link, useParams } from 'react-router-dom';
import { brokerCheck, howItWorks, pickSetup, routes, seo } from '@/config/siteConfig';
import { brokers, findBrokerById } from '@/config/brokers';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { ButtonLink } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { NotFoundPage } from '@/pages/NotFoundPage';

/**
 * /brokers/:brokerId — a dynamic route driven by the broker catalogue.
 * Copy is limited to what the deck says about that broker plus the shared
 * "Register and connect" step, so nothing is invented per broker.
 */
export function BrokerDetailPage() {
  const { brokerId } = useParams();
  const broker = brokerId ? findBrokerById(brokerId) : undefined;

  useDocumentMeta({
    title: broker ? `${broker.name} static IP setup | IP Store` : seo.brokers.title,
    description: seo.home.description,
  });

  if (!broker) return <NotFoundPage />;

  const protocolLabels = broker.protocols?.map((p) => (p === 'ipv4' ? 'IPv4' : 'IPv6')) ?? null;

  return (
    <>
      <PageHeader
        eyebrow="Brokers"
        title={broker.name}
        intro={
          <div className="space-y-3">
            <p>
              {protocolLabels
                ? brokerCheck.foundTemplate(broker.name, protocolLabels)
                : brokerCheck.foundWithoutProtocolsTemplate(broker.name)}
            </p>
            <p className="small">{brokerCheck.label}</p>
          </div>
        }
        aside={
          <div className="rounded-xl border border-line bg-white p-5 shadow-card transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:shadow-md">
            <p className="label">Protocols</p>
            <div className="mt-2.5 flex flex-wrap gap-1.5">
              {broker.protocols ? (
                broker.protocols.map((protocol) => (
                  <Badge key={protocol} tone="mint">
                    {protocol === 'ipv4' ? 'IPv4' : 'IPv6'}
                  </Badge>
                ))
              ) : (
                <Badge tone="neutral">Check with your broker</Badge>
              )}
            </div>
            <ButtonLink to={`${routes.getIp}/${broker.protocols?.includes('ipv6') ? 'ipv6' : 'ipv4'}`} full className="mt-4">
              Get your static IP
            </ButtonLink>
          </div>
        }
      />

      <section className="border-b border-line bg-white py-14 sm:py-16">
        <div className="shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-14">
          <div className="min-w-0">
            <h2 className="h2">{howItWorks.steps[3].title}</h2>
            <p className="body mt-3">{howItWorks.steps[3].body}</p>

            <ol className="mt-6 space-y-3">
              {howItWorks.steps.map((step, index) => (
                <li key={step.title} className="flex gap-3.5">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full border border-green-700/25 bg-mint text-sm font-semibold text-green-700">
                    {index + 1}
                  </span>
                  <div>
                    <p className="h4">{step.title}</p>
                    <p className="body-sm mt-1">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="body-sm mt-6">
              {pickSetup.personas[0].title}: {pickSetup.personas[0].body}
            </p>
          </div>

          <div className="min-w-0">
            <CodeBlock
              code={howItWorks.developerTab.code}
              label="python"
              copyLabel={howItWorks.developerTab.copyLabel}
              copiedLabel={howItWorks.developerTab.copiedLabel}
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to={broker.guidePath} variant="outline">
                {broker.name} setup guide
              </ButtonLink>
              <ButtonLink to={routes.brokers} variant="ghost" className="group">
                <span>All brokers</span>
                <span aria-hidden="true" className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1">
                  →
                </span>
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper py-12">
        <div className="shell">
          <p className="label">Brokers</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {brokers
              .filter((item) => item.id !== broker.id)
              .map((item) => (
                <li key={item.id}>
                  <Link
                    to={`${routes.brokers}/${item.id}`}
                    className="inline-flex rounded-full border border-line bg-white px-3.5 py-1.5 text-[14px] text-body transition-all duration-200 ease-out hover:-translate-y-px hover:border-emerald-500/50 hover:bg-mint hover:text-green-700 active:translate-y-0 active:scale-[0.98]"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>
    </>
  );
}
