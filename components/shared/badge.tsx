type BadgeProps = {
  children: string;
};

export function Badge({ children }: BadgeProps) {
  return (
    <span className="inline-flex items-center rounded-full border border-ink-700 px-3 py-1 text-xs uppercase tracking-[0.3em] text-ink-200">
      {children}
    </span>
  );
}
