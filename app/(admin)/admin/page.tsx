import { DocumentManager } from '@/components/admin/document-manager';
import { ProjectManager } from '@/components/admin/project-manager';
import { getAdminDashboardSummary } from '@/lib/dashboard';
import { prisma } from '@/lib/prisma';

export default async function AdminHomePage() {
  const [clients, projects, summary] = await Promise.all([
    prisma.client.findMany({
      orderBy: { createdAt: 'desc' },
      select: { id: true, name: true, email: true },
    }),
    prisma.project.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        client: { select: { name: true } },
        _count: { select: { documents: true, updates: true } },
      },
    }),
    getAdminDashboardSummary(),
  ]);

  const projectOptions = projects.map((project) => ({ id: project.id, title: project.title }));

  return (
    <section className="space-y-10">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-ink-500">Projects</p>
          <p className="text-3xl font-display text-ink-50">{summary.projectStats.total}</p>
          <p className="text-sm text-ink-400">
            {summary.projectStats.inProgress} in progress · {summary.projectStats.planning} planning · {summary.projectStats.completed} completed
          </p>
        </div>
        <div className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
          <p className="text-sm uppercase tracking-[0.3em] text-ink-500">Quotes</p>
          <p className="text-3xl font-display text-ink-50">{summary.quoteStats.total}</p>
          <p className="text-sm text-ink-400">
            {summary.quoteStats.contacted} contacted · {summary.quoteStats.won} won · {summary.quoteStats.lost} lost
          </p>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-4 rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
          <h2 className="text-lg font-semibold text-ink-50">Recent projects</h2>
          <ul className="space-y-3">
            {summary.recentProjects.length ? (
              summary.recentProjects.map((project) => (
                <li key={project.id} className="rounded-2xl border border-ink-800/60 bg-ink-900/60 p-4">
                  <p className="text-ink-50">{project.title}</p>
                  <p className="text-sm text-ink-400">
                    {project.client?.name ?? 'Client'} · {project.status}
                  </p>
                </li>
              ))
            ) : (
              <li className="text-sm text-ink-400">No projects yet.</li>
            )}
          </ul>
        </div>

        <div className="space-y-4 rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
          <h2 className="text-lg font-semibold text-ink-50">Recent quote requests</h2>
          <ul className="space-y-3">
            {summary.recentQuotes.length ? (
              summary.recentQuotes.map((quote) => (
                <li key={quote.id} className="rounded-2xl border border-ink-800/60 bg-ink-900/60 p-4">
                  <p className="text-ink-50">{quote.name}</p>
                  <p className="text-sm text-ink-400">{quote.email}</p>
                  <p className="text-xs text-ink-500">{quote.services}</p>
                </li>
              ))
            ) : (
              <li className="text-sm text-ink-400">No quote submissions yet.</li>
            )}
          </ul>
        </div>
      </div>

      <ProjectManager initialClients={clients} initialProjects={projects} />
      <DocumentManager initialProjects={projectOptions} />
    </section>
  );
}
