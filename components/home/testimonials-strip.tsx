const FALLBACK = [
  {
    name: 'Rudo',
    location: 'Highlands',
    quote: 'They translated our Pinterest board into a liveable, luxurious home.',
  },
  {
    name: 'Tariro',
    location: 'London',
    quote: 'Weekly updates made the remote renovation effortless.',
  },
  {
    name: 'The Moyo Family',
    location: 'Borrowdale',
    quote: 'From joinery to styling, everything felt bespoke.',
  },
];

type TestimonialsStripProps = {
  testimonials?: Array<{ name?: string; quote?: string; location?: string }>;
};

export function TestimonialsStrip({ testimonials }: TestimonialsStripProps) {
  const items = testimonials?.length ? testimonials : FALLBACK;

  return (
    <section className="border-t border-ink-900/70 bg-ink-950 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 md:flex-row md:gap-10">
        {items.map((testimonial, index) => (
          <div key={testimonial.name ?? index} className="flex-1 rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
            <p className="text-ink-200">“{testimonial.quote ?? 'Client feedback coming soon.'}”</p>
            <p className="mt-4 text-sm text-ink-400">
              {testimonial.name ?? 'Client'}
              {testimonial.location ? ` · ${testimonial.location}` : ''}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
