'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signOut } from '@/lib/auth-client';

function initials(name: string) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('');
}

export function UserMenu({ name, email }: { name: string; email: string }) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleSignOut() {
    setLoading(true);
    await signOut();
    router.push('/');
    router.refresh();
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full border border-black/10 bg-white py-1 pl-1 pr-3 text-sm font-bold text-[#0f0f0f] shadow-sm transition hover:shadow"
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-[#0f0f0f] text-xs text-[#c5f82a]">
          {initials(name || email) || '?'}
        </span>
        <span className="hidden max-w-[120px] truncate sm:block">{name}</span>
        <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute right-0 z-20 mt-2 w-56 overflow-hidden rounded-2xl border border-black/10 bg-white shadow-lg">
            <div className="border-b border-black/5 px-4 py-3">
              <p className="truncate text-sm font-bold text-[#0f0f0f]">{name}</p>
              <p className="truncate text-xs text-neutral-500">{email}</p>
            </div>
            <button
              onClick={handleSignOut}
              disabled={loading}
              className="w-full px-4 py-3 text-left text-sm font-semibold text-red-500 transition hover:bg-red-50 disabled:opacity-50"
            >
              {loading ? 'Signing out…' : 'Sign out'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
