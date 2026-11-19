import Image from "next/image";
import { hero } from "@/content/site";
import { HeroShell } from "@/components/layout/HeroShell";
import { Button } from "@/components/ui/Button";

// Cielo del render extendido a todo el hero (colores medidos de la foto) y oscurecido abajo.
const sky =
  "linear-gradient(180deg, #0a1c3b 0%, #102b51 15%, #1d3f6b 30%, #426795 45%, #738cac 60%, #5d6a7c 78%, #26282e 100%)";

// El recorte del edificio va por encima del nombre, así el nombre queda "detrás" del edificio.
// En escritorio se muestra el edificio completo a ~su resolución nativa y los bordes se funden con el cielo.
const box =
  "pointer-events-none absolute inset-x-0 bottom-0 aspect-[1244/1648] md:inset-x-auto md:top-0 md:left-[33%] md:[mask-image:linear-gradient(90deg,transparent_0%,#000_14%,#000_86%,transparent_100%)]";

export function HomeHero() {
  return (
    <HeroShell background={sky}>
      <h1 className="absolute top-[10%] left-1/2 z-[5] -translate-x-1/2 md:top-[12%] md:left-[7%] md:translate-x-0">
        <span className="sr-only">{hero.titleSr}</span>
        <span aria-hidden data-hero-fade className="line-mask">
          <span
            className="font-sans text-[clamp(116px,27vw,420px)] leading-[0.8] font-medium tracking-[-0.045em] text-white uppercase"
            style={{ "--d": "150ms" } as React.CSSProperties}
          >
            {hero.title}
          </span>
        </span>
      </h1>

      {/* Edificio recortado (sin cielo) por encima del nombre; el cielo es el degradado del hero */}
      <div data-parallax="0.12" className={`${box} z-[6]`}>
        <Image src={hero.cutout} alt={hero.imageAlt} fill priority sizes="(min-width: 768px) 60vw, 160vw" className="object-cover" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 z-[7] bg-[linear-gradient(180deg,transparent_60%,rgba(0,0,0,.45)_100%)] md:bg-[linear-gradient(180deg,transparent_55%,rgba(0,0,0,.45)_100%)]" />

      <p className="absolute top-[27%] left-5 md:top-auto z-[8] max-w-[34ch] text-[15px] leading-[1.35] text-white md:bottom-14 md:left-16 md:text-[16px]">
        {hero.textLines.map((l) => (
          <span key={l} className="block">{l}</span>
        ))}
      </p>

      <div data-parallax="-0.1" className="fade-scale absolute right-4 bottom-5 z-[8] h-[150px] w-[140px] md:right-12 md:bottom-10 md:h-[210px] md:w-[200px]">
        <div className="group relative size-full overflow-hidden rounded-thumb border-[5px] border-white shadow-[0_18px_40px_-16px_rgba(0,0,0,.35)]">
          <Image src={hero.thumb} alt={hero.thumbAlt} fill sizes="200px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-x-0 bottom-2.5 flex justify-center">
            <Button href="/#habitaciones" variant="pill-dark" className="max-md:h-8 max-md:px-3 max-md:text-[11px]">
              Ver habitaciones
            </Button>
          </div>
        </div>
      </div>
    </HeroShell>
  );
}
