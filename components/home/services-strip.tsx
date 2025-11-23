const FALLBACK_SERVICES = ['Kitchens', 'Bathrooms', 'Full-home', 'Custom cabinetry', 'Remote design'];

type ServicesStripProps = {
  services?: string[];
};

export function ServicesStrip({ services }: ServicesStripProps) {
  const items = services?.length ? services : FALLBACK_SERVICES;

  return (
    <section className="border-y border-ink-900/70 bg-ink-950">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-6 px-6 py-6 text-sm uppercase tracking-[0.4em] text-ink-400">
        {items.map((service) => (
          <span key={service} className="text-ink-200">
            {service}
          </span>
        ))}
      </div>
    </section>
  );
}
