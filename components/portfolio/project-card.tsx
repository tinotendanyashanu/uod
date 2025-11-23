type ProjectCardProps = {
  title: string;
  status: string;
  location?: string;
};

export function ProjectCard({ title, status, location }: ProjectCardProps) {
  return (
    <article className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
      <p className="text-xs uppercase tracking-[0.3em] text-ink-400">{status}</p>
      <h3 className="font-display text-2xl text-ink-50">{title}</h3>
      {location && <p className="text-sm text-ink-400">{location}</p>}
    </article>
  );
}
