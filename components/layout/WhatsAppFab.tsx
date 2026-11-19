"use client";
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/whatsapp";

export function WhatsAppFab() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <a
      href={whatsappUrl()}
      data-fab
      aria-label="Escríbenos por WhatsApp"
      tabIndex={show ? 0 : -1}
      className={`fixed right-5 bottom-5 z-40 flex size-[52px] items-center justify-center rounded-full bg-palma text-white shadow-[0_10px_30px_-10px_rgba(0,0,0,.4)] transition-all duration-300 hover:scale-105 ${show ? "opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <MessageCircle className="size-6" strokeWidth={1.5} />
    </a>
  );
}
