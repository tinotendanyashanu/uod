const FAQS = [
  {
    q: 'How long does a full-home project take?',
    a: 'Most scopes run 12-18 weeks depending on procurement timelines and site readiness.'
  },
  {
    q: 'Do you work with diaspora clients?',
    a: 'Yes. We run full-service remote collaboration with detailed weekly updates and video walkthroughs.'
  },
];

export default function FaqPage() {
  return (
    <section className="max-w-4xl mx-auto px-6 py-20 space-y-8">
      <header className="space-y-3">
        <p className="text-sm uppercase tracking-[0.4em] text-brand-400">FAQ</p>
        <h1 className="font-display text-4xl text-ink-50">Answers for new clients.</h1>
      </header>
      <dl className="space-y-4">
        {FAQS.map((faq) => (
          <div key={faq.q} className="rounded-2xl border border-ink-800 p-6">
            <dt className="text-lg text-ink-50">{faq.q}</dt>
            <dd className="text-ink-300 mt-2">{faq.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
