import type { ReactNode } from "react";
import { site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button, IconSquare } from "./Button";
import { Container } from "./Container";
import { FeatureList } from "./FeatureList";
import { FramedImage } from "./FramedImage";

type Props = {
  id: string;
  headline: [string, string];
  text: string;
  features: string[];
  images: { src: string; alt: string }[];
  reverse?: boolean;
  smallImage?: boolean;
  overlay?: string;
  cta?: { label: string; href: string };
  showPhone?: boolean;
  headingLevel?: "h2" | "h3";
  children?: ReactNode;
};

/** Bloque imagen + texto con lista de características (REF-B "Double Deluxe with Ocean View"). */
export function SplitBlock({
  id,
  headline,
  text,
  features,
  images,
  reverse,
  smallImage,
  overlay,
  cta = { label: "Reservar", href: whatsappUrl() },
  showPhone = true,
  headingLevel: H = "h2",
}: Props) {
  const imgCols = reverse
    ? smallImage ? "lg:col-start-8 lg:col-span-5" : "lg:col-start-7 lg:col-span-6"
    : smallImage ? "lg:col-start-1 lg:col-span-5" : "lg:col-start-1 lg:col-span-6";
  const txtCols = reverse ? "lg:col-start-1 lg:col-span-6" : "lg:col-start-7 lg:col-span-6";
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-x-[72px]">
          <div className={`px-3.5 lg:row-start-1 lg:px-0 ${imgCols}`}>
            <FramedImage images={images} overlay={overlay} label={`Galería: ${headline.join(" ")}`} />
          </div>
          <div className={`lg:row-start-1 ${txtCols}`}>
            <H id={`${id}-title`} className="reveal-lines font-serif text-[clamp(30px,3.2vw,40px)] leading-[1.2] text-ink">
              {headline.map((l) => (
                <span key={l}>
                  <span>{l}</span>
                </span>
              ))}
            </H>
            <p className="reveal mt-5 max-w-[52ch] text-[14px] leading-[1.85] text-muted">{text}</p>
            <div className="mt-7">
              <FeatureList items={features} />
            </div>
            <div className="reveal mt-6 flex flex-wrap items-center gap-5" style={{ "--reveal-delay": "250ms" } as React.CSSProperties}>
              {showPhone && (
                <>
                  <span className="flex items-center gap-3 text-[12px] text-text">
                    {site.contact.phone}
                    <IconSquare href={site.contact.phoneHref || whatsappUrl()} label="Llamar o escribir al hotel" />
                  </span>
                  <span aria-hidden className="h-8 w-px bg-line" />
                </>
              )}
              <Button href={cta.href} external={cta.href.startsWith("http")}>
                {cta.label}
              </Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
