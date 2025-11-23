import Link from 'next/link';
import { SectionHeader } from '@/components/shared/section-header';
import type { SanityProject } from '@/types/sanity';

const FALLBACK = [
  { slug: 'glen-lorne-kitchen', title: 'Glen Lorne · Kitchen', status: 'Completed 2025' },
  { slug: 'borrowdale-spa', title: 'Borrowdale · Spa bath', status: 'In progress' },
  { slug: 'umwinsidale-residence', title: 'Umwinsidale · Residence', status: 'Planning' },
];

type FeaturedProjectsProps = {
  projects?: SanityProject[] | null;
};

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const items = projects?.length ? projects : FALLBACK;

  return (
    <section className="bg-ink-950 py-20">
      <div className="mx-auto max-w-6xl space-y-10 px-6">
        <SectionHeader
          eyebrow="Portfolio"
          title="Signature transformations"
          description={projects?.length ? 'Curated case studies from the Sanity studio.' : 'CMS-backed projects will populate this grid soon.'}
        />
        <div className="grid gap-6 md:grid-cols-3">
          {items.map((project) => (
            <Link
              key={project.slug ?? project.title}
              href={project.slug ? `/portfolio/${project.slug}` : '#'}
              className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6 transition hover:border-brand-400"
            >
              <p className="font-display text-xl text-ink-50">{project.title}</p>
              <p className="text-sm text-ink-400">{project.status ?? 'In progress'}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
