import { useParams } from 'react-router-dom';
import { brokerCheck, howItWorks, pickSetup, routes, seo, withPlaceholder } from '@/config/siteConfig';
import { brokers, findBrokerById } from '@/config/brokers';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { PageHeader } from '@/components/layout/PageHeader';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { Badge } from '@/components/ui/Badge';
import { ButtonLink } from '@/components/ui/Button';
import { SmartLink } from '@/components/ui/SmartLink';
import { NotFoundPage } from '@/pages/NotFoundPage';

/**
 * /setup-guides and /setup-guides/:brokerId — the four steps, the code sample,
 * and one anchor per broker. The optional param highlights that broker.
 */
export function SetupGuidesPage() {
  const { brokerId } = useParams();
  const broker = brokerId ? findBrokerById(brokerId) : undefined;

  useDocumentMeta({
    title: broker ? `${broker.name} setup guide | IP Store` : seo.setupGuides.title,
    description: seo.home.description,
  });

  if (brokerId && !broker) return <NotFoundPage />;

  const selfCoder = pickSetup.personas[0];
  const toolUser = pickSetup.personas[1];

  return (
    <>
      <PageHeader
        eyebrow="Setup guides"
        title={broker ? broker.name : howItWorks.h2}
        intro={
          <div className="space-y-3">
            {broker ? (
              <p>
                {broker.protocols
                  ? brokerCheck.foundTemplate(
                      broker.name,
                      broker.protocols.map((p) => (p === 'ipv4' ? 'IPv4' : 'IPv6')),
                    )
                  : brokerCheck.foundWithoutProtocolsTemplate(broker.name)}
              </p>
            ) : null}
            <p>{howItWorks.steps[3].body}</p>
          </div>
        }
        aside={
          broker ? (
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
          ) : null
        }
      />

      <section className="border-b border-line bg-white py-14 sm:py-16">
        <div className="shell">
          <ol className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {howItWorks.steps.map((step, index) => (
              <li
                key={step.title}
                className="group rounded-xl border border-line bg-paper/50 p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:bg-mint/30 hover:shadow-md"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full border border-green-700/25 bg-mint text-sm font-semibold text-green-700 transition-all duration-200 ease-out num group-hover:scale-105 group-hover:border-emerald-600 group-hover:bg-emerald-600 group-hover:text-white">
                  {index + 1}
                </span>
                <h2 className="h4 mt-4">{step.title}</h2>
                <p className="body-sm mt-1.5">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="code" className="scroll-mt-[88px] border-b border-line bg-paper py-14 sm:py-16">
        <div className="shell grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="min-w-0 lg:col-span-5">
            <h2 className="h2">{selfCoder.title}</h2>
            <p className="body mt-3 max-w-[46ch]">{selfCoder.body}</p>
            <p className="body-sm mt-4">
              {toolUser.title}: {toolUser.body} {toolUser.note}
            </p>
          </div>
          <div className="min-w-0 lg:col-span-7">
            <CodeBlock
              code={howItWorks.developerTab.code}
              label="python"
              copyLabel={howItWorks.developerTab.copyLabel}
              copiedLabel={howItWorks.developerTab.copiedLabel}
            />
          </div>
        </div>
      </section>

      <section id="tools" className="scroll-mt-[88px] bg-white py-14 sm:py-16">
        <div className="shell">
          <h2 className="h2">{howItWorks.steps[3].title}</h2>
          <p className="body mt-3 max-w-2xl">{howItWorks.steps[3].body}</p>

          <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {brokers.map((item) => {
              const active = item.id === broker?.id;
              return (
                <li
                  key={item.id}
                  id={item.id}
                  className={
                    active
                      ? 'group scroll-mt-[88px] rounded-xl border border-emerald-500/60 bg-mint/60 p-5 shadow-sm transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-md'
                      : 'group scroll-mt-[88px] rounded-xl border border-line bg-paper/50 p-5 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:border-emerald-500/60 hover:bg-mint/30 hover:shadow-md'
                  }
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="h4">{item.name}</h3>
                    {item.protocols ? (
                      <Badge tone="mint">
                        {item.protocols.map((p) => (p === 'ipv4' ? 'IPv4' : 'IPv6')).join(' · ')}
                      </Badge>
                    ) : null}
                  </div>
                  <p className="body-sm mt-2">
                    Add the IP in your broker’s API settings, then add your login details to your code or
                    tool.
                  </p>
                  <SmartLink to={`${routes.setupGuides}/${item.id}`} className="link-underline mt-3 text-[15px]">
                    {`See how to register your IP with ${item.name} →`}
                  </SmartLink>
                </li>
              );
            })}
          </ul>

          <p className="small mt-6">{withPlaceholder.supportHours()}</p>
        </div>
      </section>
    </>
  );
}
