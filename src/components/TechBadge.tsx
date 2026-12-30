export default function TechBadge({ name }: { name: string }) {
  return (
    <span className="inline-block rounded border border-accent/40 bg-ink-800 px-2 py-0.5 font-mono text-xs text-signal/90">
      {name}
    </span>
  );
}
