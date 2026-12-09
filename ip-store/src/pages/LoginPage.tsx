import { useEffect, useState } from 'react';
import { useDocumentMeta } from '@/hooks/useDocumentMeta';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { checkoutCopy, routes , seo} from '@/config/siteConfig';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { TiltCard } from '@/components/ui/Card3D';
import { Field } from '@/components/ui/Field';
import { Reveal } from '@/components/ui/Reveal';
import { ApiError } from '@/types';

/** /login — the same auth step as checkout, on its own page. */
export function LoginPage() {
  useDocumentMeta({ title: seo.login.title, description: seo.home.description });

  const { status, signInWithEmail, signInWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const redirect = params.get('redirect') ?? routes.dashboard;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (status === 'authenticated') navigate(redirect, { replace: true });
  }, [status, navigate, redirect]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const nextErrors: { name?: string; email?: string } = {};
    if (name.trim().length < 2) nextErrors.name = checkoutCopy.auth.errors.name;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = checkoutCopy.auth.errors.email;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setBusy(true);
    try {
      await signInWithEmail({ name: name.trim(), email: email.trim() });
    } catch (error) {
      setErrors({ email: error instanceof ApiError ? error.message : 'Could not sign in.' });
    } finally {
      setBusy(false);
    }
  };

  return (
    <section className="bg-fintech-hero bg-fintech-grid-light relative overflow-hidden pb-16 pt-8 sm:pb-20 sm:pt-12 lg:pt-14">
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura -left-24 -top-16 h-72 w-72 bg-emerald-400/20"
      />
      <div
        aria-hidden="true"
        className="ambient-glow drift-aura bottom-0 right-10 h-72 w-72 bg-sky-400/18"
        style={{ animationDelay: '-10s' }}
      />
      <div className="shell relative">
        <Reveal className="w-full max-w-[520px] text-left">
          <h1 className="h1">Log in</h1>
          <p className="mt-3 body-lg">{checkoutCopy.auth.body}</p>

          <TiltCard maxTilt={2.5} className="mt-7">
            <div className="fx-card p-6 sm:p-7">
            <Button
              variant="outline"
              full
              size="lg"
              disabled={busy}
              onClick={async () => {
                setBusy(true);
                try {
                  await signInWithGoogle();
                } finally {
                  setBusy(false);
                }
              }}
            >
              <GoogleMark />
              {checkoutCopy.auth.googleCta}
            </Button>

            <div className="my-5 flex items-center gap-3">
              <span className="h-px flex-1 bg-line" />
              <span className="text-sm font-medium uppercase tracking-[0.08em] text-slate-600">or</span>
              <span className="h-px flex-1 bg-line" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <Field
                label={checkoutCopy.auth.nameLabel}
                value={name}
                onChange={(event) => setName(event.target.value)}
                error={errors.name}
                autoComplete="name"
              />
              <Field
                label={checkoutCopy.auth.emailLabel}
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                error={errors.email}
                autoComplete="email"
              />
              <Button type="submit" full size="lg" disabled={busy}>
                {checkoutCopy.auth.submitEmail}
              </Button>
            </form>
            </div>
          </TiltCard>
        </Reveal>
      </div>
    </section>
  );
}

function GoogleMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 18 18" aria-hidden="true">
      <path fill="#4285F4" d="M17.6 9.2c0-.6-.1-1.2-.2-1.8H9v3.4h4.8a4.1 4.1 0 0 1-1.8 2.7v2.2h2.9c1.7-1.6 2.7-3.9 2.7-6.5Z" />
      <path fill="#34A853" d="M9 18c2.4 0 4.5-.8 6-2.2l-2.9-2.2c-.8.5-1.8.9-3.1.9-2.4 0-4.4-1.6-5.1-3.8H.9v2.3A9 9 0 0 0 9 18Z" />
      <path fill="#FBBC05" d="M3.9 10.7a5.4 5.4 0 0 1 0-3.4V5H.9a9 9 0 0 0 0 8l3-2.3Z" />
      <path fill="#EA4335" d="M9 3.6c1.3 0 2.5.5 3.4 1.3l2.6-2.6A9 9 0 0 0 .9 5l3 2.3C4.6 5.2 6.6 3.6 9 3.6Z" />
    </svg>
  );
}
