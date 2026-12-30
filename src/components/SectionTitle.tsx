export default function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="mb-5 flex items-center gap-3 font-mono text-sm uppercase tracking-widest text-slate-400">
      <span className="text-accent">//</span>
      {children}
      <span className="h-px flex-1 bg-ink-700" />
    </h2>
  );
}
