'use client';

import { FormEvent, useCallback, useEffect, useState, useTransition } from 'react';
import useSWR, { useSWRConfig } from 'swr';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { jsonFetcher } from '@/lib/fetcher';
import { cn } from '@/lib/utils';

type ClientOption = {
  id: string;
  name: string;
  email?: string | null;
};

type ProjectRecord = {
  id: string;
  title: string;
  status: string;
  budget?: number | null;
  startDate?: string | Date | null;
  endDate?: string | Date | null;
  client?: { name?: string | null } | null;
  documents?: { id: string }[];
  updates?: { id: string }[];
  _count?: {
    documents: number;
    updates: number;
  };
};

function formatDateInput(value?: string | Date | null) {
  if (!value) return '';
  const isoString = typeof value === 'string' ? value : value.toISOString();
  return isoString.slice(0, 10);
}

const PROJECT_STATUSES = [
  { label: 'Planning', value: 'PLANNING' },
  { label: 'In progress', value: 'IN_PROGRESS' },
  { label: 'Completed', value: 'COMPLETED' },
];

type ProjectManagerProps = {
  initialClients: ClientOption[];
  initialProjects: ProjectRecord[];
};

export function ProjectManager({ initialClients, initialProjects }: ProjectManagerProps) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const [pendingProjects, setPendingProjects] = useState<Set<string>>(new Set());
  const [editingProject, setEditingProject] = useState<ProjectRecord | null>(null);
  const [editForm, setEditForm] = useState({ title: '', status: 'PLANNING', budget: '', startDate: '', endDate: '' });
  const [form, setForm] = useState({
    clientId: initialClients[0]?.id ?? '',
    title: '',
    status: 'PLANNING',
    budget: '',
    startDate: '',
    endDate: '',
  });

  const { mutate: globalMutate } = useSWRConfig();

  const {
    data: projectsData = initialProjects,
    isValidating,
    mutate: mutateProjects,
  } = useSWR<ProjectRecord[]>('/api/projects', jsonFetcher, {
    fallbackData: initialProjects,
  });

  const { data: clients = initialClients } = useSWR<ClientOption[]>('/api/clients', jsonFetcher, {
    fallbackData: initialClients,
    revalidateOnFocus: false,
  });

  const projects = projectsData ?? [];
  const hasClients = clients.length > 0;
  const tableLoading = !projects.length && isValidating;

  useEffect(() => {
    if (!form.clientId && clients[0]) {
      setForm((prev) => ({ ...prev, clientId: clients[0]?.id ?? '' }));
      return;
    }

    const stillExists = clients.some((client) => client.id === form.clientId);
    if (!stillExists) {
      setForm((prev) => ({ ...prev, clientId: clients[0]?.id ?? '' }));
    }
  }, [clients, form.clientId]);

  const handleChange = (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    if (!form.clientId) {
      setError('Select a client before creating a project.');
      return;
    }

    startTransition(async () => {
      try {
        const payload = {
          clientId: form.clientId,
          title: form.title,
          status: form.status,
          budget: form.budget ? Number(form.budget) : undefined,
          startDate: form.startDate || undefined,
          endDate: form.endDate || undefined,
        };

        const res = await fetch('/api/projects', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          throw new Error('Failed to create project');
        }

        setForm((prev) => ({ ...prev, title: '', budget: '', startDate: '', endDate: '' }));
        setSuccess('Project created.');
        await mutateProjects();
        void globalMutate('/api/projects?view=options');
      } catch (err) {
        console.error(err);
        setError('Could not create project.');
      }
    });
  };

  const statusBadge = useCallback((status: string) => {
    const map: Record<string, string> = {
      PLANNING: 'bg-ink-900/60 text-ink-50',
      IN_PROGRESS: 'bg-brand-500/20 text-brand-200',
      COMPLETED: 'bg-emerald-500/20 text-emerald-200',
    };
    return map[status] ?? 'bg-ink-900/60 text-ink-100';
  }, []);

  const togglePendingProject = (id: string, shouldAdd: boolean) => {
    setPendingProjects((prev) => {
      const next = new Set(prev);
      if (shouldAdd) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  };

  const handleEditChange = (field: keyof typeof editForm) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setEditForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const openEditor = (project: ProjectRecord) => {
    setEditingProject(project);
    setEditForm({
      title: project.title,
      status: project.status,
      budget: project.budget ? String(project.budget) : '',
      startDate: formatDateInput(project.startDate),
      endDate: formatDateInput(project.endDate),
    });
  };

  const handleEditSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!editingProject) return;
    const editingId = editingProject.id;

    startTransition(async () => {
      togglePendingProject(editingId, true);
      try {
        const payload = {
          title: editForm.title,
          status: editForm.status,
          budget: editForm.budget ? Number(editForm.budget) : null,
          startDate: editForm.startDate || null,
          endDate: editForm.endDate || null,
        };

        const res = await fetch(`/api/projects/${editingId}`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          throw new Error('Failed to update project');
        }

        await mutateProjects();
        void globalMutate('/api/projects?view=options');
        setEditingProject(null);
      } catch (err) {
        console.error(err);
        setError('Could not update project.');
      } finally {
        togglePendingProject(editingId, false);
      }
    });
  };

  const handleDeleteProject = (projectId: string) => {
    if (!confirm('Delete this project? This removes associated documents and updates.')) {
      return;
    }

    togglePendingProject(projectId, true);
    fetch(`/api/projects/${projectId}`, { method: 'DELETE' })
      .then((res) => {
        if (!res.ok) throw new Error('Failed to delete project');
        return mutateProjects();
      })
      .then(() => void globalMutate('/api/projects?view=options'))
      .catch((err) => {
        console.error(err);
        setError('Could not delete project.');
      })
      .finally(() => togglePendingProject(projectId, false));
  };

  return (
    <div className="space-y-8">
      <div className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-ink-500">Create project</p>
            <p className="text-ink-200">Wire project shells directly into Prisma via the API route.</p>
          </div>
          <Button variant="ghost" onClick={() => mutateProjects()} disabled={isPending}>
            Refresh
          </Button>
        </div>
        <form onSubmit={handleSubmit} className="mt-6 grid gap-4 md:grid-cols-2">
          <label className="space-y-2 text-sm text-ink-300">
            Client
            <select
              value={form.clientId}
              onChange={handleChange('clientId')}
              className="h-11 w-full rounded-2xl border border-ink-800 bg-ink-950/60 px-4 text-sm text-ink-50"
              disabled={!hasClients || isPending}
            >
              {!hasClients && <option value="">No clients yet</option>}
              {clients.map((client) => (
                <option key={client.id} value={client.id}>
                  {client.name} {client.email ? `· ${client.email}` : ''}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm text-ink-300">
            Project title
            <Input value={form.title} onChange={handleChange('title')} placeholder="e.g. Glen Lorne Kitchen" required />
          </label>

          <label className="space-y-2 text-sm text-ink-300">
            Status
            <select
              value={form.status}
              onChange={handleChange('status')}
              className="h-11 w-full rounded-2xl border border-ink-800 bg-ink-950/60 px-4 text-sm text-ink-50"
            >
              {PROJECT_STATUSES.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm text-ink-300">
            Budget (USD)
            <Input value={form.budget} onChange={handleChange('budget')} type="number" min="0" placeholder="45000" />
          </label>

          <label className="space-y-2 text-sm text-ink-300">
            Start date
            <Input value={form.startDate} onChange={handleChange('startDate')} type="date" />
          </label>

          <label className="space-y-2 text-sm text-ink-300">
            Target handover
            <Input value={form.endDate} onChange={handleChange('endDate')} type="date" />
          </label>

          <div className="md:col-span-2 flex items-center justify-between">
            <div className="text-sm text-ink-400">
              {error && <span className="text-red-400">{error}</span>}
              {success && <span className="text-emerald-300">{success}</span>}
            </div>
            <Button type="submit" disabled={isPending || !hasClients}>
              {isPending ? 'Saving…' : 'Create project'}
            </Button>
          </div>
        </form>
      </div>

      <div className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-ink-500">Projects</p>
            <p className="text-ink-200">{projects.length} active records · refreshed {new Date().toLocaleTimeString()}</p>
          </div>
          <Button variant="ghost" size="sm" onClick={() => mutateProjects()} disabled={isValidating}>
            Reload
          </Button>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full text-left text-sm text-ink-200">
            <thead className="text-xs uppercase tracking-[0.3em] text-ink-500">
              <tr>
                <th className="px-4 py-2">Project</th>
                <th className="px-4 py-2">Client</th>
                <th className="px-4 py-2">Status</th>
                <th className="px-4 py-2">Docs</th>
                <th className="px-4 py-2">Updates</th>
                <th className="px-4 py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tableLoading && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-ink-500">
                    Loading projects…
                  </td>
                </tr>
              )}
              {!tableLoading && projects.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-6 text-center text-ink-500">
                    No projects yet.
                  </td>
                </tr>
              )}
              {!tableLoading &&
                projects.map((project) => (
                  <tr key={project.id} className="border-t border-ink-800/60">
                    <td className="px-4 py-3 font-medium text-ink-50">{project.title}</td>
                    <td className="px-4 py-3 text-ink-400">{project.client?.name ?? '—'}</td>
                    <td className="px-4 py-3">
                      <span className={cn('rounded-full px-3 py-1 text-xs uppercase tracking-[0.3em]', statusBadge(project.status))}>
                        {project.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">{project._count?.documents ?? project.documents?.length ?? 0}</td>
                    <td className="px-4 py-3">{project._count?.updates ?? project.updates?.length ?? 0}</td>
                    <td className="px-4 py-3">
                      <div className="flex gap-2">
                        <Button size="sm" variant="ghost" onClick={() => openEditor(project)}>
                          Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          disabled={pendingProjects.has(project.id)}
                          onClick={() => handleDeleteProject(project.id)}
                        >
                          {pendingProjects.has(project.id) ? 'Deleting…' : 'Delete'}
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>

        <Dialog open={Boolean(editingProject)} onOpenChange={(open) => !open && setEditingProject(null)}>
          <DialogContent>
            <DialogTitle>Edit project</DialogTitle>
            <DialogDescription>Update status, budget, or dates without leaving the admin surface.</DialogDescription>
            {editingProject && (
              <form onSubmit={handleEditSubmit} className="mt-4 space-y-4">
                <label className="space-y-2 text-sm text-ink-300">
                  Title
                  <Input value={editForm.title} onChange={handleEditChange('title')} required />
                </label>
                <label className="space-y-2 text-sm text-ink-300">
                  Status
                  <select
                    value={editForm.status}
                    onChange={handleEditChange('status')}
                    className="h-11 w-full rounded-2xl border border-ink-800 bg-ink-950/60 px-4 text-sm text-ink-50"
                  >
                    {PROJECT_STATUSES.map((status) => (
                      <option key={status.value} value={status.value}>
                        {status.label}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-2 text-sm text-ink-300">
                  Budget (USD)
                  <Input type="number" min="0" value={editForm.budget} onChange={handleEditChange('budget')} />
                </label>
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="space-y-2 text-sm text-ink-300">
                    Start date
                    <Input type="date" value={editForm.startDate} onChange={handleEditChange('startDate')} />
                  </label>
                  <label className="space-y-2 text-sm text-ink-300">
                    Target handover
                    <Input type="date" value={editForm.endDate} onChange={handleEditChange('endDate')} />
                  </label>
                </div>
                <div className="flex justify-end gap-2">
                  <Button type="button" variant="ghost" onClick={() => setEditingProject(null)}>
                    Cancel
                  </Button>
                  <Button type="submit" disabled={pendingProjects.has(editingProject.id)}>
                    {pendingProjects.has(editingProject.id) ? 'Saving…' : 'Save changes'}
                  </Button>
                </div>
              </form>
            )}
          </DialogContent>
        </Dialog>
    </div>
  );
}
