import { getSiteSettings } from '@/lib/sanity';
import { SectionHeader } from '@/components/shared/section-header';

export const revalidate = 300;

export default async function TestimonialsPage() {
  const settings = await getSiteSettings();
  const testimonials = settings?.testimonials?.length
    ? settings.testimonials
    : [
        {
          quote: 'They translated our Pinterest boards into a calm, elevated home that still feels like us.',
          name: 'Rudo & Tawanda',
          location: 'Highlands',
        },
        {
          quote: 'Weekly progress photos meant I could renovate from London without second-guessing a single decision.',
          name: 'Tariro',
          location: 'London',
        },
      ];

  return (
    <section className="bg-ink-950 py-20">
      <div className="mx-auto max-w-6xl space-y-12 px-6">
        <SectionHeader
          eyebrow="Testimonials"
          title="What our clients remember most."
          description="A handful of the households and founders who trusted us with their kitchens, bathrooms, and full-home transformations."
          align="center"
        />

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <figure
              key={item.name ?? index}
              className="flex h-full flex-col justify-between rounded-3xl border border-ink-800 bg-ink-900/40 p-6"
            >
              <blockquote className="text-sm leading-relaxed text-ink-200">“{item.quote}”</blockquote>
              <figcaption className="mt-4 text-sm text-ink-400">
                <span className="font-medium text-ink-100">{item.name ?? 'Client'}</span>
                {item.location ? <span className="text-ink-500"> · {item.location}</span> : null}
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
