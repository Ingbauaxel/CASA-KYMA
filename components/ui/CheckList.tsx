import { Check } from "lucide-react";

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="stagger grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
      {items.map((it) => (
        <li key={it} className="flex items-center gap-2.5 text-[12px] text-text">
          <span aria-hidden className="flex size-3.5 shrink-0 items-center justify-center rounded-full bg-terracota">
            <Check className="size-2.5 text-white" strokeWidth={3} />
          </span>
          {it}
        </li>
      ))}
    </ul>
  );
}
