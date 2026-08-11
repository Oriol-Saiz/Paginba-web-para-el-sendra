import Image from "next/image";
import { getImage, type ImageMotif } from "@/lib/data/images";

/**
 * Muestra una foto del registro de imagenes.
 *
 * Si la entrada todavia no tiene `src`, dibuja un marcador de posicion
 * vectorial con la paleta de la casa: el sitio se ve acabado desde el primer
 * despliegue y basta anadir la ruta de la foto real en lib/data/images.ts.
 */

type Tone = "mar" | "arena" | "terracota";

const TONES: Record<Tone, { from: string; to: string; ink: string }> = {
  mar: { from: "#0a2540", to: "#2a6e93", ink: "#d7e9ef" },
  arena: { from: "#efe5d2", to: "#c9b189", ink: "#5c4a2e" },
  terracota: { from: "#d9805f", to: "#833a23", ink: "#fdf3ec" },
};

/** Trazos que definen cada motivo, dibujados sobre el degradado del tono. */
function Motif({ motif }: { motif: ImageMotif }) {
  switch (motif) {
    case "horizonte":
      return (
        <>
          <circle cx="300" cy="150" r="46" />
          <path d="M0 200 H600" />
          <path d="M60 236q30-16 60 0t60 0 60 0 60 0 60 0 60 0 60 0" />
          <path d="M20 272q30-16 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0" />
          <path d="M60 308q30-16 60 0t60 0 60 0 60 0 60 0 60 0 60 0" />
        </>
      );
    case "arroz":
      return (
        <>
          <circle cx="300" cy="200" r="130" />
          <circle cx="300" cy="200" r="104" />
          <path d="M170 200H120M480 200h-50" />
          <circle cx="240" cy="160" r="9" />
          <circle cx="320" cy="145" r="9" />
          <circle cx="368" cy="215" r="9" />
          <circle cx="262" cy="250" r="9" />
          <path d="M300 96q26 30 0 60t0 60" />
        </>
      );
    case "pulpo":
      return (
        <>
          <path d="M232 168q68-58 136 0 22 20 12 54" />
          <path d="M226 190q-30 44-6 90 16 30 44 6" />
          <path d="M274 214q-14 56 8 96 12 22 34 6" />
          <path d="M330 214q10 58-8 98-10 22-30 8" />
          <path d="M378 196q28 46 6 92-14 28-40 8" />
          <circle cx="272" cy="176" r="7" />
          <circle cx="330" cy="176" r="7" />
        </>
      );
    case "terraza":
      return (
        <>
          <path d="M180 148h240l-40-44H220z" />
          <path d="M300 148v130" />
          <path d="M214 278h172" />
          <path d="M232 278v56M368 278v56" />
          <path d="M60 330H540" />
          <path d="M100 330v-40M160 330v-40M440 330v-40M500 330v-40" />
        </>
      );
    case "lonja":
      return (
        <>
          <path d="M148 200q76-72 152 0-76 72-152 0z" />
          <path d="M300 200q22-26 46 0-24 26-46 0z" />
          <circle cx="186" cy="188" r="7" />
          <path d="M212 268q60-52 120 0-60 52-120 0z" />
          <circle cx="242" cy="258" r="6" />
          <path d="M380 140q56 22 56 60t-56 60" />
          <path d="M436 200h56" />
        </>
      );
    case "brindis":
      return (
        <>
          <path d="M198 120h96l-38 66v92h-20v-92z" />
          <path d="M226 278h56" />
          <path d="M306 120h96l-38 66v92h-20v-92z" />
          <path d="M334 278h56" />
          <path d="M200 148h92M308 148h92" />
          <path d="M300 92v-24M262 96l-12-22M338 96l12-22" />
        </>
      );
    case "cala":
      return (
        <>
          <path d="M0 230l120-92 92 72 76-52 108 76 108-60 96 56" />
          <path d="M0 262h600" />
          <path d="M80 298q28-14 56 0t56 0 56 0 56 0 56 0 56 0 56 0" />
          <path d="M40 334q28-14 56 0t56 0 56 0 56 0 56 0 56 0 56 0 56 0" />
          <circle cx="452" cy="112" r="30" />
        </>
      );
    case "sala":
      return (
        <>
          <path d="M150 300V180a60 60 0 01120 0v120z" />
          <path d="M330 300V180a60 60 0 01120 0v120z" />
          <path d="M210 180v120M390 180v120" />
          <path d="M150 240h120M330 240h120" />
          <path d="M100 300h400" />
        </>
      );
    case "postre":
      return (
        <>
          <path d="M204 176h192l-24 128H228z" />
          <path d="M204 176q96-48 192 0" />
          <path d="M228 304h144" />
          <path d="M420 200q40 0 40 44t-40 44" />
          <circle cx="300" cy="146" r="14" />
        </>
      );
  }
}

type FigureProps = {
  /** Clave del registro en lib/data/images.ts */
  imageKey: string;
  /**
   * Clases del contenedor: tamaño, proporción, bordes…
   *
   * OJO: el contenedor ya es `relative` (lo necesita para colocar la imagen y
   * el velo). No sirve pasarle `absolute` aquí — chocaría con `relative` y
   * gana el que Tailwind emita después. Para colocarlo, envuélvalo:
   *   <div className="absolute inset-0"><Figure … className="h-full w-full" /></div>
   */
  className?: string;
  /** `sizes` de next/image; ayuda a servir el recorte justo en móvil. */
  sizes?: string;
  priority?: boolean;
  /** Velo oscuro sobre la imagen, para que el texto encima se lea. */
  overlay?: boolean;
};

export function Figure({
  imageKey,
  className = "",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  overlay = false,
}: FigureProps) {
  const image = getImage(imageKey);
  const tone = TONES[image.tone];
  // Los motivos de paisaje se dibujan a sangre; los de plato, como emblema.
  const esEscena = image.motif === "horizonte" || image.motif === "cala";

  return (
    <div className={`relative overflow-hidden bg-mar-900 ${className}`}>
      {image.src ? (
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <svg
          viewBox="0 0 600 400"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full"
          role="img"
          aria-label={image.alt}
        >
          <defs>
            <linearGradient id={`g-${imageKey}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={tone.from} />
              <stop offset="100%" stopColor={tone.to} />
            </linearGradient>
            {/* Trama diagonal fina: da textura y evita que un recorte muy
                cerrado deje una zona plana y vacía. */}
            <pattern
              id={`p-${imageKey}`}
              width="18"
              height="18"
              patternUnits="userSpaceOnUse"
              patternTransform="rotate(35)"
            >
              <line x1="0" y1="0" x2="0" y2="18" stroke={tone.ink} strokeWidth="1" />
            </pattern>
          </defs>

          <rect width="600" height="400" fill={`url(#g-${imageKey})`} />
          <rect width="600" height="400" fill={`url(#p-${imageKey})`} opacity="0.07" />

          {esEscena ? (
            /* Paisajes: el motivo ocupa todo el encuadre, como una foto de
               fondo. Aguanta bien el recorte porque es horizontal. */
            <g
              fill="none"
              stroke={tone.ink}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.5"
            >
              <Motif motif={image.motif} />
            </g>
          ) : (
            /* Emblema centrado y contenido: al recortar en vertical sigue
               cabiendo entero, y no compite con el texto que va encima. */
            <g transform="translate(300 200) scale(0.34) translate(-300 -200)">
              <circle
                cx="300"
                cy="200"
                r="300"
                fill="none"
                stroke={tone.ink}
                strokeWidth="4"
                opacity="0.2"
              />
              <g
                fill="none"
                stroke={tone.ink}
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.55"
              >
                <Motif motif={image.motif} />
              </g>
            </g>
          )}
        </svg>
      )}

      {overlay && (
        <div className="absolute inset-0 bg-linear-to-t from-mar-950/80 via-mar-950/25 to-transparent" />
      )}

      {image.credit && (
        <span className="absolute bottom-3 left-3 rounded-full bg-mar-950/60 px-3 py-1 text-[11px] font-medium tracking-wide text-arena-100 backdrop-blur-sm">
          {image.credit}
        </span>
      )}
    </div>
  );
}
