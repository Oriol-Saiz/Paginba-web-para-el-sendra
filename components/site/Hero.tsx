import { Figure } from "@/components/ui/Figure";
import { IconArrowDown, IconStar } from "@/components/ui/icons";
import { RESTAURANT } from "@/lib/data/restaurant";

/**
 * Portada. Una sola idea, dos botones y las tres pruebas de confianza que
 * mas pesan al decidir donde comer: valoracion, ubicacion y producto.
 */
export function Hero() {
  return (
    <section id="inicio" className="relative isolate min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <Figure imageKey="hero" priority sizes="100vw" className="h-full w-full" />
      </div>
      {/* Doble velo: vertical para que se lean cabecera y pie, lateral para
          proteger el texto sin apagar del todo la imagen de la derecha. */}
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-mar-950/60 via-transparent to-mar-950/70" />
      <div className="absolute inset-0 -z-10 bg-linear-to-r from-mar-950/90 via-mar-950/25 to-mar-950/5" />

      <div className="mx-auto flex min-h-[100svh] w-full max-w-6xl flex-col justify-center px-5 pt-28 pb-16 sm:px-8">
        <div className="max-w-2xl animate-emerger">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-arena-200/30 bg-mar-950/40 px-3.5 py-1.5 text-arena-100 backdrop-blur-sm">
              <IconStar className="h-3.5 w-3.5 text-terracota-300" />
              <span className="text-xs font-semibold tracking-wide">
                {RESTAURANT.rating.score.toFixed(1).replace(".", ",")} · {RESTAURANT.rating.count}{" "}
                opiniones
              </span>
            </span>
            <span className="text-xs font-medium tracking-[0.2em] text-arena-200/80 uppercase">
              Les Rotes · Dénia
            </span>
          </div>

          <h1 className="mt-7 font-display text-[2.6rem] leading-[1.05] text-balance text-arena-50 sm:text-6xl lg:text-7xl">
            Tradición marinera y arroces a la orilla del mar
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-arena-100/90 sm:text-xl">
            {RESTAURANT.tagline} Pulpo seco curado al sol, gamba roja de lonja y arroces
            cocinados con la calma que piden, con el Mediterráneo delante.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href="#reservas"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-terracota-500 px-8 py-4 text-base font-semibold text-arena-50 shadow-elevada transition-all hover:bg-terracota-600 hover:-translate-y-0.5 active:translate-y-0"
            >
              Reservar mesa
            </a>
            <a
              href="#carta"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-arena-200/40 bg-arena-50/5 px-8 py-4 text-base font-semibold text-arena-50 backdrop-blur-sm transition-all hover:bg-arena-50/15"
            >
              Ver carta
            </a>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-arena-200/20 pt-8">
            {[
              { value: "1968", label: "Cocinando en Dénia" },
              { value: "Lonja", label: "Compra diaria" },
              { value: "Terraza", label: "Frente al mar" },
            ].map((item) => (
              <div key={item.label}>
                <dt className="font-display text-2xl text-arena-50 sm:text-3xl">
                  {item.value}
                </dt>
                <dd className="mt-1 text-xs leading-snug text-arena-200/75 sm:text-sm">
                  {item.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <a
        href="#historia"
        aria-label="Bajar a la siguiente sección"
        className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 text-arena-200/70 transition-colors hover:text-arena-50 md:block"
      >
        <IconArrowDown className="h-6 w-6 animate-bounce" />
      </a>
    </section>
  );
}
