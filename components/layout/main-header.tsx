'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

import { SiteLogo } from './site-logo';

const LINKS = [
  { href: '/about', label: 'Studio' },
  { href: '/services', label: 'Services' },
  { href: '/portfolio', label: 'Portfolio' },
  { href: '/blog', label: 'Journal' },
  { href: '/quote', label: 'Quote' },
];

export function MainHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => (pathname === href ? 'text-ink-50' : 'text-ink-300');

  return (
    <header className="sticky top-0 z-50 border-b border-ink-900/70 bg-ink-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <SiteLogo />

        <nav className="hidden gap-6 text-sm md:flex" aria-label="Main">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${isActive(link.href)} hover:text-ink-50`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/client-portal/dashboard"
            className="hidden rounded-full border border-ink-800 px-4 py-2 text-xs uppercase tracking-[0.3em] text-ink-200 md:inline-flex"
          >
            Client login
          </Link>

          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink-800 text-xs text-ink-200 md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? '×' : '☰'}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-ink-900/70 bg-ink-950 px-6 py-3 text-sm text-ink-300 md:hidden" aria-label="Mobile">
          <ul className="flex flex-col gap-2">
            {LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`${isActive(link.href)} block py-1 hover:text-ink-50`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/client-portal/dashboard"
                className="block py-1 text-ink-200 hover:text-ink-50"
                onClick={() => setOpen(false)}
              >
                Client login
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
