import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-charcoal py-10 text-xs text-sand/70 section-divider">
      <div className="container flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="space-y-1">
          <p className="font-display text-lg text-cream">
            Urban Oasis Interiors
          </p>
          <p>Kitchen, bathroom, bedroom and full home interiors.</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <Link href="/services" className="hover:text-gold transition-colors">
            Services
          </Link>
          <Link href="/portfolio" className="hover:text-gold transition-colors">
            Portfolio
          </Link>
          <Link href="/contact" className="hover:text-gold transition-colors">
            Contact
          </Link>
          <Link
            href="/client-login"
            className="hover:text-gold transition-colors"
          >
            Client portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
