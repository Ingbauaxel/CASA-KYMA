import Image from "next/image";
import { Logo } from "@/components/ui/Logo";

/** Sección de marca (REF-C): foto de detalle monocroma terracota con el wordmark centrado. */
export function BrandInterlude() {
  return (
    <section aria-label="Hotel Kyma" className="relative h-[55vh] min-h-[380px] overflow-hidden md:h-[70vh]">
      {/* TODO: reemplazar por una foto de detalle dedicada (textil, madera, barro) en alta resolución */}
      <Image
        src="/images/habitacion-balcon.jpg"
        alt=""
        fill
        sizes="100vw"
        data-parallax="0.25"
        className="scale-[1.75] object-cover"
        style={{ objectPosition: "72% 62%" }}
      />
      <div aria-hidden className="absolute inset-0 bg-terracota/70 mix-blend-multiply" />
      <div aria-hidden className="absolute inset-0 bg-terracota-700/30" />
      <div className="relative flex h-full items-center justify-center text-crema">
        <Logo variant="stacked" className="brand-spread" />
      </div>
    </section>
  );
}
