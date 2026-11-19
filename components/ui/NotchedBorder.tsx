/**
 * Dibuja un marco de 1px con las 4 esquinas recortadas en cuarto de círculo cóncavo (REF-B).
 * Se compone de 4 líneas + 4 arcos, así funciona sobre cualquier fondo (también sobre fotos).
 */
type Props = { radius?: number; inset?: number; color?: string; className?: string };

export function NotchedBorder({ radius = 20, inset = 0, color = "var(--line)", className = "" }: Props) {
  const r = radius;
  const line = { background: color } as const;
  const corners = [
    { pos: { top: 0, left: 0 }, circle: { top: -r, left: -r } },
    { pos: { top: 0, right: 0 }, circle: { top: -r, right: -r } },
    { pos: { bottom: 0, left: 0 }, circle: { bottom: -r, left: -r } },
    { pos: { bottom: 0, right: 0 }, circle: { bottom: -r, right: -r } },
  ];
  return (
    <div aria-hidden className={`draw pointer-events-none absolute ${className}`} style={{ inset }}>
      <span className="absolute h-px" style={{ ...line, top: 0, left: r, right: r }} />
      <span className="absolute h-px" style={{ ...line, bottom: 0, left: r, right: r }} />
      <span className="absolute w-px" style={{ ...line, left: 0, top: r, bottom: r }} />
      <span className="absolute w-px" style={{ ...line, right: 0, top: r, bottom: r }} />
      {corners.map((c, i) => (
        <span key={i} className="absolute overflow-hidden" style={{ ...c.pos, width: r + 1, height: r + 1 }}>
          <span
            className="absolute rounded-full"
            style={{ ...c.circle, width: 2 * r + 2, height: 2 * r + 2, border: `1px solid ${color}` }}
          />
        </span>
      ))}
    </div>
  );
}
