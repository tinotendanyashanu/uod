import { redirect } from 'next/navigation';

import { ProjectsOverview } from '@/components/client-portal/projects-overview';
import { getSession } from '@/lib/auth';
import { getClientDashboardData } from '@/lib/dashboard';

export const dynamic = 'force-dynamic';

export default async function DashboardPage() {
  const session = await getSession();

  if (!session?.user?.email) {
    redirect('/api/auth/signin?callbackUrl=/client-portal/dashboard');
  }

  const dashboard = await getClientDashboardData(session.user.email);

  if (!dashboard) {
    return (
      <section className="space-y-4">
        <h2 className="font-display text-2xl text-ink-50">Project overview</h2>
        <p className="text-ink-300">
          We could not find any active projects tied to {session.user.email}. Once your onboarding is complete, your
          live project tracker will appear here.
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-8">
      <div className="space-y-2">
        <h2 className="font-display text-2xl text-ink-50">Project overview</h2>
        <p className="text-ink-300">Latest milestones, budgets, and weekly updates pulled directly from Prisma.</p>
      </div>

      <ProjectsOverview projects={dashboard.projects} />
    </section>
  );
}
