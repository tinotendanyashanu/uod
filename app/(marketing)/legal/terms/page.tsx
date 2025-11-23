export const revalidate = 86400;

export default function TermsPage() {
  return (
    <section className="bg-ink-950 py-20">
      <div className="mx-auto max-w-4xl space-y-6 px-6">
        <header className="space-y-3">
          <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Legal</p>
          <h1 className="font-display text-4xl text-ink-50">Terms &amp; Conditions</h1>
        </header>

        <div className="space-y-4 text-sm leading-relaxed text-ink-300">
          <p>
            Urban Oasis Interiors provides interior design and related consulting services. All proposals, drawings, and
            specifications remain our intellectual property unless otherwise agreed in writing.
          </p>
          <p>
            Timelines and budgets presented in proposals are estimates and may change due to site conditions, supplier
            availability, and client-driven variations. We will communicate material changes and seek written approval
            before proceeding.
          </p>
          <p>
            By using this website and our client portal, you agree not to misuse the platform, attempt to gain unauthorised
            access, or interfere with its operation.
          </p>
        </div>
      </div>
    </section>
  );
}
