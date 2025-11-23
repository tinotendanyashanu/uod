import { getSiteSettings } from '@/lib/sanity';

export const revalidate = 120;

export default async function AboutPage() {
  const settings = await getSiteSettings();

  return (
    <section className="mx-auto max-w-4xl px-6 py-20 space-y-6">
      <p className="text-sm uppercase tracking-[0.4em] text-brand-300">Our story</p>
      <h1 className="font-display text-4xl text-ink-50">
        {settings?.studioName ? `${settings.studioName} · Curated interiors for modern living.` : 'Curated interiors for modern living.'}
      </h1>
      <p className="text-base leading-relaxed text-ink-200">
        {settings?.heroSubheading ??
          'Urban Oasis Interiors blends Zimbabwean craftsmanship with a global design perspective. Long-form studio copy will flow from Sanity once populated.'}
      </p>
      {settings?.address && (
        <div className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6 text-sm text-ink-300">
          <p className="font-semibold text-ink-100">Studio</p>
          <p>{settings.address}</p>
          {settings.phone && <p>{settings.phone}</p>}
        </div>
      )}
    </section>
  );
}
