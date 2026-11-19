import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { CalendarDays } from "lucide-react";
import { nav } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { MobileMenu } from "./MobileMenu";

type Props = {
  image?: string;
  alt?: string;
  background?: string;
  height?: string;
  overlay?: string;
  objectPosition?: string;
  imageClassName?: string;
  /** "tab": pestaña blanca centrada (REF-A). "plain": barra sobre la imagen (opción B). */
  navStyle?: "tab" | "plain";
  children: ReactNode;
};

/** Hero en tarjeta redondeada con pestaña de navegación (REF-A). */
export function HeroShell({
  image,
  alt,
  height = "h-[calc(100svh-16px)] min-h-[620px] md:h-[calc(100svh-24px)]",
  overlay = "linear-gradient(180deg, rgba(0,0,0,.18) 0%, rgba(0,0,0,0) 30%, rgba(0,0,0,0) 55%, rgba(0,0,0,.45) 100%)",
  objectPosition = "center 60%",
  imageClassName,
  background,
  navStyle = "tab",
  children,
}: Props) {
  const cta = whatsappUrl();
  return (
    <div className="p-2 md:p-3">
      <header className={`relative overflow-hidden rounded-[20px] md:rounded-hero ${height}`} style={background ? { background } : undefined}>
        {image && <Image src={image} alt={alt ?? ""} fill priority sizes="100vw" className={imageClassName ?? "object-cover"} style={imageClassName ? undefined : { objectPosition }} />}
        {overlay !== "transparent" && <div aria-hidden className="absolute inset-0" style={{ background: overlay }} />}

{navStyle === "tab" ? (
<>
        {/* Pestaña de navegación */}
        <div className="nav-tab absolute top-0 left-1/2 z-10 flex h-[52px] -translate-x-1/2 items-center justify-center rounded-b-[20px] bg-bg px-8 [--r-hero:20px] md:h-16 md:w-[60%] md:rounded-b-hero md:[--r-hero:28px] lg:w-[42%] lg:min-w-[520px]">
          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex items-center gap-5 lg:gap-8">
              {nav.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-[11px] font-semibold tracking-[0.06em] text-ink uppercase underline-offset-[6px] transition-colors hover:text-terracota hover:underline lg:text-[12px]"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <MobileMenu buttonClassName="flex size-11 items-center justify-center text-ink md:hidden" />
        </div>

</>
) : null}
{navStyle === "plain" ? (
<>
        {/* Barra de navegación sobre la imagen (opción B) */}
        <nav aria-label="Principal" className="absolute top-0 left-1/2 z-10 hidden h-[72px] -translate-x-1/2 items-center md:flex">
          <ul className="flex items-center gap-8 lg:gap-11">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[13px] font-medium text-white/90 underline-offset-[6px] transition-colors hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="absolute top-3 left-1/2 z-10 -translate-x-1/2 md:hidden">
          <MobileMenu buttonClassName="flex size-11 items-center justify-center rounded-full border border-white/40 bg-white/10 text-white backdrop-blur-sm" />
        </div>

</>
) : null}
        {/* Logo */}
        <Link href="/" className="absolute top-3.5 left-5 z-10 text-white md:top-[18px] md:left-12">
          <Logo className="max-md:[&_svg]:size-6 max-md:[&>span:nth-child(2)]:text-[15px] max-md:[&>span:nth-child(2)]:tracking-[0.2em] max-md:gap-2" />
        </Link>

        {/* CTA */}
        <div className="absolute top-3 right-4 z-10 md:top-[13px] md:right-12">
          <Button href={cta} variant="pill-glass" external={cta.startsWith("http")} className="max-md:hidden">
            Reservar estancia
          </Button>
          <a
            href={cta}
            aria-label="Reservar estancia"
            className="flex size-10 items-center justify-center rounded-full border border-white/45 bg-white/12 text-white backdrop-blur-sm md:hidden"
          >
            <CalendarDays className="size-[18px]" strokeWidth={1.5} />
          </a>
        </div>

        {children}
      </header>
    </div>
  );
}
