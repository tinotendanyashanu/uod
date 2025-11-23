export const revalidate = 86400;

export default function PrivacyPage() {
  return (
    <section className="bg-ink-950 py-20">
      <div className="mx-auto max-w-4xl space-y-6 px-6">
        <header className="space-y-3">
          <p className="text-sm uppercase tracking-[0.4em] text-brand-400">Legal</p>
          <h1 className="font-display text-4xl text-ink-50">Privacy Policy</h1>
          <p className="text-sm text-ink-400">
            How Urban Oasis Interiors collects, uses, and protects your information.
          </p>
        </header>

        <div className="space-y-4 text-sm leading-relaxed text-ink-300">
          <p>
            We collect the details you provide via quote requests, contact forms, and the client portal—such as your name,
            contact information, project address, and design preferences. This data is used only to respond to enquiries,
            deliver design services, and improve our studio operations.
          </p>
          <p>
            Our website also uses analytics tools to understand how visitors use the site. These tools rely on cookies and
            similar technologies. You can disable cookies in your browser at any time.
          </p>
          <p>
            We do not sell your personal information. We only share data with service providers who help us run the
            platform—such as hosting, email, and analytics partners—and only to the extent required to provide their
            services.
          </p>
          <p>
            To request access to, correction of, or deletion of your data, please email
            <span className="text-ink-100"> privacy@urbanoasis.studio</span>.
          </p>
        </div>
      </div>
    </section>
  );
}
