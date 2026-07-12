import Link from 'next/link';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { auth } from '@/lib/auth';

export default async function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth.api.getSession({ headers: await headers() });
  if (session?.user) redirect('/blog');

  return (
    <div className="flex min-h-screen flex-col bg-[#efeee7]">
      <header className="px-5 py-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-lg font-black tracking-tight text-[#0f0f0f]"
        >
          <span className="grid h-7 w-7 place-items-center rounded-md bg-[#0f0f0f] text-[#c5f82a]">
            ◆
          </span>
          Devlog
        </Link>
      </header>
      <main className="flex flex-1 items-center justify-center px-5 pb-16">
        {children}
      </main>
    </div>
  );
}
