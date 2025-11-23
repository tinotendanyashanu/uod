'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

type HeroStat = {
  label: string;
  value: string;
  description?: string;
};

type HeroProps = {
  eyebrow?: string;
  headline?: string;
  subheading?: string;
  stats?: HeroStat[];
  featuredProject?: {
    title?: string;
    location?: string;
    year?: string;
    status?: string;
  };
};

export function Hero({ eyebrow, headline, subheading, stats, featuredProject }: HeroProps) {
  const statItems = stats?.length
    ? stats
    : [
        { label: '150+ projects', value: '150+', description: 'Residential & boutique commercial' },
        { label: '98% satisfaction', value: '98%', description: 'Clients across Zimbabwe & diaspora' },
        { label: 'Award-nominated', value: 'Awards', description: 'Recognised for bold, tailored spaces' },
      ];

  const featured =
    featuredProject ??
    ({
      title: 'Marble & brass kitchen',
      location: 'Glen Lorne',
      year: '2025',
      status: 'Completed',
    } as const);

  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="h-full w-full bg-gradient-to-br from-ink-900 via-ink-950 to-black" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08)_0,_transparent_55%)]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-16 px-6 py-24 lg:grid-cols-[1.15fr_minmax(0,_0.9fr)] lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-8"
        >
          <p className="inline-flex items-center rounded-full border border-ink-700 bg-ink-900/70 px-4 py-1 text-xs uppercase tracking-[0.25em] text-ink-200">
            {eyebrow ?? 'Interior Design Studio · Harare & Beyond'}
          </p>

          <h1 className="font-display text-4xl leading-tight text-ink-50 sm:text-5xl lg:text-6xl">
            {headline ?? (
              <>
                Transforming everyday homes into
                <span className="text-brand-400"> curated interiors</span>.
              </>
            )}
          </h1>

          <p className="max-w-xl text-sm text-ink-300 sm:text-base">
            {subheading ??
              'Bespoke kitchens, spa-inspired bathrooms, and statement ceilings crafted for modern African living with a global design perspective.'}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/portfolio"
              className="inline-flex items-center justify-center rounded-full bg-brand-500 px-7 py-3 text-sm font-medium text-white shadow-soft transition-colors hover:bg-brand-400"
            >
              View our portfolio
            </Link>
            <Link
              href="/quote"
              className="inline-flex items-center justify-center rounded-full border border-ink-700 px-7 py-3 text-sm font-medium text-ink-100 transition-colors hover:bg-ink-900"
            >
              Get a free consultation
            </Link>
          </div>

          <div className="flex flex-wrap gap-6 text-xs text-ink-400">
            {statItems.map((item) => (
              <div key={item.label}>
                <p className="font-semibold text-ink-100">{item.label}</p>
                <p>{item.description ?? 'Coming soon'}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-3xl border border-ink-700/70 bg-ink-900/60 shadow-soft">
            <div className="aspect-[4/5] bg-linear-to-br from-ink-800 via-ink-900 to-black" />
            <div className="flex items-center justify-between border-t border-ink-800 p-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-ink-400">Featured project</p>
                <p className="text-sm text-ink-50">
                  {featured.location ? `${featured.location} · ` : ''}
                  {featured.title}
                </p>
              </div>
              <p className="text-xs text-ink-300">
                {featured.status ?? 'Completed'} ·{' '}
                <span className="text-brand-300">{featured.year ?? '—'}</span>
              </p>
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-8 -left-10 hidden lg:block">
            <div className="rounded-2xl border border-ink-700 bg-ink-900/80 px-5 py-3 text-xs text-ink-200 shadow-soft">
              <p className="font-semibold text-ink-50">Design process</p>
              <p>Discovery · Concept · Implementation · Final reveal</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
