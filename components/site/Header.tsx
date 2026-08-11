"use client";

import { useEffect, useState } from "react";
import { RESTAURANT } from "@/lib/data/restaurant";
import { IconArrowDown, IconMenu, IconPhone, IconX } from "@/components/ui/icons";

const LINKS = [
  { href: "#historia", label: "Su historia" },
  { href: "#carta", label: "La carta" },
  { href: "#galeria", label: "Fotos" },
  { href: "#opiniones", label: "Opiniones" },
  { href: "#contacto", label: "Contacto" },
];

/**
 * Cabecera fija. Arranca transparente sobre el hero y se vuelve solida al
 * bajar; en movil despliega un panel a pantalla completa.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Con el menú móvil abierto, el fondo no debe poder desplazarse.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-arena-50/95 shadow-suave backdrop-blur-md"
          : "bg-linear-to-b from-mar-950/70 to-transparent"
      }`}
    >
      <nav
        aria-label="Navegación principal"
        className="mx-auto flex h-20 w-full max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <a
          href="#inicio"
          onClick={() => setOpen(false)}
          className="flex items-baseline gap-2"
        >
          <span
            className={`font-display text-2xl leading-none tracking-tight sm:text-[1.75rem] ${
              solid ? "text-mar-900" : "text-arena-50"
            }`}
          >
            Sendra
          </span>
          <span
            className={`hidden text-[0.68rem] font-medium tracking-[0.2em] uppercase sm:inline ${
              solid ? "text-terracota-600" : "text-arena-200/80"
            }`}
          >
            Les Rotes · Dénia
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  solid
                    ? "text-mar-800 hover:text-terracota-600"
                    : "text-arena-100 hover:text-terracota-300"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={`tel:${RESTAURANT.phoneE164}`}
            aria-label={`Llamar al ${RESTAURANT.phoneDisplay}`}
            className={`hidden items-center gap-2 text-sm font-medium transition-colors sm:flex ${
              solid ? "text-mar-800 hover:text-terracota-600" : "text-arena-100"
            }`}
          >
            <IconPhone className="h-4 w-4" />
            <span className="hidden xl:inline">{RESTAURANT.phoneDisplay}</span>
          </a>

          <a
            href="#reservas"
            onClick={() => setOpen(false)}
            className="rounded-full bg-terracota-500 px-5 py-2.5 text-sm font-semibold text-arena-50 shadow-suave transition-all hover:bg-terracota-600 hover:shadow-elevada active:scale-[0.98]"
          >
            Reservar mesa
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className={`-mr-1 rounded-full p-2 transition-colors lg:hidden ${
              solid ? "text-mar-900" : "text-arena-50"
            }`}
          >
            {open ? <IconX className="h-6 w-6" /> : <IconMenu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {open && (
        <div
          id="menu-movil"
          className="border-t border-arena-200 bg-arena-50 lg:hidden"
        >
          <ul className="mx-auto max-w-6xl px-5 py-4 sm:px-8">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-between border-b border-arena-200/70 py-4 font-display text-xl text-mar-900"
                >
                  {link.label}
                  <IconArrowDown className="h-4 w-4 -rotate-90 text-terracota-500" />
                </a>
              </li>
            ))}
            <li className="pt-5">
              <a
                href={`tel:${RESTAURANT.phoneE164}`}
                className="flex items-center gap-3 text-mar-800"
              >
                <IconPhone className="h-5 w-5 text-terracota-500" />
                {RESTAURANT.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
