import Link from 'next/link';

import { getAllPosts } from '@/lib/sanity';

export const revalidate = 120;

export default async function BlogPage() {
  const posts = await getAllPosts();
  const items = posts?.length
    ? posts
    : [
        { slug: '2025-color-trends', title: '2025 Color Trends for Luxe Interiors', excerpt: 'CMS-backed posts coming soon.' },
        { slug: 'spa-bathroom-guide', title: 'Planning a spa bathroom, step-by-step', excerpt: 'CMS-backed posts coming soon.' },
      ];

  return (
    <section className="mx-auto max-w-5xl px-6 py-20 space-y-6">
      <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Journal</p>
      <h1 className="font-display text-4xl text-ink-50">Insights from the studio.</h1>
      <ul className="space-y-4">
        {items.map((post) => (
          <li key={post.slug ?? post.title} className="rounded-2xl border border-ink-800 px-6 py-4">
            <Link href={post.slug ? `/blog/${post.slug}` : '#'} className="block">
              <p className="text-lg text-ink-100">{post.title}</p>
              <p className="text-sm text-ink-400">{post.excerpt ?? 'Long-form journal entry coming soon.'}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
