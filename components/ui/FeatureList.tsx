export function Tri() {
  return <span aria-hidden className="inline-block size-0 shrink-0 border-y-[3.5px] border-l-[6px] border-y-transparent border-l-ink" />;
}

/** Lista 2 columnas con ▸ y divisores de 1px (REF-B). */
export function FeatureList({ items }: { items: string[] }) {
  return (
    <ul className="stagger grid grid-cols-1 border-t border-line sm:grid-cols-2">
      {items.map((it) => (
        <li key={it} className="flex h-11 items-center gap-3 border-b border-line text-[12px] text-text">
          <Tri />
          {it}
        </li>
      ))}
    </ul>
  );
}
