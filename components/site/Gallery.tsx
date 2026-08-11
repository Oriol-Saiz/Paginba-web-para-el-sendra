"use client";

import { useCallback, useEffect, useState } from "react";
import { Figure } from "@/components/ui/Figure";
import { Reveal } from "@/components/ui/Reveal";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { IconArrowDown, IconInstagram, IconPin, IconX } from "@/components/ui/icons";
import { GALLERY_KEYS, getImage } from "@/lib/data/images";
import { RESTAURANT } from "@/lib/data/restaurant";

/** Da ritmo a la cuadrícula: dos piezas grandes rompen la retícula regular. */
const SPANS: Record<number, string> = {
  0: "sm:col-span-2 sm:row-span-2",
  5: "lg:col-span-2",
};

export function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const isOpen = openIndex !== null;

  const move = useCallback((step: number) => {
    setOpenIndex((current) => {
      if (current === null) return current;
      return (current + step + GALLERY_KEYS.length) % GALLERY_KEYS.length;
    });
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenIndex(null);
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, move]);

  return (
    <Section id="galeria" className="bg-arena-50">
      <Container>
        <Reveal>
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              eyebrow="Fotos"
              title="La casa, la cala y lo que sale de la cocina"
              intro="Un vistazo al comedor, a la terraza sobre Les Rotes y a los platos del día."
            />
            <div className="flex flex-wrap gap-3">
              <a
                href={RESTAURANT.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-arena-300 px-5 py-3 text-sm font-medium text-mar-800 transition-colors hover:border-terracota-400 hover:text-terracota-600"
              >
                <IconInstagram className="h-4 w-4" />
                Ver Instagram
              </a>
              <a
                href={RESTAURANT.social.googleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-arena-300 px-5 py-3 text-sm font-medium text-mar-800 transition-colors hover:border-terracota-400 hover:text-terracota-600"
              >
                <IconPin className="h-4 w-4" />
                Fotos en Google
              </a>
            </div>
          </div>
        </Reveal>

        <div className="mt-12 grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 lg:grid-cols-4">
          {GALLERY_KEYS.map((key, index) => (
            <Reveal key={key} delay={(index % 4) * 70} className={SPANS[index] ?? ""}>
              <button
                type="button"
                onClick={() => setOpenIndex(index)}
                aria-label={`Ampliar foto: ${getImage(key).alt}`}
                className="group relative block h-full w-full overflow-hidden rounded-card shadow-suave transition-shadow hover:shadow-elevada"
              >
                <Figure
                  imageKey={key}
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                  className="h-full w-full transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-mar-950/0 transition-colors duration-300 group-hover:bg-mar-950/25" />
              </button>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-mar-800/55">
          Las fotos se cargan desde el perfil del restaurante. Para publicar con
          fotografía definitiva, añada las rutas en{" "}
          <code className="rounded bg-arena-200 px-1.5 py-0.5 text-[0.8em]">
            lib/data/images.ts
          </code>
          .
        </p>
      </Container>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Galería de fotos ampliada"
          className="fixed inset-0 z-60 flex items-center justify-center bg-mar-950/92 p-4 backdrop-blur-sm"
          onClick={() => setOpenIndex(null)}
        >
          <button
            type="button"
            onClick={() => setOpenIndex(null)}
            aria-label="Cerrar"
            className="absolute top-5 right-5 rounded-full bg-arena-50/10 p-3 text-arena-50 transition-colors hover:bg-arena-50/20"
          >
            <IconX className="h-5 w-5" />
          </button>

          {[-1, 1].map((step) => (
            <button
              key={step}
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                move(step);
              }}
              aria-label={step === 1 ? "Foto siguiente" : "Foto anterior"}
              className={`absolute top-1/2 -translate-y-1/2 rounded-full bg-arena-50/10 p-3 text-arena-50 transition-colors hover:bg-arena-50/20 ${
                step === 1 ? "right-4" : "left-4"
              }`}
            >
              <IconArrowDown
                className={`h-5 w-5 ${step === 1 ? "-rotate-90" : "rotate-90"}`}
              />
            </button>
          ))}

          <figure
            className="w-full max-w-4xl"
            onClick={(event) => event.stopPropagation()}
          >
            <Figure
              imageKey={GALLERY_KEYS[openIndex]}
              sizes="100vw"
              className="aspect-4/3 w-full rounded-card"
            />
            <figcaption className="mt-4 text-center text-sm text-arena-200/80">
              {getImage(GALLERY_KEYS[openIndex]).alt}
              <span className="mx-2 text-arena-200/40">·</span>
              {openIndex + 1} / {GALLERY_KEYS.length}
            </figcaption>
          </figure>
        </div>
      )}
    </Section>
  );
}
