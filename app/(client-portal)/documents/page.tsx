import { redirect } from 'next/navigation';

import { getSession } from '@/lib/auth';
import { getClientDocuments } from '@/lib/dashboard';

function formatBytes(size?: number | null) {
  if (!size) return '—';
  if (size < 1024) return `${size} B`;
  const kb = size / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}

export const dynamic = 'force-dynamic';

export default async function DocumentsPage() {
  const session = await getSession();

  if (!session?.user?.email) {
    redirect('/api/auth/signin?callbackUrl=/client-portal/documents');
  }

  const projects = await getClientDocuments(session.user.email);

  return (
    <section className="space-y-6">
      <div className="space-y-2">
        <h2 className="font-display text-2xl text-ink-50">Shared documents</h2>
        <p className="text-ink-300">Secure links provided by your project coordinator.</p>
      </div>

      {projects.length === 0 && (
        <p className="rounded-3xl border border-dashed border-ink-800/70 bg-ink-900/40 p-6 text-ink-400">
          No documents have been shared with your account yet. As soon as your first project kicks off, drawings and
          approvals will appear here automatically.
        </p>
      )}

      <div className="space-y-4">
        {projects.map((project) => (
          <div key={project.id} className="rounded-3xl border border-ink-800 bg-ink-900/40 p-5">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-lg text-ink-50">{project.title}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-ink-500">{project.status}</p>
              </div>
              <p className="text-sm text-ink-400">{project.documents.length} shared files</p>
            </div>

            <div className="mt-4 space-y-3">
              {project.documents.length === 0 && (
                <p className="rounded-2xl border border-dashed border-ink-800/60 p-4 text-sm text-ink-500">
                  No files uploaded yet.
                </p>
              )}
              {project.documents.map((doc) => (
                <a
                  key={doc.id}
                  href={doc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="block rounded-2xl border border-ink-800 bg-ink-950/60 p-4 transition hover:border-brand-500"
                >
                  <div className="flex items-center justify-between text-sm text-ink-400">
                    <span>{new Date(doc.createdAt).toLocaleDateString()}</span>
                    <span className="rounded-full border border-ink-800 px-2 py-0.5 text-xs uppercase tracking-[0.3em]">
                      {doc.type ?? 'asset'} · {formatBytes(doc.size)}
                    </span>
                  </div>
                  <p className="mt-1 text-lg text-ink-50">{doc.title}</p>
                  {doc.description && <p className="text-sm text-ink-400">{doc.description}</p>}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
