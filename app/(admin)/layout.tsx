import { ReactNode } from 'react';
import { redirect } from 'next/navigation';

import { getSession, isAdminEmail } from '@/lib/auth';

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await getSession();

  if (!session?.user?.email) {
    redirect('/api/auth/signin?callbackUrl=/admin');
  }

  if (!isAdminEmail(session.user.email)) {
    redirect('/client-portal');
  }

  const userLabel = session.user.name ?? session.user.email;

  return (
    <div className="min-h-screen bg-ink-950 text-ink-50">
      <div className="mx-auto max-w-6xl space-y-6 px-6 py-12">
        <header className="space-y-2">
          <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Admin</p>
          <h1 className="font-display text-3xl">Studio ops dashboard</h1>
          <p className="text-sm text-ink-400">Signed in as {userLabel}</p>
        </header>
        <div>{children}</div>
      </div>
    </div>
  );
}
