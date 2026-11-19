import Link from "next/link";
import { nav, site } from "@/content/site";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-terracota-700 text-crema/75">
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-12 px-5 py-16 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
        <div className="text-crema lg:pr-8">
          <Logo variant="stacked" className="items-start text-left [&>span:first-child]:text-[52px]" />
        </div>
        <div>
          <h2 className="text-[11px] font-semibold tracking-[0.2em] text-crema uppercase">Navegación</h2>
          <ul className="mt-5 space-y-2.5 text-[13px]">
            {nav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-crema">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-[11px] font-semibold tracking-[0.2em] text-crema uppercase">Contacto</h2>
          <address className="mt-5 space-y-1 text-[13px] leading-relaxed not-italic">
            <p>{site.address.line1}</p>
            <p>{site.address.line2}</p>
            <p>{site.address.city}, {site.address.region}</p>
            <p className="pt-3">{site.contact.phone}</p>
            <p>{site.contact.email}</p>
          </address>
        </div>
        <div>
          <h2 className="text-[11px] font-semibold tracking-[0.2em] text-crema uppercase">Síguenos</h2>
          <ul className="mt-5 space-y-2.5 text-[13px]">
            <li>Instagram (TODO)</li>
            <li>Facebook (TODO)</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-crema/15">
        <div className="mx-auto flex max-w-[1180px] flex-wrap items-center justify-between gap-3 px-5 py-5 text-[12px] md:px-8">
          <p>© {year} Hotel Kyma</p>
          <p>Aviso de privacidad (TODO)</p>
        </div>
      </div>
    </footer>
  );
}
