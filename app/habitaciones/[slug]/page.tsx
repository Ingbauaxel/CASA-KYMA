import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { highlights, rooms } from "@/content/site";
import { HeroShell } from "@/components/layout/HeroShell";
import { HotelAmenities } from "@/components/sections/HotelAmenities";
import { Highlights } from "@/components/sections/Highlights";
import { FinalCta } from "@/components/sections/FinalCta";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { LinedHeading } from "@/components/ui/LinedHeading";
import { RoomCard } from "@/components/ui/RoomCard";
import { SplitBlock } from "@/components/ui/SplitBlock";
import { whatsappUrl } from "@/lib/whatsapp";

type Params = { slug: string };

export function generateStaticParams() {
  return rooms.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) return {};
  return { title: room.name, description: room.short, openGraph: { images: [room.image] } };
}

export default async function RoomPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const room = rooms.find((r) => r.slug === slug);
  if (!room) notFound();
  const others = rooms.filter((r) => r.slug !== room.slug).slice(0, 3);
  const book = whatsappUrl(`Hola, quiero reservar la ${room.name} en Hotel Kyma.`);

  return (
    <>
      <div aria-hidden className="h-1.5 bg-terracota-700" />
      <HeroShell image={room.image} alt={room.name} height="h-[78vh] min-h-[540px]" overlay="rgba(0,0,0,.35)" objectPosition="center">
        <div className="absolute inset-x-0 top-[62%] z-[5] px-6 text-center text-white">
          <h1 className="font-serif text-[clamp(40px,5vw,64px)] leading-[1.05]">{room.name}</h1>
          <p className="mt-2 text-[13px]">{room.heroSubtitle}</p>
          <div className="mt-6">
            <Button href={book} variant="outline-light" external={book.startsWith("http")}>Reservar</Button>
          </div>
        </div>
      </HeroShell>
      <main id="main">
        <SplitBlock
          id="detalle"
          headline={room.headline}
          text={room.description}
          features={[room.size, room.guests, room.bed, room.feature]}
          images={room.gallery}
          cta={{ label: "Reservar", href: book }}
        />
        <HotelAmenities id="comodidades-hab" title="Comodidades de la habitación" subtitle={`Servicios de la ${room.name}`} items={room.amenities} />
        <Highlights cards={[{ title: `Lo mejor de la ${room.name}`, items: room.highlights }, highlights.services]} />
        <section aria-labelledby="otras-title" className="py-16 md:py-24">
          <Container>
            <LinedHeading id="otras-title" title="Otras habitaciones" />
            <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-6">
              {others.map((r, i) => (
                <RoomCard key={r.slug} room={r} delay={i * 70} />
              ))}
            </div>
          </Container>
        </section>
        <FinalCta />
        <div className="h-16 md:h-24" />
      </main>
    </>
  );
}
