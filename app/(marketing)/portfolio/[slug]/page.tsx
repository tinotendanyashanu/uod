import { getProjectBySlug } from '@/lib/sanity';

type PortfolioDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 120;

export default async function PortfolioDetailPage({ params }: PortfolioDetailPageProps) {
  const { slug } = await params;
  const project = slug ? await getProjectBySlug(slug) : null;

  if (!project) {
    return (
      <article className="mx-auto max-w-4xl px-6 py-20 space-y-6">
        <p className="text-sm uppercase tracking-[0.4em] text-brand-300">Project feature</p>
        <h1 className="font-display text-4xl text-ink-50">{slug.replace(/-/g, ' ')}</h1>
        <p className="text-ink-300">
          Rich case study content, before/after sliders, specs, and vendor credits will live here once Sanity schemas are ready.
          Populate the CMS to see the full detail view.
        </p>
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-4xl px-6 py-20 space-y-6">
      <p className="text-sm uppercase tracking-[0.4em] text-brand-300">Project feature</p>
      <h1 className="font-display text-4xl text-ink-50">{project.title}</h1>
      <p className="text-ink-300">
        {project.summary ?? 'Detailed case study copy coming soon.'}
      </p>
      <div className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6 text-sm text-ink-300">
        {project.location && <p><span className="text-ink-100">Location:</span> {project.location}</p>}
        {project.year && <p><span className="text-ink-100">Year:</span> {project.year}</p>}
        {project.status && <p><span className="text-ink-100">Status:</span> {project.status}</p>}
      </div>
    </article>
  );
}
