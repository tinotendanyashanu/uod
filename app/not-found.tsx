import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-ink-950 px-6 py-20">
      <div className="mx-auto max-w-xl space-y-6 text-center">
        <p className="text-sm uppercase tracking-[0.4em] text-brand-400">404</p>
        <h1 className="font-display text-4xl text-ink-50">This page has moved or no longer exists.</h1>
        <p className="text-sm text-ink-300">
          Start again from the studio homepage or jump straight to our portfolio and quote request. If you typed the
          address, please check the spelling.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 text-sm">
          <Link href="/" className="rounded-full bg-brand-500 px-6 py-3 text-ink-50 hover:bg-brand-400">
            Back to homepage
          </Link>
          <Link href="/portfolio" className="rounded-full border border-ink-700 px-6 py-3 text-ink-100 hover:bg-ink-900">
            View portfolio
          </Link>
          <Link href="/quote" className="rounded-full border border-ink-700 px-6 py-3 text-ink-100 hover:bg-ink-900">
            Request a quote
          </Link>
        </div>
      </div>
    </section>
  );
}
