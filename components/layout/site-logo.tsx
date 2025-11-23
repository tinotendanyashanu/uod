import Link from 'next/link';

export function SiteLogo() {
  return (
    <Link href="/" className="font-display text-xl tracking-[0.4em] text-ink-50">
      URBAN
      <span className="text-brand-400 ml-1">OASIS</span>
    </Link>
  );
}
