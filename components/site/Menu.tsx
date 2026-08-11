"use client";

import { useId, useState } from "react";
import { Figure } from "@/components/ui/Figure";
import { Reveal } from "@/components/ui/Reveal";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { IconSpark } from "@/components/ui/icons";
import {
  ALLERGEN_DISCLAIMER,
  ALLERGEN_LABELS,
  MENU,
  type Dish,
} from "@/lib/data/menu";

const euros = new Intl.NumberFormat("es-ES", {
  style: "currency",
  currency: "EUR",
  minimumFractionDigits: 2,
});

function Precio({ dish }: { dish: Dish }) {
  if (dish.price === null) {
    return (
      <span className="text-sm font-medium whitespace-nowrap text-terracota-600">
        {dish.priceNote ?? "Según mercado"}
      </span>
    );
  }
  return (
    <span className="whitespace-nowrap">
      <span className="font-display text-xl text-mar-900 lining-nums tabular-nums">
        {euros.format(dish.price)}
      </span>
      {dish.priceNote && (
        <span className="ml-1.5 text-xs text-mar-800/55">{dish.priceNote}</span>
      )}
    </span>
  );
}

function Plato({ dish }: { dish: Dish }) {
  return (
    <li className="group border-b border-arena-200 py-6 last:border-b-0">
      <div className="flex items-baseline justify-between gap-4">
        <h3 className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-lg text-mar-900 sm:text-xl">
          {dish.name}
          {dish.signature && (
            <span className="inline-flex items-center gap-1 rounded-full bg-terracota-500/10 px-2.5 py-0.5 text-[0.65rem] font-semibold tracking-wide text-terracota-600 uppercase">
              <IconSpark className="h-3 w-3" />
              De la casa
            </span>
          )}
        </h3>
        {/* Línea de puntos entre plato y precio, como en una carta impresa. */}
        <span
          aria-hidden="true"
          className="hidden h-px flex-1 translate-y-[-0.35rem] border-b border-dotted border-arena-300 sm:block"
        />
        <Precio dish={dish} />
      </div>

      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-pretty text-mar-800/70 sm:text-base">
        {dish.description}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        {dish.minDiners && (
          <span className="rounded-full bg-mar-900/5 px-2.5 py-1 text-[0.68rem] font-medium text-mar-800/80">
            Mínimo {dish.minDiners} pers.
          </span>
        )}
        {dish.allergens.length === 0 ? (
          <span className="rounded-full bg-oliva-500/12 px-2.5 py-1 text-[0.68rem] font-medium text-oliva-700">
            Sin alérgenos declarados
          </span>
        ) : (
          dish.allergens.map((allergen) => (
            <span
              key={allergen}
              className="rounded-full border border-arena-300 px-2.5 py-1 text-[0.68rem] font-medium text-mar-800/70"
            >
              {ALLERGEN_LABELS[allergen]}
            </span>
          ))
        )}
      </div>
    </li>
  );
}

/**
 * La carta, en pestanas. En movil las pestanas se desplazan en horizontal en
 * lugar de apilarse, para no empujar los platos fuera de pantalla.
 */
export function Menu() {
  const [activeId, setActiveId] = useState(MENU[0].id);
  const baseId = useId();
  const active = MENU.find((category) => category.id === activeId) ?? MENU[0];

  return (
    <Section id="carta" className="bg-arena-100">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="La carta"
            title="Salazones, arroces y lo que trae la barca"
            intro="La carta cambia con la lonja y con la temporada. Los precios son por ración salvo que se indique otra cosa; los arroces, siempre por persona y con un mínimo de dos comensales."
            align="center"
          />
        </Reveal>

        <div className="mt-12 -mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div
            role="tablist"
            aria-label="Categorías de la carta"
            className="mx-auto flex w-max gap-2 rounded-full bg-arena-50 p-1.5 shadow-suave sm:w-fit"
          >
            {MENU.map((category) => {
              const selected = category.id === activeId;
              return (
                <button
                  key={category.id}
                  id={`${baseId}-tab-${category.id}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls={`${baseId}-panel-${category.id}`}
                  onClick={() => setActiveId(category.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-all ${
                    selected
                      ? "bg-mar-900 text-arena-50 shadow-suave"
                      : "text-mar-800/70 hover:bg-arena-200/60 hover:text-mar-900"
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          id={`${baseId}-panel-${active.id}`}
          role="tabpanel"
          aria-labelledby={`${baseId}-tab-${active.id}`}
          className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-14"
        >
          {/* `key` fuerza el remontaje al cambiar de pestaña: la animación se repite. */}
          <div key={active.id} className="animate-emerger">
            <p className="max-w-2xl text-base leading-relaxed text-pretty text-mar-800/75 italic">
              {active.blurb}
            </p>
            <ul className="mt-4">
              {active.dishes.map((dish) => (
                <Plato key={dish.name} dish={dish} />
              ))}
            </ul>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <Figure
              key={active.image}
              imageKey={active.image}
              sizes="(max-width: 1024px) 100vw, 20rem"
              className="aspect-4/3 w-full rounded-card shadow-suave lg:aspect-3/4"
            />
            <div className="mt-6 rounded-card bg-arena-50 p-6 shadow-suave">
              <h3 className="text-lg text-mar-900">Alergias e intolerancias</h3>
              <p className="mt-2 text-sm leading-relaxed text-pretty text-mar-800/70">
                {ALLERGEN_DISCLAIMER}
              </p>
              <a
                href="#reservas"
                className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-terracota-500 px-6 py-3 text-sm font-semibold text-arena-50 transition-colors hover:bg-terracota-600"
              >
                Reservar y avisar a cocina
              </a>
            </div>
          </aside>
        </div>
      </Container>
    </Section>
  );
}
