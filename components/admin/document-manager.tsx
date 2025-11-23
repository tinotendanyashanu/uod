'use client';

import { useEffect, useRef, useState, useTransition } from 'react';
import useSWR from 'swr';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { jsonFetcher } from '@/lib/fetcher';

type ProjectOption = { id: string; title: string };

type DocumentRecord = {
  id: string;
  title: string;
  description?: string | null;
  url: string;
  type?: string | null;
  size?: number | null;
  createdAt: string;
  project?: { title: string } | null;
};

function formatBytes(size?: number | null) {
  if (!size) return '—';
  if (size < 1024) return `${size} B`;
  const kb = size / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  const mb = kb / 1024;
  return `${mb.toFixed(1)} MB`;
}

export function DocumentManager({ initialProjects }: { initialProjects: ProjectOption[] }) {
  const { data: projectOptions = initialProjects } = useSWR<ProjectOption[]>(
    '/api/projects?view=options',
    jsonFetcher,
    {
      fallbackData: initialProjects,
      revalidateOnFocus: false,
    }
  );

  const {
    data: records = [],
    isValidating,
    mutate: mutateDocuments,
  } = useSWR<DocumentRecord[]>('/api/documents', jsonFetcher, {
    revalidateOnFocus: false,
  });

  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState<string | null>(null);
  const [form, setForm] = useState({ projectId: projectOptions[0]?.id ?? '', title: '', description: '' });
  const [pendingDeletes, setPendingDeletes] = useState<Set<string>>(new Set());
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const hasProjects = projectOptions.length > 0;

  useEffect(() => {
    if (!form.projectId && projectOptions[0]) {
      setForm((prev) => ({ ...prev, projectId: projectOptions[0]?.id ?? '' }));
      return;
    }

    const stillExists = projectOptions.some((project) => project.id === form.projectId);
    if (!stillExists) {
      setForm((prev) => ({ ...prev, projectId: projectOptions[0]?.id ?? '' }));
    }
  }, [projectOptions, form.projectId]);

  const handleChange = (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextFile = event.target.files?.[0];
    setFile(nextFile ?? null);
    setUploadStatus(nextFile ? `Ready to upload ${nextFile.name}` : null);
  };

  async function uploadToCloudinary(projectId: string, asset: File) {
    const signatureRes = await fetch('/api/uploads/signature', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ projectId }),
    });

    if (!signatureRes.ok) {
      throw new Error('Failed to generate signature');
    }

    const signature = await signatureRes.json();
    const formData = new FormData();
    formData.append('file', asset);
    formData.append('api_key', signature.apiKey);
    formData.append('timestamp', signature.timestamp.toString());
    formData.append('signature', signature.signature);
    formData.append('folder', signature.folder);
    formData.append('public_id', signature.publicId);

    const uploadUrl = `https://api.cloudinary.com/v1_1/${signature.cloudName}/auto/upload`;
    const uploadRes = await fetch(uploadUrl, {
      method: 'POST',
      body: formData,
    });

    if (!uploadRes.ok) {
      throw new Error('Cloudinary upload failed');
    }

    return uploadRes.json();
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!file) {
      setError('Select a file to upload.');
      return;
    }
    setError(null);
    setUploadStatus('Uploading to Cloudinary…');

    startTransition(async () => {
      try {
        const uploaded = await uploadToCloudinary(form.projectId, file);
        setUploadStatus('Saving metadata…');

        const res = await fetch('/api/documents', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            projectId: form.projectId,
            title: form.title || file.name,
            description: form.description || undefined,
            url: uploaded.secure_url,
            type: file.type || uploaded.resource_type,
            size: uploaded.bytes,
          }),
        });

        if (!res.ok) throw new Error('Failed to create');
        await mutateDocuments();
        setForm((prev) => ({ ...prev, title: '', description: '' }));
        setFile(null);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
        setUploadStatus('Upload complete.');
      } catch (err) {
        console.error(err);
        setError('Could not create document.');
        setUploadStatus(null);
      }
    });
  };

  const togglePendingDelete = (id: string, shouldAdd: boolean) => {
    setPendingDeletes((prev) => {
      const next = new Set(prev);
      if (shouldAdd) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  };

  const handleDelete = (id: string) => {
    togglePendingDelete(id, true);
    mutateDocuments((prev = []) => prev.filter((doc) => doc.id !== id), { revalidate: false });

    fetch(`/api/documents/${id}`, { method: 'DELETE' })
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to delete');
        }
        return mutateDocuments();
      })
      .catch((err) => {
        console.error(err);
        setError('Could not delete document. Refresh to retry.');
        void mutateDocuments();
      })
      .finally(() => togglePendingDelete(id, false));
  };

  return (
    <div className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:gap-12">
        <form onSubmit={handleSubmit} className="flex-1 space-y-4">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-ink-500">Upload file</p>
            <p className="text-ink-200">We will host originals on Cloudinary and share secure URLs with clients.</p>
          </div>
          <label className="space-y-2 text-sm text-ink-300">
            Project
            <select
              value={form.projectId}
              onChange={handleChange('projectId')}
              className="h-11 w-full rounded-2xl border border-ink-800 bg-ink-950/60 px-4 text-sm text-ink-50"
              disabled={!hasProjects}
            >
              {!hasProjects && <option value="">Add a project first</option>}
              {projectOptions.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.title}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-2 text-sm text-ink-300">
            Title
            <Input required value={form.title} onChange={handleChange('title')} placeholder="Permit set" />
          </label>
          <label className="space-y-2 text-sm text-ink-300">
            File
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileChange}
              className="block w-full rounded-2xl border border-dashed border-ink-800 bg-ink-950/40 p-4 text-sm text-ink-200"
              disabled={!hasProjects}
            />
            {uploadStatus && <span className="text-xs text-ink-500">{uploadStatus}</span>}
          </label>
          <label className="space-y-2 text-sm text-ink-300">
            Description
            <Textarea value={form.description} onChange={handleChange('description')} placeholder="Notes for the client" rows={4} />
          </label>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <Button type="submit" disabled={isPending || !hasProjects || !file}>
            {isPending ? 'Saving…' : 'Upload document'}
          </Button>
          {!hasProjects && <p className="text-sm text-amber-300">Create a project before attaching files.</p>}
        </form>

        <div className="flex-1 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-ink-500">Attached docs</p>
              <p className="text-ink-200">{records.length} items</p>
            </div>
            <div className="flex items-center gap-3">
              <p className="text-xs text-ink-500">{isValidating ? 'Refreshing…' : 'Up to date'}</p>
              <Button variant="ghost" size="sm" onClick={() => mutateDocuments()}>
                Refresh
              </Button>
            </div>
          </div>
          <div className="space-y-3">
            {records.map((doc) => (
              <div key={doc.id} className="rounded-2xl border border-ink-800 bg-ink-950/60 p-4">
                <div className="flex items-center justify-between text-xs text-ink-500">
                  <span>{new Date(doc.createdAt).toLocaleDateString()}</span>
                  <span>{doc.type ?? 'asset'} · {formatBytes(doc.size)}</span>
                </div>
                <p className="mt-1 text-lg text-ink-50">{doc.title}</p>
                <p className="text-sm text-ink-400">{doc.project?.title ?? 'Unassigned'}</p>
                {doc.description && <p className="mt-2 text-sm text-ink-500">{doc.description}</p>}
                <div className="mt-4 flex flex-wrap gap-3">
                  <Button asChild size="sm" variant="ghost">
                    <a href={doc.url} target="_blank" rel="noreferrer">
                      Open
                    </a>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    disabled={pendingDeletes.has(doc.id)}
                    onClick={() => handleDelete(doc.id)}
                  >
                    {pendingDeletes.has(doc.id) ? 'Deleting…' : 'Delete'}
                  </Button>
                </div>
              </div>
            ))}
            {records.length === 0 && <p className="rounded-2xl border border-dashed border-ink-800 p-6 text-center text-ink-500">No documents yet.</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
