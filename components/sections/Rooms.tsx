import { rooms } from "@/content/site";
import { Container } from "@/components/ui/Container";
import { LinedHeading } from "@/components/ui/LinedHeading";
import { RoomCard } from "@/components/ui/RoomCard";

export function Rooms() {
  return (
    <section id="habitaciones" aria-labelledby="habitaciones-title" className="scroll-mt-20 py-16 md:py-24">
      <Container>
        <div className="reveal">
          <LinedHeading id="habitaciones-title" title="Nuestras habitaciones" subtitle="Espacios pensados para descansar" />
        </div>
        <div className="-mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-2 md:gap-x-6 md:gap-y-14 md:overflow-visible md:px-0 lg:grid-cols-6">
          {rooms.map((r, i) => (
            <div
              key={r.slug}
              className={`w-[82vw] shrink-0 snap-start md:w-auto lg:col-span-2 ${i === 3 ? "lg:col-start-2" : ""}`}
            >
              <RoomCard room={r} delay={(i % 3) * 70} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
