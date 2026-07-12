import Link from 'next/link';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';

export const dynamic = 'force-dynamic';

const Landing = async () => {
  const session = await auth.api.getSession({ headers: await headers() });
  const signedIn = !!session?.user;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#efeee7] text-[#0f0f0f]">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#c5f82a]/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#c5f82a]/20 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-5xl flex-col px-5">
        {/* Nav */}
        <nav className="flex items-center justify-between py-5">
          <span className="flex items-center gap-2 text-lg font-black tracking-tight">
            <span className="grid h-7 w-7 place-items-center rounded-md bg-[#0f0f0f] text-[#c5f82a]">
              ◆
            </span>
            Devlog
          </span>

          <div className="flex items-center gap-2">
            {signedIn ? (
              <Link
                href="/blog"
                className="rounded-full bg-[#0f0f0f] px-5 py-2 text-sm font-bold text-[#c5f82a] transition hover:opacity-90"
              >
                Open blog →
              </Link>
            ) : (
              <>
                <Link
                  href="/login"
                  className="rounded-full px-4 py-2 text-sm font-bold text-[#0f0f0f] transition hover:bg-black/5"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="rounded-full bg-[#0f0f0f] px-5 py-2 text-sm font-bold text-[#c5f82a] transition hover:opacity-90"
                >
                  Sign up
                </Link>
              </>
            )}
          </div>
        </nav>

        {/* Hero */}
        <main className="flex flex-1 flex-col justify-center py-16">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3 py-1 text-xs font-bold shadow-sm">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0f0f0f]" />
              Devlog — Now in Beta
            </span>

            <h1 className="mt-6 text-6xl font-black leading-[0.92] tracking-tight sm:text-7xl">
              Turn your
              <br />
              thoughts into{' '}
              <span className="inline-block -rotate-1 bg-[#c5f82a] px-3 leading-tight">
                posts.
              </span>
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-relaxed text-neutral-600">
              A dead-simple space to write and ship your ideas. Draft, publish,
              edit and delete — no clutter, no setup. Backed by Postgres, styled
              to feel effortless.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Link
                href={signedIn ? '/blog' : '/signup'}
                className="rounded-full bg-[#0f0f0f] px-7 py-3.5 text-sm font-bold text-[#c5f82a] transition hover:opacity-90"
              >
                {signedIn ? 'Go to your blog →' : 'Start writing →'}
              </Link>
              {!signedIn && (
                <Link
                  href="/login"
                  className="rounded-full border border-black/15 bg-white px-7 py-3.5 text-sm font-bold text-[#0f0f0f] transition hover:bg-[#f6f5ef]"
                >
                  I already have an account
                </Link>
              )}
            </div>

            {/* Social proof */}
            <div className="mt-10 flex items-center gap-3">
              <div className="flex -space-x-2">
                {['A', 'S', 'M', 'K'].map((c, i) => (
                  <span
                    key={c}
                    className="grid h-8 w-8 place-items-center rounded-full border-2 border-[#efeee7] text-xs font-black text-[#0f0f0f]"
                    style={{ background: i % 2 ? '#c5f82a' : '#e6e5dd' }}
                  >
                    {c}
                  </span>
                ))}
              </div>
              <p className="text-sm font-medium text-neutral-500">
                Join writers already publishing on Devlog.
              </p>
            </div>
          </div>

          {/* Feature row */}
          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            {[
              { t: 'Write instantly', d: 'A focused editor. Title, body, publish. That’s it.' },
              { t: 'Own your data', d: 'Every post lives in your Postgres database.' },
              { t: 'Edit anytime', d: 'Full CRUD — fix a typo or delete in one click.' },
            ].map((f) => (
              <div
                key={f.t}
                className="rounded-2xl border border-black/10 bg-white/70 p-5 backdrop-blur-sm"
              >
                <p className="text-base font-black tracking-tight">{f.t}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                  {f.d}
                </p>
              </div>
            ))}
          </div>
        </main>

        <footer className="py-8 text-sm text-neutral-400">
          Built with Next.js · Drizzle ORM · Neon · Better Auth
        </footer>
      </div>
    </div>
  );
};

export default Landing;
