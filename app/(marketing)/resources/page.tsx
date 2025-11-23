const RESOURCES = [
  {
    title: 'Kitchen Planning Guide',
    description: 'Room-by-room measurements, appliance clearances, and storage checklists.',
    format: 'PDF',
  },
  {
    title: 'Bathroom Renovation Checklist',
    description: 'Plumbing, lighting, and finishes—organised into one printable list.',
    format: 'PDF',
  },
  {
    title: 'Full-Home Budget Planner',
    description: 'High-level ranges for cabinetry, surfaces, lighting, and soft furnishings.',
    format: 'Spreadsheet',
  },
  {
    title: 'Granite & Stone Care Guide',
    description: 'Daily care, long-term sealing, and what to avoid on natural stone.',
    format: 'PDF',
  },
];

export const revalidate = 3600;

export default function ResourcesPage() {
  return (
    <section className="bg-ink-950 py-20">
      <div className="mx-auto max-w-5xl space-y-8 px-6">
        <header className="space-y-3">
          <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Resources</p>
          <h1 className="font-display text-4xl text-ink-50">Guides we share with every client.</h1>
          <p className="text-ink-300">
            Downloadable planning tools and care guides. For launch these are described here; once your files are ready,
            link each card to a Cloudinary or document URL.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          {RESOURCES.map((resource) => (
            <article key={resource.title} className="flex flex-col justify-between rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
              <div className="space-y-2">
                <h2 className="font-display text-xl text-ink-50">{resource.title}</h2>
                <p className="text-sm text-ink-300">{resource.description}</p>
              </div>
              <div className="mt-4 flex items-center justify-between text-xs text-ink-500">
                <span>{resource.format}</span>
                <span className="rounded-full border border-ink-700 px-3 py-1 uppercase tracking-[0.25em]">
                  Coming soon
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
