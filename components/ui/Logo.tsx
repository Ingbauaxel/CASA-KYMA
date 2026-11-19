/** Logotipo provisional de Kyma (reemplazar por SVG final). Monograma de 4 celdas inspirado en arcos y grecas. */
export function Monogram({ className = "size-7", color = "currentColor" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 28 28" className={className} aria-hidden fill="none">
      <rect x="0.5" y="0.5" width="27" height="27" stroke={color} />
      <path d="M3 13V8a5 5 0 0 1 10 0v5" stroke={color} />
      <path d="M15 3h10v10H15z" stroke={color} />
      <path d="M18 6h4v4h-4z" fill={color} />
      <path d="M3 15h10v10H3z" stroke={color} />
      <path d="M3 25L13 15" stroke={color} />
      <path d="M15 25v-5a5 5 0 0 1 10 0v5" fill={color} />
    </svg>
  );
}

export function Logo({ variant = "horizontal", className = "" }: { variant?: "horizontal" | "stacked"; className?: string }) {
  if (variant === "stacked")
    return (
      <div className={`flex flex-col items-center text-center ${className}`}>
        <span className="font-brand text-[clamp(56px,8vw,110px)] leading-none tracking-[0.08em]">KYMA</span>
        <span className="mt-3 text-[10px] tracking-[0.3em] md:text-[11px]">HOTEL BOUTIQUE</span>
        <span className="mt-1 text-[10px] tracking-[0.3em] md:text-[11px]">PLAYA DEL CARMEN</span>
      </div>
    );
  return (
    <span className={`inline-flex items-center gap-3 ${className}`}>
      <Monogram />
      <span className="font-brand text-[22px] leading-none tracking-[0.28em]">KYMA</span>
      <span className="sr-only">Hotel Kyma, inicio</span>
    </span>
  );
}
