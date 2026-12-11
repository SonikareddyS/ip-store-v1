import { Link, useParams } from 'react-router-dom';
import { brokerCheck, howItWorks, pickSetup, routes, seo } from '@/config/siteConfig';
import { brokers, findBrokerById } from '@/config/brokers';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { ButtonLink } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { TiltCard } from '@/components/ui/Card3D';
import { Reveal } from '@/components/ui/Reveal';
import { RoutingDiagram } from '@/components/ui/RoutingDiagram';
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
        className=""
        aside={
          <TiltCard maxTilt={3.2} float>
            <div className="fx-card p-5">
              <p className="font-display text-xs font-semibold uppercase tracking-[0.08em] text-slate-500">
                Protocols
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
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
              <ButtonLink to={`${routes.getIp}/${broker.protocols?.includes('ipv6') ? 'ipv6' : 'ipv4'}`} full className="mt-5">
                Get your static IP
              </ButtonLink>
            </div>
          </TiltCard>
        }
      />

      <section className="bg-fintech-mint border-b border-slate-200 py-8 sm:py-10">
        <div className="shell">
          <RoutingDiagram variant="light" />
        </div>
      </section>

      <section className="bg-fintech-warm border-b border-slate-200/80 py-14 sm:py-16">
        <div className="shell grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-14">
          <div className="min-w-0">
            <Reveal>
              <h2 className="h2">{howItWorks.steps[3].title}</h2>
              <p className="body mt-3">{howItWorks.steps[3].body}</p>
            </Reveal>

            <Reveal as="ol" className="reveal-stagger mt-6 space-y-3">
              {howItWorks.steps.map((step, index) => (
                <li key={step.title}>
                  <TiltCard maxTilt={2.6}>
                    <div className="group fx-card flex gap-3.5 p-4">
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-emerald-200 bg-emerald-50 font-mono text-xs font-semibold text-emerald-700 num transition-colors duration-200 ease-smooth group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <div>
                        <p className="h4">{step.title}</p>
                        <p className="body-sm mt-1">{step.body}</p>
                      </div>
                    </div>
                  </TiltCard>
                </li>
              ))}
            </Reveal>

            <p className="body-sm mt-6 rounded-lg border border-slate-200 bg-slate-50 px-4 py-3">
              {pickSetup.personas[0].title}: {pickSetup.personas[0].body}
            </p>
          </div>

          <Reveal delay={80} className="min-w-0">
            <TiltCard maxTilt={2.2}>
              <CodeBlock
                code={howItWorks.developerTab.code}
                label="python"
                copyLabel={howItWorks.developerTab.copyLabel}
                copiedLabel={howItWorks.developerTab.copiedLabel}
              />
            </TiltCard>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink to={broker.guidePath} variant="outline">
                {broker.name} setup guide
              </ButtonLink>
              <ButtonLink to={routes.brokers} variant="ghost" className="group">
                <span>All brokers</span>
                <span aria-hidden="true" className="inline-block transition-transform duration-200 ease-smooth group-hover:translate-x-1">
                  →
                </span>
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-fintech-indigo py-12 sm:py-14">
        <Reveal className="shell">
          <p className="eyebrow">Other supported brokers</p>
          <ul className="mt-4 flex flex-wrap gap-2.5">
            {brokers
              .filter((item) => item.id !== broker.id)
              .map((item) => (
                <li key={item.id}>
                  <Link
                    to={`${routes.brokers}/${item.id}`}
                    className="fx-card inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-[14px] font-medium text-slate-700 hover:text-emerald-800"
                  >
                    <span>{item.name}</span>
                    {item.protocols ? (
                      <span className="font-mono text-[11px] text-emerald-700">
                        {item.protocols.map((p) => (p === 'ipv4' ? 'IPv4' : 'IPv6')).join('/')}
                      </span>
                    ) : null}
                  </Link>
                </li>
              ))}
          </ul>
        </Reveal>
      </section>
    </>
  );
}
