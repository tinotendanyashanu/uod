import { getSiteSettings } from '@/lib/sanity';
import { ContactForm } from '@/components/forms/contact-form';

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <section className="mx-auto max-w-5xl space-y-10 px-6 py-20">
      <header className="space-y-3">
        <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Contact</p>
        <h1 className="font-display text-4xl text-ink-50">Visit the studio or schedule a call.</h1>
        <p className="text-ink-300">
          Share a short note and preferred contact details. We typically reply within one business day.
        </p>
      </header>

      <div className="grid gap-10 md:grid-cols-[minmax(0,_1.1fr)_minmax(0,_0.9fr)]">
        <div className="space-y-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-ink-400">Studio details</h2>
          <div className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6 space-y-2 text-sm text-ink-200">
            <p>Phone: {settings?.phone ?? '+263 (0) 77 123 4567'}</p>
            <p>Email: {settings?.contactEmail ?? 'hello@urbanoasis.studio'}</p>
            <p>Studio: {settings?.address ?? 'Harare CBD · By appointment only'}</p>
            <p className="pt-3 text-xs text-ink-500">
              We primarily serve Harare, surrounding suburbs, and selected regional projects on request.
            </p>
          </div>
        </div>

        <div className="rounded-3xl border border-ink-800 bg-ink-900/40 p-6">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-ink-400">Send a message</h2>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
