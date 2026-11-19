export function LinedHeading({ title, subtitle, id }: { title: string; subtitle?: string; id?: string }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="flex w-full items-center justify-center gap-6">
        <span aria-hidden className="grow-x from-right h-px w-[min(140px,14vw)] bg-line" />
        <h2 id={id} className="font-serif text-[clamp(28px,3.2vw,40px)] leading-tight text-ink">
          {title}
        </h2>
        <span aria-hidden className="grow-x from-left h-px w-[min(140px,14vw)] bg-line" />
      </div>
      {subtitle && <p className="mt-2 text-[11px] font-medium text-terracota">{subtitle}</p>}
    </div>
  );
}
