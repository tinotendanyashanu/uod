import { getPostBySlug } from '@/lib/sanity';

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = 120;

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = slug ? await getPostBySlug(slug) : null;

  if (!post) {
    return (
      <article className="mx-auto max-w-3xl px-6 py-20 space-y-6">
        <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Journal entry</p>
        <h1 className="font-display text-4xl text-ink-50">{slug.replace(/-/g, ' ')}</h1>
        <p className="text-ink-300">
          Blog content will be sourced from Sanity. Populate the CMS to replace this placeholder.
        </p>
      </article>
    );
  }

  return (
    <article className="mx-auto max-w-3xl px-6 py-20 space-y-6">
      <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Journal entry</p>
      <h1 className="font-display text-4xl text-ink-50">{post.title}</h1>
      <p className="text-sm text-ink-400">Published {post.publishedAt ? new Date(post.publishedAt).toLocaleDateString() : '—'}</p>
      <p className="text-ink-300">{post.excerpt ?? 'Body content coming soon.'}</p>
    </article>
  );
}
