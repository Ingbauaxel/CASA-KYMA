const words = ["Hotel boutique", "Playa del Carmen", "Riviera Maya", "Descanso", "Cultura mexicana", "Caribe mexicano"];

/** Cinta terracota en movimiento continuo entre la portada y el contenido (inspirada en REF-C). */
export function Marquee() {
  const row = (
    <div className="flex shrink-0 items-center">
      {words.map((w) => (
        <span key={w} className="flex items-center">
          <span className="px-8 font-brand text-[22px] tracking-[0.12em] whitespace-nowrap uppercase md:text-[28px]">{w}</span>
          <span aria-hidden className="size-1.5 rotate-45 bg-crema/60" />
        </span>
      ))}
    </div>
  );
  return (
    <div aria-hidden className="mx-2 mt-2 overflow-hidden rounded-[14px] bg-terracota-700 py-4 text-crema md:mx-3 md:mt-3 md:rounded-[20px] md:py-5">
      <div className="marquee-track flex w-max">
        {row}
        {row}
      </div>
    </div>
  );
}
