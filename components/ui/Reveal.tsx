"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Aparicion suave al entrar el bloque en pantalla.
 *
 * El contenido se renderiza siempre en el HTML del servidor (bueno para SEO y
 * para quien navegue sin JS); lo unico que cambia es la opacidad. Si el
 * navegador no soporta IntersectionObserver, se muestra directamente.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  /** Retardo en milisegundos, para escalonar elementos de una misma fila. */
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section";
}) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      // Navegador sin soporte: se muestra todo. Se aplaza al siguiente
      // fotograma para no encadenar un render dentro del propio efecto.
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        // Una sola vez: al volver a subir no se vuelve a animar.
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      data-oculto={visible ? "false" : "true"}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`revelar ${className}`}
    >
      {children}
    </Tag>
  );
}
