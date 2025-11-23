import { notFound } from 'next/navigation';

type ServicePageProps = {
  params: Promise<{ slug: string }>;
};

const MOCK_SLUGS = ['kitchen', 'bathroom', 'bedroom'];

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;

  if (!MOCK_SLUGS.includes(slug)) {
    notFound();
  }

  return (
    <section className="max-w-5xl mx-auto px-6 py-20 space-y-6">
      <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Service</p>
      <h1 className="font-display text-4xl text-ink-50">{slug} design experience</h1>
      <p className="text-ink-300">
        Detailed service descriptions, mood boards, and before/after galleries will render here
        once Sanity content models are wired up. This placeholder keeps the dynamic route ready
        for CMS and SEO work.
      </p>
    </section>
  );
}
