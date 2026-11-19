import { highlights, hotelAmenities, intro, restaurant, rooftop } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Marquee } from "@/components/sections/Marquee";
import { Rooms } from "@/components/sections/Rooms";
import { HotelAmenities } from "@/components/sections/HotelAmenities";
import { Highlights } from "@/components/sections/Highlights";
import { Location } from "@/components/sections/Location";
import { BrandInterlude } from "@/components/sections/BrandInterlude";
import { FinalCta } from "@/components/sections/FinalCta";
import { SplitBlock } from "@/components/ui/SplitBlock";

export function HomeSections() {
  return (
    <>
      <Marquee />
      <main id="main">
        <SplitBlock id="nosotros" headline={intro.headline as [string, string]} text={intro.text} features={intro.features} images={intro.gallery} />
        <Rooms />
        <HotelAmenities title="Comodidades" subtitle="En nuestras habitaciones" items={hotelAmenities} />
        <SplitBlock
          id="restaurante"
          reverse
          headline={restaurant.headline as [string, string]}
          text={restaurant.text}
          features={restaurant.features}
          images={restaurant.gallery}
          showPhone={false}
          cta={{ label: "Reservar mesa", href: whatsappUrl("Hola, quiero reservar una mesa en el restaurante de Hotel Kyma.") }}
        />
        <SplitBlock
          id="rooftop"
          smallImage
          headline={rooftop.headline as [string, string]}
          text={rooftop.text}
          features={rooftop.features}
          images={rooftop.gallery}
          overlay="rgba(20,24,40,.15)"
          showPhone={false}
        />
        <Highlights cards={[highlights.audiences, highlights.services]} />
        <Location />
        <BrandInterlude />
        <div className="py-2 md:py-3" />
        <FinalCta />
        <div className="h-16 md:h-24" />
      </main>
    </>
  );
}
