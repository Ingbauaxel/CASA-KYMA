"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { initScrollFx } from "@/lib/scrollFx";

/** Activa las animaciones de scroll en cada página (se reinicia al cambiar de ruta). */
export function RevealRoot() {
  const pathname = usePathname();
  useEffect(() => initScrollFx(), [pathname]);
  return null;
}
