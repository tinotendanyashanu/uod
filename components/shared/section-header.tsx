type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
};

export function SectionHeader({ eyebrow, title, description, align = 'left' }: SectionHeaderProps) {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div className={`space-y-3 ${alignment} max-w-3xl`}>
      <p className="text-sm uppercase tracking-[0.4em] text-brand-400">{eyebrow}</p>
      <h2 className="font-display text-3xl text-ink-50">{title}</h2>
      {description && <p className="text-ink-300">{description}</p>}
    </div>
  );
}
