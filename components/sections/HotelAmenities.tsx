import type { Amenity } from "@/content/site";
import { AmenityItem } from "@/components/ui/AmenityItem";
import { Container } from "@/components/ui/Container";
import { NotchedFrame } from "@/components/ui/NotchedFrame";

export function HotelAmenities({ title, subtitle, items, id = "comodidades" }: { title: string; subtitle: string; items: Amenity[]; id?: string }) {
  return (
    <section aria-labelledby={`${id}-title`} className="py-16 md:py-24">
      <Container>
        <NotchedFrame title={title} subtitle={subtitle} titleId={`${id}-title`} className="reveal-group">
          <ul className="stagger grid grid-cols-2 gap-x-4 gap-y-10 px-5 pt-12 pb-12 md:grid-cols-3 md:px-12 md:pt-14 md:pb-14 lg:grid-cols-4">
            {items.map((a) => (
              <AmenityItem key={a.label} icon={a.icon} label={a.label} />
            ))}
          </ul>
        </NotchedFrame>
      </Container>
    </section>
  );
}
