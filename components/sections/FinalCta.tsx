import Image from "next/image";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";

export function FinalCta() {
  const wa = whatsappUrl();
  return (
    <section aria-labelledby="cta-title" className="p-2 md:p-3">
      <div className="relative flex h-[60vh] min-h-[420px] items-center justify-center overflow-hidden rounded-[20px] md:rounded-hero">
        <Image src="/images/habitacion-plantas.jpg" alt="" fill sizes="100vw" data-parallax="0.18" className="scale-[1.2] object-cover" />
        <div aria-hidden className="absolute inset-0 bg-black/40" />
        <div className="reveal relative px-6 text-center text-white">
          <h2 id="cta-title" className="font-serif text-[clamp(36px,5vw,64px)] leading-[1.05]">Tu descanso empieza aquí</h2>
          <p className="mt-3 text-[13px]">Escríbenos y te ayudamos a planear tu estancia en Playa del Carmen.</p>
          <div className="mt-7">
            <Button href={wa} variant="outline-light" external={wa.startsWith("http")}>Reservar estancia</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
