"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { nav } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";
import { Button } from "@/components/ui/Button";
import { Monogram } from "@/components/ui/Logo";
import { MobileMenu } from "./MobileMenu";

/** Header fijo que aparece al pasar el hero (estilo REF-C: franja terracota, enlaces repartidos). */
export function StickyHeader() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const cta = whatsappUrl();
  return (
    <div
      data-sticky
      aria-hidden={!show}
      inert={!show}
      className={`fixed inset-x-0 top-0 z-50 bg-terracota-700 text-crema transition-transform duration-300 ${show ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="mx-auto flex h-[60px] max-w-[1280px] items-center gap-10 px-5 md:px-8">
        <Link href="/" aria-label="Hotel Kyma, inicio" className="shrink-0">
          <Monogram />
        </Link>
        <nav aria-label="Secundaria" className="hidden flex-1 md:block">
          <ul className="flex items-center justify-between">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-[10px] font-medium tracking-[0.25em] uppercase transition-opacity hover:opacity-70 lg:text-[11px]">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="ml-auto flex items-center gap-2 md:ml-0">
          <Button href={cta} variant="pill-crema" external={cta.startsWith("http")}>
            Reservar
          </Button>
          <MobileMenu buttonClassName="flex size-11 items-center justify-center text-crema md:hidden" />
        </div>
      </div>
    </div>
  );
}
