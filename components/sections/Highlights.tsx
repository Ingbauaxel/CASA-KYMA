import { CheckList } from "@/components/ui/CheckList";
import { Container } from "@/components/ui/Container";
import { NotchedFrame } from "@/components/ui/NotchedFrame";

type Card = { title: string; items: string[] };

export function Highlights({ cards }: { cards: [Card, Card] }) {
  return (
    <section aria-label="Lo esencial de Kyma" className="py-16 md:py-20">
      <Container>
        <div className="grid grid-cols-1 gap-14 md:gap-12 lg:grid-cols-2">
          {cards.map((c, i) => (
            <NotchedFrame key={c.title} className="reveal-group" as="h3">
              <div className="px-6 py-10 md:px-12 md:py-12" style={{ "--reveal-delay": `${i * 90}ms` } as React.CSSProperties}>
                <h3 className="text-center font-serif text-[24px] text-ink">{c.title}</h3>
                <div className="mt-7">
                  <CheckList items={c.items} />
                </div>
              </div>
            </NotchedFrame>
          ))}
        </div>
      </Container>
    </section>
  );
}
