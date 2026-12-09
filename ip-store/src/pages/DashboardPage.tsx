import { useCallback, useEffect, useMemo, useState } from 'react';
import { checkoutCopy, dashboardCopy, routes, seo } from '@/config/siteConfig';
import { SmartLink } from '@/components/ui/SmartLink';
import { brokerName, brokers } from '@/config/brokers';
import { terms } from '@/config/pricing';
import { useAuth } from '@/context/AuthContext';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { ipService } from '@/services/api/ipService';
import { auditService } from '@/services/api/auditService';
import { invoiceService } from '@/services/api/invoiceService';
import { copyText } from '@/components/ui/CopyButton';
import { Button, ButtonLink } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { BrokerIcon, CheckIcon, CopyIcon, DownloadIcon, EyeIcon, EyeOffIcon, RenewIcon } from '@/components/ui/icons';
import { Badge, Dot } from '@/components/ui/Badge';
import { Modal } from '@/components/ui/Modal';
import { Reveal } from '@/components/ui/Reveal';
import { SelectField } from '@/components/ui/Field';
import { useToast } from '@/components/ui/Toast';
import { cn } from '@/lib/cn';
import { ApiError, type Subscription, type TermMonths } from '@/types';

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

function daysLeft(iso: string): number {
  return Math.ceil((new Date(iso).getTime() - Date.now()) / 86_400_000);
}

const badgeTone = {
  active: 'mint',
  expiring: 'amber',
  grace: 'red',
  expired: 'neutral',
} as const;

const dotTone = {
  active: 'green',
  expiring: 'amber',
  grace: 'red',
  expired: 'neutral',
} as const;

type CopiedKind = 'password' | 'ip';

interface RowHandlers {
  onReveal: (subscription: Subscription) => void;
  onCopyPassword: (subscription: Subscription) => void;
  onCopyIp: (subscription: Subscription) => void;
  onRenew: (subscription: Subscription) => void;
  onBroker: (subscription: Subscription) => void;
  onInvoice: (subscription: Subscription) => void;
}

function StatusBadge({ status }: { status: Subscription['status'] }) {
  return (
    <Badge tone={badgeTone[status]}>
      <Dot tone={dotTone[status]} />
      {dashboardCopy.badges[status]}
    </Badge>
  );
}

function Expiry({ subscription }: { subscription: Subscription }) {
  const days = daysLeft(subscription.expiresAt);
  return (
    <div>
      <p className="text-sm text-slate-700 num">{formatDate(subscription.expiresAt)}</p>
      <p
        className={cn(
          'mt-0.5 text-sm num',
          days < 0 ? 'text-red-700' : days <= 7 ? 'text-amber-700' : 'text-slate-600',
        )}
      >
        {days < 0 ? `${Math.abs(days)} days ago` : `${days} days left`}
      </p>
    </div>
  );
}

function RowActions({
  subscription,
  revealed,
  copied,
  handlers,
  size = 'sm',
  align = 'end',
}: {
  subscription: Subscription;
  revealed: boolean;
  copied: CopiedKind | null;
  handlers: RowHandlers;
  size?: 'sm' | 'md';
  align?: 'end' | 'start';
}) {
  return (
    <div className={cn('flex flex-wrap items-center gap-1', align === 'end' ? 'justify-end' : 'justify-start')}>
      <IconButton
        label={revealed ? dashboardCopy.actions.hide : dashboardCopy.actions.reveal}
        active={revealed}
        size={size}
        onClick={() => handlers.onReveal(subscription)}
      >
        {revealed ? <EyeOffIcon /> : <EyeIcon />}
      </IconButton>
      <IconButton
        label={copied === 'password' ? dashboardCopy.actions.copied : dashboardCopy.actions.copyPassword}
        size={size}
        onClick={() => handlers.onCopyPassword(subscription)}
      >
        {copied === 'password' ? <CheckIcon /> : <CopyIcon />}
      </IconButton>
      <IconButton
        label={dashboardCopy.actions.renew}
        size={size}
        onClick={() => handlers.onRenew(subscription)}
      >
        <RenewIcon />
      </IconButton>
      <IconButton
        label={dashboardCopy.actions.addBroker}
        size={size}
        onClick={() => handlers.onBroker(subscription)}
      >
        <BrokerIcon />
      </IconButton>
      <IconButton
        label={dashboardCopy.actions.invoice}
        size={size}
        onClick={() => handlers.onInvoice(subscription)}
      >
        <DownloadIcon />
      </IconButton>
    </div>
  );
}

/** /dashboard — active IPs, renewals, broker changes, reveals and invoices. */
export function DashboardPage() {
  useDocumentMeta({ title: seo.dashboard.title, description: seo.home.description });

  const { status, user, signOut } = useAuth();
  const { notify } = useToast();

  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<string[]>([]);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState<Record<string, CopiedKind | undefined>>({});
  const [renewOpen, setRenewOpen] = useState(false);
  const [renewMonths, setRenewMonths] = useState<TermMonths>(1);
  const [brokerTarget, setBrokerTarget] = useState<{ id: string; mode: 'add' | 'switch' } | null>(null);
  const [brokerChoice, setBrokerChoice] = useState(brokers[0].id);
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const list = await ipService.listSubscriptions();
      setSubscriptions(list);
      setSelected([]);
    } catch {
      setSubscriptions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (status === 'authenticated') void load();
    if (status === 'anonymous') setLoading(false);
  }, [status, load]);

  const needsAttention = useMemo(
    () => subscriptions.filter((s) => s.status === 'expiring' || s.status === 'grace').length,
    [subscriptions],
  );

  const handleReveal = async (subscription: Subscription) => {
    if (revealed[subscription.id]) {
      setRevealed((current) => ({ ...current, [subscription.id]: false }));
      return;
    }
    try {
      await auditService.logCredentialReveal(subscription.id);
      setRevealed((current) => ({ ...current, [subscription.id]: true }));
      notify(dashboardCopy.revealToast);
    } catch {
      notify('Could not reveal the password. Try again.');
    }
  };

  /** Shows the tick for 1.6s, then returns the button to its copy icon. */
  const flashCopied = (id: string, kind: CopiedKind) => {
    setCopied((current) => ({ ...current, [id]: kind }));
    window.setTimeout(() => {
      setCopied((current) => (current[id] === kind ? { ...current, [id]: undefined } : current));
    }, 1600);
  };

  const handleCopyPassword = async (subscription: Subscription) => {
    const ok = await copyText(subscription.credential.password);
    if (!ok) return;
    flashCopied(subscription.id, 'password');
    try {
      await auditService.logCredentialCopy(subscription.id);
    } finally {
      notify(dashboardCopy.copyToast, 'success');
    }
  };

  const handleCopyIp = async (subscription: Subscription) => {
    const ok = await copyText(subscription.ip);
    if (!ok) return;
    flashCopied(subscription.id, 'ip');
    notify(dashboardCopy.ipCopyToast, 'success');
  };

  const handleRenew = async () => {
    if (selected.length === 0) return;
    setBusy(true);
    try {
      await ipService.renewMany(selected, renewMonths);
      await load();
      setRenewOpen(false);
      notify(dashboardCopy.renew.success, 'success');
    } catch (error) {
      notify(error instanceof ApiError ? error.message : 'Renewal failed. Try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleBrokerChange = async () => {
    if (!brokerTarget) return;
    setBusy(true);
    try {
      await ipService.changeBroker({
        subscriptionId: brokerTarget.id,
        brokerId: brokerChoice,
        mode: brokerTarget.mode,
      });
      await load();
      setBrokerTarget(null);
      notify(dashboardCopy.broker.success, 'success');
    } catch (error) {
      notify(error instanceof ApiError ? error.message : 'Broker change failed. Try again.');
    } finally {
      setBusy(false);
    }
  };

  const handleInvoice = async (subscription: Subscription) => {
    try {
      await invoiceService.download(subscription.id);
      notify(dashboardCopy.invoice.success, 'success');
    } catch {
      notify(dashboardCopy.invoice.error);
    }
  };

  const handlers: RowHandlers = {
    onReveal: (subscription) => void handleReveal(subscription),
    onCopyPassword: (subscription) => void handleCopyPassword(subscription),
    onCopyIp: (subscription) => void handleCopyIp(subscription),
    onRenew: (subscription) => {
      setSelected([subscription.id]);
      setRenewOpen(true);
    },
    onBroker: (subscription) => {
      setBrokerTarget({ id: subscription.id, mode: 'add' });
      setBrokerChoice(brokers[0].id);
    },
    onInvoice: (subscription) => void handleInvoice(subscription),
  };

  if (status === 'loading') {
    return (
      <section className="bg-fintech-indigo bg-fintech-grid-light relative overflow-hidden py-16">
        <div className="shell relative">
          <div className="h-8 w-56 animate-pulse rounded bg-ink/10" />
          <div className="mt-6 h-40 animate-pulse rounded-xl bg-ink/5" />
        </div>
      </section>
    );
  }

  if (status === 'anonymous') {
    return (
      <section className="bg-fintech-indigo bg-fintech-grid-light relative overflow-hidden py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="ambient-glow drift-aura -left-20 -top-20 h-72 w-72 bg-emerald-400/20"
        />
        <Reveal className="shell relative">
          <div className="fx-card max-w-2xl p-7 sm:p-9">
            <h1 className="h1">{dashboardCopy.h1}</h1>
            <p className="body mt-3">{dashboardCopy.intro}</p>
            <ButtonLink to={`${routes.login}?redirect=${routes.dashboard}`} size="lg" className="mt-6">
              Log in
            </ButtonLink>
          </div>
        </Reveal>
      </section>
    );
  }

  return (
    <section className="bg-fintech-indigo bg-fintech-grid-light relative overflow-hidden py-12 sm:py-16">
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura -right-24 -top-20 h-80 w-80 bg-emerald-400/20"
      />
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura bottom-0 left-10 h-72 w-72 bg-sky-400/15"
        style={{ animationDelay: '-10s' }}
      />
      <div className="shell relative">
        <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="h1">{dashboardCopy.h1}</h1>
            <p className="body mt-2">{dashboardCopy.intro}</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="small break-anywhere">{user?.email}</span>
            <Button variant="ghost" size="sm" onClick={() => void signOut()}>
              Log out
            </Button>
          </div>
        </Reveal>

        {needsAttention > 0 ? (
          <div className="mt-6 flex flex-col gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[14.5px] text-amber-900">
              {needsAttention} IP{needsAttention > 1 ? 's need' : ' needs'} attention. Renewing early
              never costs you days.
            </p>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setSelected(
                  subscriptions
                    .filter((s) => s.status === 'expiring' || s.status === 'grace')
                    .map((s) => s.id),
                );
                setRenewOpen(true);
              }}
            >
              {dashboardCopy.actions.renewSelected}
            </Button>
          </div>
        ) : null}

        <Reveal delay={70} className="fx-card mt-6 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3">
            <label className="flex items-center gap-2 text-[14px] text-ink-700">
              <input
                type="checkbox"
                checked={selected.length === subscriptions.length && subscriptions.length > 0}
                onChange={(event) =>
                  setSelected(event.target.checked ? subscriptions.map((s) => s.id) : [])
                }
                className="h-4 w-4 rounded border-line text-green-700 focus:ring-green/20"
              />
              {selected.length > 0 ? `${selected.length} selected` : 'Select all'}
            </label>
            <Button size="sm" disabled={selected.length === 0} onClick={() => setRenewOpen(true)}>
              {dashboardCopy.actions.renewSelected}
            </Button>
          </div>

          {loading ? (
            <div className="space-y-2 p-4">
              {[0, 1, 2].map((key) => (
                <div key={key} className="h-14 animate-pulse rounded-lg bg-ink/5" />
              ))}
            </div>
          ) : subscriptions.length === 0 ? (
            <div className="p-8 sm:p-10">
              <p className="h3">{dashboardCopy.emptyTitle}</p>
              <p className="body-sm mt-1.5">{dashboardCopy.emptyBody}</p>
              <ButtonLink to={routes.getIp} className="mt-5">
                {dashboardCopy.emptyCta}
              </ButtonLink>
            </div>
          ) : (
            <>
              {/* Desktop table */}
              <div className="hidden lg:block">
                <table className="w-full text-left text-[14.5px]">
                  <thead>
                    <tr className="border-b border-line bg-paper/70">
                      <th className="w-10 px-4 py-2.5" />
                      {[
                        dashboardCopy.columns.ip,
                        dashboardCopy.columns.plan,
                        dashboardCopy.columns.brokers,
                        dashboardCopy.columns.expires,
                        dashboardCopy.columns.status,
                      ].map((column) => (
                        <th
                          key={column}
                          className="px-3 py-3 text-[12px] font-semibold uppercase tracking-[0.08em] text-muted"
                        >
                          {column}
                        </th>
                      ))}
                      <th className="px-3 py-3 text-right text-[12px] font-semibold uppercase tracking-[0.08em] text-muted">
                        {dashboardCopy.columns.actions}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {subscriptions.map((subscription) => (
                      <tr
                        key={subscription.id}
                        className="border-b border-line transition-colors duration-200 ease-smooth last:border-b-0 hover:bg-mint/30"
                      >
                        <td className="px-4 py-3 align-top">
                          <input
                            type="checkbox"
                            checked={selected.includes(subscription.id)}
                            onChange={(event) =>
                              setSelected((current) =>
                                event.target.checked
                                  ? [...current, subscription.id]
                                  : current.filter((id) => id !== subscription.id),
                              )
                            }
                            aria-label={`Select ${subscription.ip}`}
                            className="h-4 w-4 rounded border-line text-green-700 focus:ring-green/20"
                          />
                        </td>
                        <td className="px-3 py-3 align-top">
                          <div className="flex items-start gap-1">
                            <p className="break-anywhere font-mono text-[14px] text-ink num">{subscription.ip}</p>
                            <IconButton
                              label={copied[subscription.id] === 'ip' ? dashboardCopy.actions.copied : dashboardCopy.actions.copyIp}
                              className="h-6 w-6 shrink-0"
                              onClick={() => handlers.onCopyIp(subscription)}
                            >
                              {copied[subscription.id] === 'ip' ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                            </IconButton>
                          </div>
                          <p className="mt-1 flex flex-wrap items-center gap-1.5 text-sm text-slate-600">
                            <span className="font-mono">{subscription.credential.username}</span>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono">
                              {revealed[subscription.id] ? subscription.credential.password : '••••••••••••'}
                            </span>
                          </p>
                        </td>
                        <td className="px-3 py-3 align-top text-sm text-slate-700">{subscription.planName}</td>
                        <td className="px-3 py-3 align-top text-sm text-slate-700">
                          {subscription.brokerIds.map((id) => brokerName(id)).join(', ')}
                        </td>
                        <td className="px-3 py-3 align-top">
                          <Expiry subscription={subscription} />
                        </td>
                        <td className="px-3 py-3 align-top">
                          <StatusBadge status={subscription.status} />
                        </td>
                        <td className="px-3 py-3 align-top">
                          <RowActions
                            subscription={subscription}
                            revealed={Boolean(revealed[subscription.id])}
                            copied={copied[subscription.id] ?? null}
                            handlers={handlers}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile / tablet cards */}
              <ul className="divide-y divide-line lg:hidden">
                {subscriptions.map((subscription) => (
                  <li key={subscription.id} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-start gap-2.5">
                        <input
                          type="checkbox"
                          checked={selected.includes(subscription.id)}
                          onChange={(event) =>
                            setSelected((current) =>
                              event.target.checked
                                ? [...current, subscription.id]
                                : current.filter((id) => id !== subscription.id),
                            )
                          }
                          aria-label={`Select ${subscription.ip}`}
                          className="mt-1 h-4 w-4 rounded border-line text-green-700 focus:ring-green/20"
                        />
                        <div>
                          <div className="flex items-center gap-1">
                            <p className="break-anywhere font-mono text-[14.5px] text-ink num">{subscription.ip}</p>
                            <IconButton
                              label={copied[subscription.id] === 'ip' ? dashboardCopy.actions.copied : dashboardCopy.actions.copyIp}
                              className="h-6 w-6 shrink-0"
                              onClick={() => handlers.onCopyIp(subscription)}
                            >
                              {copied[subscription.id] === 'ip' ? <CheckIcon size={12} /> : <CopyIcon size={12} />}
                            </IconButton>
                          </div>
                          <p className="mt-1 text-[13px] text-subtle">
                            {subscription.planName} · {subscription.brokerIds.map((id) => brokerName(id)).join(', ')}
                          </p>
                        </div>
                      </div>
                      <StatusBadge status={subscription.status} />
                    </div>

                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-3">
                      <div>
                        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-subtle">
                          {dashboardCopy.columns.expires}
                        </p>
                        <Expiry subscription={subscription} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[12px] font-semibold uppercase tracking-[0.08em] text-subtle">
                          {checkoutCopy.reveal.labels.password}
                        </p>
                        <p className="break-anywhere font-mono text-[13.5px] text-body">
                          {revealed[subscription.id] ? subscription.credential.password : '••••••••••••'}
                        </p>
                      </div>
                    </div>

                    <div className="mt-3">
                      <RowActions
                        subscription={subscription}
                        revealed={Boolean(revealed[subscription.id])}
                        copied={copied[subscription.id] ?? null}
                        handlers={handlers}
                        size="md"
                        align="start"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </>
          )}
        </Reveal>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="small">{dashboardCopy.broker.feeNote}</p>
          <SmartLink to={routes.setupGuides} className="link-underline text-sm">
            {`${dashboardCopy.actions.guide} →`}
          </SmartLink>
        </div>
      </div>

      <Modal
        open={renewOpen}
        title={dashboardCopy.renew.title}
        description={dashboardCopy.renew.body}
        onClose={() => setRenewOpen(false)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setRenewOpen(false)}>
              {dashboardCopy.renew.cancel}
            </Button>
            <Button onClick={() => void handleRenew()} disabled={busy || selected.length === 0}>
              {dashboardCopy.renew.confirm}
            </Button>
          </>
        }
      >
        <SelectField
          label={dashboardCopy.renew.monthsLabel}
          value={renewMonths}
          onChange={(event) => setRenewMonths(Number(event.target.value) as TermMonths)}
        >
          {terms.map((term) => (
            <option key={term.months} value={term.months}>
              {term.label}
            </option>
          ))}
        </SelectField>
        <p className="small mt-3">
          {selected.length} IP{selected.length === 1 ? '' : 's'} selected
        </p>
      </Modal>

      <Modal
        open={brokerTarget !== null}
        title={dashboardCopy.broker.title}
        description={dashboardCopy.broker.addNote}
        onClose={() => setBrokerTarget(null)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setBrokerTarget(null)}>
              {dashboardCopy.broker.cancel}
            </Button>
            <Button onClick={() => void handleBrokerChange()} disabled={busy}>
              {dashboardCopy.broker.confirm}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="inline-flex rounded-lg border border-line bg-paper p-1">
            {(['add', 'switch'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setBrokerTarget((current) => (current ? { ...current, mode } : current))}
                aria-pressed={brokerTarget?.mode === mode}
                className={cn(
                  'rounded-md px-3 py-1.5 text-[14px] font-medium transition-colors duration-200 ease-smooth',
                  brokerTarget?.mode === mode ? 'bg-white text-ink shadow-sm' : 'text-muted',
                )}
              >
                {mode === 'add' ? dashboardCopy.broker.addLabel : dashboardCopy.broker.switchLabel}
              </button>
            ))}
          </div>

          <SelectField
            label={dashboardCopy.broker.addLabel}
            value={brokerChoice}
            onChange={(event) => setBrokerChoice(event.target.value)}
          >
            {brokers.map((broker) => (
              <option key={broker.id} value={broker.id}>
                {broker.name}
              </option>
            ))}
          </SelectField>

          <p className="small">{dashboardCopy.broker.feeNote}</p>
        </div>
      </Modal>
    </section>
  );
}
