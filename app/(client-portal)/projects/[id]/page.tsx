import { notFound, redirect } from 'next/navigation';

import { getSession } from '@/lib/auth';
import { getClientProjectDetail } from '@/lib/dashboard';

const dateFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

function formatBytes(size?: number | null) {
  if (!size) return '—';
  if (size < 1024) return `${size} B`;
  const kb = size / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}

type ProjectDetailPageProps = {
  params: Promise<{ id: string }>;
};

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { id } = await params;
  const session = await getSession();

  if (!session?.user?.email) {
    redirect(`/api/auth/signin?callbackUrl=/client-portal/projects/${id}`);
  }

  const project = await getClientProjectDetail(session.user.email, id);

  if (!project) {
    notFound();
  }

  const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

  return (
    <section className="space-y-8">
      <div className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-ink-500">Project</p>
            <h2 className="font-display text-3xl text-ink-50">{project.title}</h2>
            <p className="text-sm text-ink-400">{project.client?.name ?? 'Your studio team'}</p>
          </div>
          <div className="text-right text-sm text-ink-300">
            <p>Status: <span className="font-semibold text-ink-50">{project.status}</span></p>
            <p>Budget: {project.budget ? currency.format(project.budget) : 'TBD'}</p>
            <p>
              Timeline: {project.startDate ? dateFormatter.format(project.startDate) : '—'} →{' '}
              {project.endDate ? dateFormatter.format(project.endDate) : '—'}
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-ink-500">Updates</p>
              <p className="text-ink-200">Weekly progress notes from your team.</p>
            </div>
            <span className="text-sm text-ink-500">{project.updates.length} posts</span>
          </div>
          <div className="mt-4 space-y-3">
            {project.updates.length === 0 && (
              <p className="rounded-2xl border border-dashed border-ink-800/60 p-4 text-sm text-ink-500">No updates yet.</p>
            )}
            {project.updates.map((update) => (
              <div key={update.id} className="rounded-2xl border border-ink-800 bg-ink-950/50 p-4">
                <p className="text-xs uppercase tracking-[0.3em] text-ink-500">{dateFormatter.format(update.createdAt)}</p>
                <p className="mt-1 text-lg text-ink-50">{update.title}</p>
                {update.body && <p className="text-sm text-ink-300">{update.body}</p>}
                <p className="mt-2 text-xs text-ink-500">
                  {update.acknowledgedAt ? `Acknowledged ${dateFormatter.format(update.acknowledgedAt)}` : 'Awaiting acknowledgement'}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-ink-500">Documents</p>
              <p className="text-ink-200">Drawings, schedules, and approvals.</p>
            </div>
            <span className="text-sm text-ink-500">{project.documents.length} files</span>
          </div>
          <div className="mt-4 space-y-3">
            {project.documents.length === 0 && (
              <p className="rounded-2xl border border-dashed border-ink-800/60 p-4 text-sm text-ink-500">No files yet.</p>
            )}
            {project.documents.map((doc) => (
              <a
                key={doc.id}
                href={doc.url}
                target="_blank"
                rel="noreferrer"
                className="block rounded-2xl border border-ink-800 bg-ink-950/50 p-4 hover:border-brand-500"
              >
                <p className="text-xs uppercase tracking-[0.3em] text-ink-500">{dateFormatter.format(doc.createdAt)}</p>
                <p className="mt-1 text-lg text-ink-50">{doc.title}</p>
                {doc.description && <p className="text-sm text-ink-300">{doc.description}</p>}
                <p className="mt-2 text-xs text-ink-500">{doc.type ?? 'asset'} · {formatBytes(doc.size)}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
