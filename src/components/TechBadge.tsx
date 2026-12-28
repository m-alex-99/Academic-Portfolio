export default function TechBadge({ name }: { name: string }) {
  return (
    <span className="inline-block rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
      {name}
    </span>
  );
}
