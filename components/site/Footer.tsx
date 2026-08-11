import Link from "next/link";
import { IconInstagram, IconPhone, IconPin } from "@/components/ui/icons";
import { RESTAURANT } from "@/lib/data/restaurant";

export function Footer() {
  return (
    <footer className="bg-mar-950 text-arena-200/70">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-display text-3xl text-arena-50">{RESTAURANT.name}</p>
            <p className="mt-4 max-w-sm leading-relaxed text-pretty">
              {RESTAURANT.tagline}
            </p>
            <a
              href={RESTAURANT.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram del restaurante"
              className="mt-6 inline-flex h-11 w-11 items-center justify-center rounded-full bg-arena-50/10 text-arena-100 transition-colors hover:bg-terracota-500 hover:text-arena-50"
            >
              <IconInstagram className="h-5 w-5" />
            </a>
          </div>

          <nav aria-label="Enlaces del pie">
            <h2 className="text-sm font-semibold tracking-[0.18em] text-arena-50 uppercase">
              La casa
            </h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              {[
                { href: "#historia", label: "Su historia" },
                { href: "#carta", label: "La carta" },
                { href: "#galeria", label: "Fotos" },
                { href: "#opiniones", label: "Opiniones" },
                { href: "#reservas", label: "Reservar mesa" },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-arena-50">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold tracking-[0.18em] text-arena-50 uppercase">
              Contacto
            </h2>
            <ul className="mt-5 space-y-3 text-sm">
              <li className="flex gap-2.5">
                <IconPin className="h-4 w-4 shrink-0 text-terracota-300" />
                <span>
                  {RESTAURANT.address.street}
                  <br />
                  {RESTAURANT.address.postalCode} {RESTAURANT.address.city}
                </span>
              </li>
              <li className="flex gap-2.5">
                <IconPhone className="h-4 w-4 shrink-0 text-terracota-300" />
                <a
                  href={`tel:${RESTAURANT.phoneE164}`}
                  className="transition-colors hover:text-arena-50"
                >
                  {RESTAURANT.phoneDisplay}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-arena-200/12 pt-7 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {RESTAURANT.name}. Todos los derechos reservados.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/privacidad" className="transition-colors hover:text-arena-50">
              Política de privacidad
            </Link>
            <Link href="/admin" className="transition-colors hover:text-arena-50">
              Acceso del personal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
