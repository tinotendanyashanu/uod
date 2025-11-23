import Link from 'next/link';
import { ComponentProps } from 'react';

const baseClasses = 'inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-colors';

export function PrimaryButton(props: ComponentProps<typeof Link>) {
  return <Link {...props} className={`${baseClasses} bg-brand-500 text-white hover:bg-brand-400`} />;
}

export function SecondaryButton(props: ComponentProps<typeof Link>) {
  return <Link {...props} className={`${baseClasses} border border-ink-700 text-ink-100 hover:bg-ink-900`} />;
}
