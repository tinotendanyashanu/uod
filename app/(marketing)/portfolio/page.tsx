import Link from 'next/link';

import { getAllProjects } from '@/lib/sanity';

export const revalidate = 120;

export default async function PortfolioPage() {
  const projects = await getAllProjects();

  const items = projects?.length
    ? projects
    : [
        { slug: 'glen-lorne-kitchen', title: 'Glen Lorne · Marble & brass kitchen', summary: 'Project teaser copy coming soon.' },
        { slug: 'borrowdale-bathroom', title: 'Borrowdale · Spa bathroom suite', summary: 'Project teaser copy coming soon.' },
        { slug: 'umwinsidale-villa', title: 'Umwinsidale · Hilltop residence', summary: 'Project teaser copy coming soon.' },
      ];

  return (
    <section className="mx-auto max-w-6xl px-6 py-20 space-y-10">
      <header className="space-y-4">
        <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Portfolio</p>
        <h1 className="font-display text-4xl text-ink-50">Selected transformations.</h1>
        <p className="text-ink-300">
          This grid will hydrate from Sanity projects. The cards below simply prove the route,
          filters, and detail view wiring before we fetch live content.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-3">
        {items.map((project) => (
          <Link
            key={project.slug ?? project.title}
            href={project.slug ? `/portfolio/${project.slug}` : '#'}
            className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6 hover:border-brand-400 transition"
          >
            <p className="text-ink-100">{project.title}</p>
            <p className="mt-2 text-sm text-ink-400">{project.summary ?? 'Project teaser copy coming soon.'}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
