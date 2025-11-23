'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState, useTransition } from 'react';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const STATUS_OPTIONS = [
  { label: 'All statuses', value: 'ALL' },
  { label: 'Planning', value: 'PLANNING' },
  { label: 'In progress', value: 'IN_PROGRESS' },
  { label: 'Completed', value: 'COMPLETED' },
];

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
const dateFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' });

type DashboardUpdate = {
  id: string;
  title: string;
  createdAt: string | Date;
  acknowledgedAt?: string | Date | null;
};

type DashboardProject = {
  id: string;
  title: string;
  status: string;
  budget?: number | null;
  updates: DashboardUpdate[];
  documents: { id: string; title: string; createdAt: string | Date }[];
};

function isMatching(project: DashboardProject, search: string) {
  if (!search) return true;
  return project.title.toLowerCase().includes(search.toLowerCase());
}

export function ProjectsOverview({ projects }: { projects: DashboardProject[] }) {
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [showUnreadOnly, setShowUnreadOnly] = useState(false);
  const [items, setItems] = useState(projects);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();
  const snapshotRef = useRef(projects);

  useEffect(() => {
    setItems(projects);
    snapshotRef.current = projects;
  }, [projects]);

  useEffect(() => {
    snapshotRef.current = items;
  }, [items]);

  const filtered = useMemo(() => {
    return items.filter((project) => {
      if (statusFilter !== 'ALL' && project.status !== statusFilter) {
        return false;
      }
      if (showUnreadOnly && project.updates.every((update) => update.acknowledgedAt)) {
        return false;
      }
      return isMatching(project, search);
    });
  }, [items, search, showUnreadOnly, statusFilter]);

  const handleAcknowledgement = (updateId: string, shouldAcknowledge: boolean) => {
    setError(null);
    startTransition(async () => {
      const previousState = snapshotRef.current;
      setItems((prev) =>
        prev.map((project) => ({
          ...project,
          updates: project.updates.map((update) =>
            update.id === updateId
              ? { ...update, acknowledgedAt: shouldAcknowledge ? new Date().toISOString() : null }
              : update
          ),
        }))
      );

      try {
        const res = await fetch(`/api/project-updates/${updateId}/ack`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: shouldAcknowledge ? 'ack' : 'unack' }),
        });
        if (!res.ok) {
          throw new Error('Failed to update acknowledgement');
        }
      } catch (err) {
        console.error(err);
        setError('Could not update acknowledgement. Please retry.');
        setItems(previousState);
      }
    });
  };

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-1 flex-wrap gap-3">
          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="h-11 rounded-2xl border border-ink-800 bg-ink-950/60 px-4 text-sm text-ink-50"
            aria-label="Filter projects by status"
          >
            {STATUS_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>

          <Button
            type="button"
            variant={showUnreadOnly ? 'default' : 'ghost'}
            onClick={() => setShowUnreadOnly((prev) => !prev)}
          >
            {showUnreadOnly ? 'Showing unread' : 'Show unread only'}
          </Button>
        </div>
        <Input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Search project"
          className="md:w-64"
        />
      </div>

      {error && <p className="text-sm text-amber-300">{error}</p>}

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((project) => (
          <div key={project.id} className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-lg text-ink-50">{project.title}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-ink-400">{project.status}</p>
                <p className="text-sm text-ink-400">
                  {project.budget ? currency.format(project.budget) : 'Budget TBD'} · {project.documents.length} docs
                </p>
              </div>
              <Link href={`/client-portal/projects/${project.id}`} className="text-sm text-brand-300 hover:text-brand-200">
                View project →
              </Link>
            </div>

            <div className="mt-6 space-y-3">
              <p className="text-xs uppercase tracking-[0.3em] text-ink-500">Recent updates</p>
              {project.updates.length === 0 && (
                <p className="rounded-2xl border border-dashed border-ink-800/60 p-4 text-sm text-ink-500">No updates yet.</p>
              )}
              {project.updates.map((update) => {
                const acknowledged = Boolean(update.acknowledgedAt);
                return (
                  <div key={update.id} className="rounded-2xl border border-ink-800/70 bg-ink-900/60 p-4">
                    <div className="flex items-center justify-between text-xs text-ink-500">
                      <span>{dateFormatter.format(new Date(update.createdAt))}</span>
                      <span className={acknowledged ? 'text-emerald-300' : 'text-amber-300'}>
                        {acknowledged ? 'Acknowledged' : 'Awaiting reply'}
                      </span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-ink-50">{update.title}</p>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      onClick={() => handleAcknowledgement(update.id, !acknowledged)}
                      disabled={isPending}
                      className="mt-3"
                    >
                      {acknowledged ? 'Mark unread' : 'Mark as read'}
                    </Button>
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        {!filtered.length && (
          <p className="rounded-3xl border border-dashed border-ink-800/60 bg-ink-900/30 p-6 text-ink-400">
            No projects match your current filters.
          </p>
        )}
      </div>
    </section>
  );
}
