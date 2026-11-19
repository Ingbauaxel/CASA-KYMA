"use client";
import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { NotchedBorder } from "./NotchedBorder";

type Img = { src: string; alt: string };

/** Imagen con marco interior blanco de esquinas cóncavas y flechas de slider (REF-B). */
export function FramedImage({ images, ratio = "aspect-[4/3]", overlay, sizes = "(min-width: 1024px) 560px, 100vw", label }: {
  images: Img[];
  ratio?: string;
  overlay?: string;
  sizes?: string;
  label: string;
}) {
  const [i, setI] = useState(0);
  const startX = useRef<number | null>(null);
  const n = images.length;
  const go = (d: number) => setI((v) => (v + d + n) % n);

  return (
    <div
      className="relative"
      data-slider
      role="region"
      aria-roledescription="carrusel"
      aria-label={label}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
    >
      <div
        className={`reveal-img parallax-img relative overflow-hidden ${ratio}`}
        onPointerDown={(e) => (startX.current = e.clientX)}
        onPointerUp={(e) => {
          if (startX.current === null) return;
          const dx = e.clientX - startX.current;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
          startX.current = null;
        }}
      >
        {images.map((img, idx) => (
          <Image
            key={img.src}
            src={img.src}
            alt={img.alt}
            fill
            sizes={sizes}
            draggable={false}
            data-slide
            data-parallax="0.07"
            aria-hidden={idx !== i}
            className={`object-cover transition-opacity duration-500 ${idx === i ? "opacity-100" : "opacity-0"}`}
          />
        ))}
        {overlay && <div aria-hidden className="absolute inset-0" style={{ background: overlay }} />}
        <NotchedBorder radius={18} inset={14} color="rgba(255,255,255,.9)" />
        <p className="sr-only" aria-live="polite">
          Imagen {i + 1} de {n}
        </p>
      </div>
      {n > 1 && (
        <>
          <button
            type="button"
            data-prev
            onClick={() => go(-1)}
            aria-label="Imagen anterior"
            className="absolute top-1/2 left-0 flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-terracota text-white transition-colors hover:bg-terracota-700"
          >
            <ChevronLeft className="size-4" strokeWidth={1.75} />
          </button>
          <button
            type="button"
            data-next
            onClick={() => go(1)}
            aria-label="Imagen siguiente"
            className="absolute top-1/2 right-0 flex size-7 translate-x-1/2 -translate-y-1/2 items-center justify-center bg-terracota text-white transition-colors hover:bg-terracota-700"
          >
            <ChevronRight className="size-4" strokeWidth={1.75} />
          </button>
        </>
      )}
    </div>
  );
}
