export const revalidate = 86400;

export default function CookiesPage() {
  return (
    <section className="bg-ink-950 py-20">
      <div className="mx-auto max-w-4xl space-y-6 px-6">
        <header className="space-y-3">
          <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Legal</p>
          <h1 className="font-display text-4xl text-ink-50">Cookie Policy</h1>
        </header>

        <div className="space-y-4 text-sm leading-relaxed text-ink-300">
          <p>
            We use cookies and similar technologies to keep the site secure, remember your preferences, and understand how
            visitors use our content.
          </p>
          <p>
            Some cookies are essential—for example, those used to keep you signed in to the client portal. Others are
            optional analytics and marketing cookies.
          </p>
          <p>
            You can control cookies through your browser settings. Blocking some types of cookies may impact your
            experience of the site and the client portal.
          </p>
        </div>
      </div>
    </section>
  );
}
