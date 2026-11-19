import { AirVent, Bath, BedDouble, Droplets, Fan, Shirt, ShowerHead, Sun, Tv, type LucideIcon } from "lucide-react";
import { Tri } from "./FeatureList";

const icons: Record<string, LucideIcon> = { AirVent, Bath, BedDouble, Droplets, Fan, Shirt, ShowerHead, Sun, Tv };

export function AmenityItem({ icon, label }: { icon: string; label: string }) {
  const Icon = icons[icon] ?? Sun;
  return (
    <li className="flex flex-col items-center text-center">
      <span className="amenity-icon relative">
        <Icon aria-hidden className="size-10 text-ink" strokeWidth={1.1} />
        <span aria-hidden className="absolute -right-1 -bottom-1 size-2.5 rounded-full bg-parota/70" />
      </span>
      <span className="mt-4 flex items-center gap-2 text-[12px] text-text">
        <Tri />
        {label}
      </span>
      <span aria-hidden className="grow-x mt-4 h-px w-[70%] bg-line" />
    </li>
  );
}
