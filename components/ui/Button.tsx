import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";

type Variant = "terracota" | "outline-light" | "outline-dark" | "pill-glass" | "pill-dark" | "pill-crema";

const base =
  "group inline-flex items-center justify-center gap-2 font-sans font-semibold whitespace-nowrap transition-[background-color,color,border-color,transform] duration-200 active:translate-y-px disabled:pointer-events-none disabled:opacity-45";

const variants: Record<Variant, string> = {
  terracota:
    "h-10 rounded-btn bg-terracota px-6 text-[11px] uppercase tracking-[0.08em] text-white hover:bg-terracota-700",
  "outline-light":
    "h-9 rounded-btn border border-white px-7 text-[11px] uppercase tracking-[0.08em] text-white hover:bg-white hover:text-ink focus-visible:outline-white",
  "outline-dark":
    "h-10 rounded-btn border border-ink px-6 text-[11px] uppercase tracking-[0.08em] text-ink hover:bg-ink hover:text-white",
  "pill-glass":
    "h-[38px] rounded-full border border-white/45 bg-white/12 px-[22px] text-[13px] font-medium text-white backdrop-blur-sm hover:bg-white hover:text-ink focus-visible:outline-white",
  "pill-dark":
    "h-[34px] rounded-full bg-pill-dark px-4 text-[12px] font-medium text-white hover:bg-black focus-visible:outline-white",
  "pill-crema":
    "h-9 rounded-full border border-crema/70 px-5 text-[10px] uppercase tracking-[0.2em] text-crema hover:bg-crema hover:text-terracota-700 focus-visible:outline-crema",
};

type Props = {
  href: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  arrow?: boolean;
  external?: boolean;
};

export function Button({ href, variant = "terracota", children, className = "", arrow, external }: Props) {
  const cls = `${base} ${variants[variant]} ${className}`;
  const content = (
    <>
      {children}
      {arrow && <ArrowRight aria-hidden className="size-3.5 transition-transform duration-200 group-hover:translate-x-1" strokeWidth={1.75} />}
    </>
  );
  if (external)
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {content}
      </a>
    );
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  );
}

export function IconSquare({ href, label }: { href: string; label: string }) {
  return (
    <Link
      href={href}
      aria-label={label}
      className="inline-flex size-7 items-center justify-center bg-terracota text-white transition-colors hover:bg-terracota-700"
    >
      <ArrowRight className="size-3.5" strokeWidth={1.75} aria-hidden />
    </Link>
  );
}
