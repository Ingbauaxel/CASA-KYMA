import type { MetadataRoute } from "next";
import { rooms } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://hotelplayadelcarmencasakyma.com";
  return [{ url: base }, ...rooms.map((r) => ({ url: `${base}/habitaciones/${r.slug}` }))];
}
