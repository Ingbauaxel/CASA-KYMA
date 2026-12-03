import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/content/site";

export function RoomCard({ room, delay = 0 }: { room: Room; delay?: number }) {
  return (
    <article className="reveal group" style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}>
      <Link href={`/habitaciones/${room.slug}`} className="block">
        <div className="reveal-img relative aspect-[4/3] overflow-hidden" style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}>
          <Image
            src={room.image}
            alt={room.name}
            fill
            sizes="(min-width: 1024px) 560px, (min-width: 768px) 50vw, 85vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />
        </div>
        <h3 className="mt-5 font-serif text-[22px] leading-tight text-ink">{room.name}</h3>
        <p className="mt-2 text-[12px] text-muted">
          {room.guests} · {room.bed}
        </p>
        <p className="mt-1 text-[12px] text-text">Desde ${room.price} MXN / noche</p>
        <span className="mt-3 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em] text-terracota uppercase underline-offset-4 group-hover:underline">
          Ver habitación ▸
        </span>
      </Link>
    </article>
  );
}
