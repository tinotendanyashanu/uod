import { QuoteForm } from '@/components/forms/quote-form';

export default function QuotePage() {
  return (
    <section className="max-w-3xl mx-auto px-6 py-20 space-y-6">
      <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Start a project</p>
      <h1 className="font-display text-4xl text-ink-50">Request a tailored quote.</h1>
      <p className="text-ink-300">
        Share budget ranges, rooms, and timing. We will respond with a curated proposal and timeline within 48 hours.
      </p>
      <QuoteForm />
    </section>
  );
}
