import type { ReactNode } from "react";
import { NotchedBorder } from "./NotchedBorder";

type Props = {
  title?: string;
  subtitle?: string;
  titleId?: string;
  children: ReactNode;
  className?: string;
  as?: "h2" | "h3";
};

/** Contenedor con marco de esquinas cóncavas; el título corta la línea superior (REF-B "Room Facilities"). */
export function NotchedFrame({ title, subtitle, titleId, children, className = "", as: Tag = "h2" }: Props) {
  return (
    <div className={`relative ${className}`}>
      <NotchedBorder radius={20} className="max-md:hidden" />
      <NotchedBorder radius={14} className="md:hidden" />
      {title && (
        <div className="relative -mt-[0.62em] flex flex-col items-center text-center">
          <Tag id={titleId} className="bg-bg px-6 font-serif text-[clamp(26px,3vw,38px)] leading-none text-ink">
            {title}
          </Tag>
          {subtitle && <p className="mt-2 bg-bg px-4 text-[11px] font-medium text-terracota">{subtitle}</p>}
        </div>
      )}
      <div className="relative">{children}</div>
    </div>
  );
}
