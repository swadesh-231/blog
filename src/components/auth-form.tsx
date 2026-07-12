'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { signIn, signUp } from '@/lib/auth-client';

type Mode = 'signin' | 'signup';

const copy = {
  signin: {
    badge: 'Welcome back',
    title: 'Sign in',
    highlight: 'to Devlog.',
    cta: 'Sign in',
    alt: "Don't have an account?",
    altLink: '/signup',
    altLabel: 'Sign up',
  },
  signup: {
    badge: 'Get started',
    title: 'Create your',
    highlight: 'account.',
    cta: 'Sign up',
    alt: 'Already have an account?',
    altLink: '/login',
    altLabel: 'Sign in',
  },
} as const;

export function AuthForm({ mode }: { mode: Mode }) {
  const t = copy[mode];
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [social, setSocial] = useState<'github' | 'google' | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const form = new FormData(e.currentTarget);
    const email = String(form.get('email') ?? '');
    const password = String(form.get('password') ?? '');
    const name = String(form.get('name') ?? '');

    const res =
      mode === 'signup'
        ? await signUp.email({ email, password, name })
        : await signIn.email({ email, password });

    setLoading(false);

    if (res.error) {
      setError(res.error.message ?? 'Something went wrong');
      return;
    }
    router.push('/blog');
    router.refresh();
  }

  async function onSocial(provider: 'github' | 'google') {
    setError(null);
    setSocial(provider);
    const res = await signIn.social({ provider, callbackURL: '/blog' });
    if (res?.error) {
      setError(res.error.message ?? 'Something went wrong');
      setSocial(null);
    }
    // On success the browser is redirected to the provider, so no cleanup needed.
  }

  return (
    <div className="w-full max-w-md">
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#c5f82a] px-3 py-1 text-xs font-bold text-[#0f0f0f]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#0f0f0f]" />
        {t.badge}
      </span>

      <h1 className="mt-5 text-4xl font-black leading-[0.95] tracking-tight text-[#0f0f0f] sm:text-5xl">
        {t.title}{' '}
        <span className="inline-block -rotate-1 bg-[#c5f82a] px-2 leading-tight">
          {t.highlight}
        </span>
      </h1>

      <div className="mt-8 grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => onSocial('github')}
          disabled={social !== null || loading}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2.5 text-sm font-bold text-[#0f0f0f] transition hover:bg-[#f6f5ef] disabled:opacity-50"
        >
          <GitHubIcon />
          {social === 'github' ? '…' : 'GitHub'}
        </button>
        <button
          type="button"
          onClick={() => onSocial('google')}
          disabled={social !== null || loading}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-black/15 bg-white px-4 py-2.5 text-sm font-bold text-[#0f0f0f] transition hover:bg-[#f6f5ef] disabled:opacity-50"
        >
          <GoogleIcon />
          {social === 'google' ? '…' : 'Google'}
        </button>
      </div>

      <div className="my-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-neutral-400">
        <span className="h-px flex-1 bg-black/10" />
        or
        <span className="h-px flex-1 bg-black/10" />
      </div>

      <form
        onSubmit={onSubmit}
        className="space-y-4 rounded-3xl border border-black/10 bg-white p-6 shadow-sm"
      >
        {mode === 'signup' && (
          <Field
            label="Name"
            name="name"
            type="text"
            placeholder="Ada Lovelace"
            required
          />
        )}
        <Field
          label="Email"
          name="email"
          type="email"
          placeholder="you@example.com"
          required
        />
        <Field
          label="Password"
          name="password"
          type="password"
          placeholder="••••••••"
          minLength={8}
          required
        />

        {error && (
          <p className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-full bg-[#0f0f0f] px-6 py-3 text-sm font-bold text-[#c5f82a] transition hover:opacity-90 disabled:opacity-50"
        >
          {loading ? 'Please wait…' : t.cta + ' →'}
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-neutral-600">
        {t.alt}{' '}
        <Link href={t.altLink} className="font-bold text-[#0f0f0f] underline underline-offset-4">
          {t.altLabel}
        </Link>
      </p>
    </div>
  );
}

function Field({
  label,
  ...props
}: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-bold uppercase tracking-[0.15em] text-neutral-500">
        {label}
      </span>
      <input
        {...props}
        className="w-full rounded-xl border border-black/10 bg-[#f6f5ef] px-4 py-2.5 text-sm text-[#0f0f0f] placeholder:text-neutral-400 focus:border-black/40 focus:outline-none"
      />
    </label>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden>
      <path d="M12 .5C5.37.5 0 5.87 0 12.5c0 5.3 3.44 9.8 8.21 11.39.6.11.82-.26.82-.58 0-.29-.01-1.04-.02-2.05-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.73.08-.73 1.2.09 1.84 1.24 1.84 1.24 1.07 1.83 2.81 1.3 3.5.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.32.47-2.39 1.24-3.23-.12-.31-.54-1.53.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 016 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.65.24 2.87.12 3.18.77.84 1.23 1.91 1.23 3.23 0 4.62-2.81 5.64-5.49 5.94.43.37.81 1.1.81 2.22 0 1.6-.01 2.89-.01 3.28 0 .32.21.7.82.58C20.57 22.29 24 17.79 24 12.5 24 5.87 18.63.5 12 .5z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden>
      <path fill="#4285F4" d="M23.52 12.27c0-.82-.07-1.6-.2-2.36H12v4.46h6.47a5.53 5.53 0 01-2.4 3.63v3h3.88c2.27-2.09 3.57-5.17 3.57-8.73z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.96-1.07 7.95-2.9l-3.88-3c-1.08.72-2.45 1.15-4.07 1.15-3.13 0-5.78-2.11-6.73-4.96H1.28v3.09A12 12 0 0012 24z" />
      <path fill="#FBBC05" d="M5.27 14.29a7.2 7.2 0 010-4.58V6.62H1.28a12 12 0 000 10.76l3.99-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.44-3.44A11.5 11.5 0 0012 0 12 12 0 001.28 6.62l3.99 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
    </svg>
  );
}
