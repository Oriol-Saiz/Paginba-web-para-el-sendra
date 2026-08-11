import type { ReactNode } from "react";

/** Contenedor de ancho máximo compartido por todas las secciones. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
  );
}

/** Cabecera de sección: antetítulo, título y entradilla. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "oscuro",
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  tone?: "oscuro" | "claro";
}) {
  const centered = align === "center";
  return (
    <div className={centered ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow ${tone === "claro" ? "!text-terracota-300" : ""}`}>
        {eyebrow}
      </p>
      <h2
        className={`filete mt-4 text-3xl leading-tight text-balance sm:text-4xl lg:text-[2.75rem] ${
          centered ? "filete-centrado" : ""
        } ${tone === "claro" ? "text-arena-50" : "text-mar-900"}`}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={`mt-6 text-base leading-relaxed text-pretty sm:text-lg ${
            tone === "claro" ? "text-arena-200/90" : "text-mar-800/80"
          }`}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`scroll-mt-24 py-20 sm:py-28 ${className}`}>
      {children}
    </section>
  );
}
