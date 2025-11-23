const STEPS = [
  { title: 'Discovery', detail: 'Site visits, briefing, and inspiration boards.' },
  { title: 'Concept', detail: 'Mood boards, 3D visuals, finish schedules.' },
  { title: 'Implementation', detail: 'Procurement, contractor coordination, reporting.' },
  { title: 'Reveal', detail: 'Styling, handover, and care guide.' },
];

export function ProcessTimeline() {
  return (
    <section className="bg-ink-950 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="space-y-3">
          <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Process</p>
          <h2 className="font-display text-3xl text-ink-50">A refined, transparent process.</h2>
        </div>
        <ol className="mt-10 space-y-6">
          {STEPS.map((step, index) => (
            <li key={step.title} className="rounded-3xl border border-ink-800 p-6">
              <p className="text-xs uppercase tracking-[0.4em] text-ink-400">Step {index + 1}</p>
              <p className="font-display text-2xl text-ink-50">{step.title}</p>
              <p className="text-ink-300">{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
