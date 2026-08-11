"use client";

import { useEffect, useState } from "react";
import { IconPhone } from "@/components/ui/icons";
import { RESTAURANT } from "@/lib/data/restaurant";

/**
 * Barra fija inferior en movil con las dos acciones que convierten: llamar y
 * reservar. Aparece al pasar el hero y se retira al llegar al formulario, para
 * no taparlo mientras se rellena.
 */
export function StickyCta() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reservas = document.getElementById("reservas");

    const update = () => {
      const pasadoElHero = window.scrollY > window.innerHeight * 0.85;
      const enReservas = reservas
        ? reservas.getBoundingClientRect().top < window.innerHeight * 0.85
        : false;
      setVisible(pasadoElHero && !enReservas);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-arena-200 bg-arena-50/95 p-3 backdrop-blur-md transition-transform duration-300 lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="flex gap-2.5">
        <a
          href={`tel:${RESTAURANT.phoneE164}`}
          tabIndex={visible ? undefined : -1}
          className="flex items-center justify-center gap-2 rounded-full border border-arena-300 px-5 py-3.5 text-sm font-semibold text-mar-900"
        >
          <IconPhone className="h-4 w-4" />
          Llamar
        </a>
        <a
          href="#reservas"
          tabIndex={visible ? undefined : -1}
          className="flex flex-1 items-center justify-center rounded-full bg-terracota-500 px-5 py-3.5 text-sm font-semibold text-arena-50"
        >
          Reservar mesa
        </a>
      </div>
    </div>
  );
}
