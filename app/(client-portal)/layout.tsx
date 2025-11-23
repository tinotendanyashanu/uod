import { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth';

export default async function ClientPortalLayout({ children }: { children: ReactNode }) {
  const session = await getSession();

  if (!session) {
    redirect('/api/auth/signin?callbackUrl=/client-portal');
  }

  const userLabel = session.user?.name ?? session.user?.email ?? 'Client';

  return (
    <div className="min-h-screen bg-ink-950 text-ink-100">
      <div className="mx-auto w-full max-w-6xl space-y-8 px-6 py-12">
        <header className="space-y-2">
          <p className="text-sm uppercase tracking-[0.4em] text-brand-300">Client portal</p>
          <h1 className="font-display text-3xl text-ink-50">Welcome back, {userLabel}.</h1>
          <p className="text-sm text-ink-400">
            Secure space for live project tracking, documents, and approvals. Access is enforced via NextAuth middleware.
          </p>
        </header>
        <div>{children}</div>
      </div>
    </div>
  );
}
