import type { Metadata } from "next";
import { Manrope, Marcellus, Playfair_Display } from "next/font/google";
import { site } from "@/content/site";
import { StickyHeader } from "@/components/layout/StickyHeader";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFab } from "@/components/layout/WhatsAppFab";
import { RevealRoot } from "@/components/ui/RevealRoot";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400"], variable: "--font-playfair", display: "swap" });
const marcellus = Marcellus({ subsets: ["latin"], weight: "400", variable: "--font-marcellus", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://hotelplayadelcarmencasakyma.com"), // TODO: dominio final
  title: { default: "Hotel Kyma · Hotel boutique en Playa del Carmen", template: "%s · Hotel Kyma" },
  description:
    "Hotel boutique cerca de la playa en Playa del Carmen. Descanso, cultura mexicana y un servicio cercano para familias, parejas y viajeros de negocios.",
  openGraph: { images: ["/images/fachada.jpg"], locale: "es_MX", type: "website", siteName: "Hotel Kyma" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Hotel",
  name: site.name,
  description: site.tagline,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    addressCountry: "MX",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-MX" className={`${manrope.variable} ${playfair.variable} ${marcellus.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:bg-white focus:px-4 focus:py-2">
          Saltar al contenido
        </a>
        <StickyHeader />
        {children}
        <Footer />
        <WhatsAppFab />
        <RevealRoot />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
