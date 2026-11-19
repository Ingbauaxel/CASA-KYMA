import { site } from "@/content/site";

/** Construye un enlace de WhatsApp con mensaje prellenado. Si aún no hay número (TODO), devuelve "#ubicacion". */
export function whatsappUrl(message = "Hola, me gustaría información para reservar en Hotel Kyma.") {
  if (!site.contact.whatsapp) return "/#ubicacion";
  return `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address.mapsQuery)}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(site.address.mapsQuery)}&output=embed`;
