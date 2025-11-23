const PRESS_ITEMS = [
  {
    outlet: 'Architect & Interiors ZW',
    title: 'A Harare townhouse reimagined as an urban oasis',
    year: '2024',
  },
  {
    outlet: 'Design Lives Here',
    title: 'Warm metals and stone in modern African kitchens',
    year: '2023',
  },
];

export const revalidate = 3600;

export default function PressPage() {
  return (
    <section className="bg-ink-950 py-20">
      <div className="mx-auto max-w-5xl space-y-8 px-6">
        <header className="space-y-3">
          <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Press & media</p>
          <h1 className="font-display text-4xl text-ink-50">Selected features & speaking.</h1>
          <p className="text-ink-300">
            As your studio is featured, add each appearance here with links back to the original article or event page.
          </p>
        </header>

        <div className="space-y-4">
          {PRESS_ITEMS.map((item) => (
            <article key={`${item.outlet}-${item.title}`} className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-ink-500">{item.outlet}</p>
              <h2 className="mt-1 font-display text-xl text-ink-50">{item.title}</h2>
              <p className="text-sm text-ink-400">{item.year}</p>
            </article>
          ))}
        </div>

        <p className="text-xs text-ink-500">
          For interview requests or press kits, email <span className="text-ink-200">studio@urbanoasis.studio</span>.
        </p>
      </div>
    </section>
  );
}
