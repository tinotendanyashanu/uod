import Link from 'next/link';

const PRIMARY_LINKS = [
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

const SECONDARY_LINKS = [
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Inspiration', href: '/inspiration' },
  { label: 'Resources', href: '/resources' },
  { label: 'Press', href: '/press' },
  { label: 'Privacy', href: '/legal/privacy' },
  { label: 'Terms', href: '/legal/terms' },
  { label: 'Cookies', href: '/legal/cookies' },
];

export function MainFooter() {
  return (
    <footer className="border-t border-ink-900/70 bg-ink-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-10 md:flex-row md:items-start md:justify-between">
        <div className="space-y-1">
          <p className="font-display text-lg tracking-[0.4em] text-ink-50">Urban Oasis Interiors</p>
          <p className="text-sm text-ink-400">Luxury interior architecture studio · Harare</p>
        </div>
        <div className="flex flex-1 flex-wrap gap-6 text-sm text-ink-300">
          <nav aria-label="Primary footer">
            <ul className="flex flex-wrap gap-4">
              {PRIMARY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-ink-50">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Secondary footer">
            <ul className="flex flex-wrap gap-4">
              {SECONDARY_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-ink-50">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
      <div className="border-t border-ink-900/70 py-4 text-center text-xs text-ink-500">
        © {new Date().getFullYear()} Urban Oasis Interiors. All rights reserved.
      </div>
    </footer>
  );
}
