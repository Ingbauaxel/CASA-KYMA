import { location, site } from "@/content/site";
import { mapsEmbedUrl, mapsUrl, whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FeatureList } from "@/components/ui/FeatureList";
import { LinedHeading } from "@/components/ui/LinedHeading";
import { NotchedBorder } from "@/components/ui/NotchedBorder";

export function Location() {
  const wa = whatsappUrl();
  return (
    <section id="ubicacion" aria-labelledby="ubicacion-title" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <div className="reveal">
          <LinedHeading id="ubicacion-title" title="Ubicación" subtitle="En el corazón de Playa del Carmen" />
        </div>
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-[72px]">
          <div className="reveal">
            <address className="text-[16px] leading-relaxed font-medium text-ink not-italic">
              {site.address.line1}
              <br />
              {site.address.line2}
              <br />
              {site.address.city}, {site.address.region}, {site.address.country}
            </address>
            <div className="mt-7">
              <FeatureList items={location.nearby} />
            </div>
            <div className="mt-7 flex flex-wrap gap-4">
              <Button href={mapsUrl} external>Cómo llegar</Button>
              <Button href={wa} variant="outline-dark" external={wa.startsWith("http")}>WhatsApp</Button>
            </div>
          </div>
          <div className="reveal relative p-3.5">
            <NotchedBorder radius={20} />
            <iframe
              title="Mapa de ubicación del Hotel Kyma"
              src={mapsEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="aspect-[4/3] w-full border-0 grayscale-[.4]"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
