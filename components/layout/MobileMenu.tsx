"use client";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, site } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsapp";

export function MobileMenu({ buttonClassName = "" }: { buttonClassName?: string }) {
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const panel = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = panel.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && panel.current) {
        const f = Array.from(panel.current.querySelectorAll<HTMLElement>("a,button"));
        const a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    const t = trigger.current;
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
      t?.focus();
    };
  }, [open]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-label="Abrir menú"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen(true)}
        data-menu-open
        className={buttonClassName}
      >
        <Menu className="size-6" strokeWidth={1.5} />
      </button>
      {(
        <div
          hidden={!open}
          data-menu
          id={menuId}
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Menú"
          className="fixed inset-0 z-[60] flex flex-col bg-bg px-6 pt-6 pb-10"
        >
          <div className="flex justify-end">
            <button type="button" data-menu-close aria-label="Cerrar menú" onClick={() => setOpen(false)} className="flex size-11 items-center justify-center text-ink">
              <X className="size-6" strokeWidth={1.5} />
            </button>
          </div>
          <nav aria-label="Principal" className="mt-8 flex flex-col gap-5">
            {nav.map((l) => (
              <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="font-serif text-[34px] leading-tight text-ink">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto space-y-2 text-[13px] text-muted">
            <p>{site.address.line2}</p>
            <p>{site.address.city}, {site.address.region}</p>
            <a href={whatsappUrl()} className="inline-block pt-3 font-semibold text-terracota">Escríbenos por WhatsApp</a>
          </div>
        </div>
      )}
    </>
  );
}
