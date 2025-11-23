import { getSiteSettings } from '@/lib/sanity';

const FALLBACK_SERVICES = [
  'Full-home interior architecture',
  'Kitchen and bathroom transformations',
  'Custom cabinetry and millwork',
  'Remote design for diaspora clients',
];

export default async function ServicesPage() {
  const settings = await getSiteSettings();
  const services = settings?.services?.length ? settings.services : FALLBACK_SERVICES;

  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="max-w-2xl space-y-4">
        <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Services</p>
        <h1 className="font-display text-4xl text-ink-50">Tailored scopes for every renovation milestone.</h1>
        <p className="text-ink-300">
          Detailed packages, rates, and scope outlines will eventually stream in from Sanity.
          For now we list the pillars so navigation feels real as we wire up the CMS.
        </p>
      </div>
      <ul className="mt-12 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <li key={service} className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
            <p className="text-lg text-ink-100">{service}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
