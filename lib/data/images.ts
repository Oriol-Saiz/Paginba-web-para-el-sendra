/**
 * Registro central de imagenes.
 *
 * Cada entrada empieza sin `src`: la web dibuja entonces un marcador de
 * posicion vectorial (ver components/ui/Figure.tsx) con la paleta y el motivo
 * indicados, de modo que el sitio se ve terminado sin depender de ficheros
 * externos.
 *
 * PARA PUBLICAR CON FOTOGRAFIA REAL: anade `src` a la entrada, apuntando a
 *   - un archivo local en /public/images/…  (recomendado, mejor rendimiento), o
 *   - una URL de Google Maps / Instagram ya autorizada en next.config.ts.
 * No hace falta tocar ningun componente.
 */

export type ImageMotif =
  | "horizonte"
  | "arroz"
  | "pulpo"
  | "terraza"
  | "lonja"
  | "brindis"
  | "cala"
  | "sala"
  | "postre";

export type ImageEntry = {
  /** Texto alternativo. Obligatorio: es lo que leen buscadores y lectores de pantalla. */
  alt: string;
  /** Ruta o URL de la foto real. Si falta, se dibuja el marcador de posicion. */
  src?: string;
  motif: ImageMotif;
  /** Paleta del marcador: mar profundo, arena calida o terracota. */
  tone: "mar" | "arena" | "terracota";
  /** Credito opcional que se muestra sobre la foto (Instagram, Google Maps…). */
  credit?: string;
};

export const IMAGES = {
  hero: {
    alt: "Terraza del Restaurante Sendra frente al mar en Les Rotes, Dénia, al atardecer",
    motif: "horizonte",
    tone: "mar",
  },
  historiaPrincipal: {
    alt: "Paella cocinándose a leña en el Restaurante Sendra",
    motif: "arroz",
    tone: "terracota",
  },
  historiaSecundaria: {
    alt: "Pulpo seco de Dénia curándose al sol frente al Mediterráneo",
    motif: "pulpo",
    tone: "arena",
  },
  salazones: {
    alt: "Tabla de salazones y pulpo seco de Dénia",
    motif: "pulpo",
    tone: "arena",
  },
  arroces: {
    alt: "Arroz a banda recién servido en paella de hierro",
    motif: "arroz",
    tone: "terracota",
  },
  lonja: {
    alt: "Pescado y marisco fresco de la lonja de Dénia",
    motif: "lonja",
    tone: "mar",
  },
  postres: {
    alt: "Postres caseros y copa de moscatel de Dénia",
    motif: "postre",
    tone: "arena",
  },
  galeria1: {
    alt: "Vista de la costa de Les Rotes desde el comedor",
    motif: "cala",
    tone: "mar",
    credit: "Google Maps",
  },
  galeria2: {
    alt: "Gamba roja de Dénia sobre hielo",
    motif: "lonja",
    tone: "terracota",
    credit: "Instagram",
  },
  galeria3: {
    alt: "Mesa preparada en la terraza al atardecer",
    motif: "terraza",
    tone: "arena",
    credit: "Instagram",
  },
  galeria4: {
    alt: "Fideuà de Dénia servida en la mesa",
    motif: "arroz",
    tone: "terracota",
    credit: "Instagram",
  },
  galeria5: {
    alt: "Comedor interior del Restaurante Sendra",
    motif: "sala",
    tone: "arena",
    credit: "Google Maps",
  },
  galeria6: {
    alt: "Brindis con moscatel frente al mar",
    motif: "brindis",
    tone: "mar",
    credit: "Instagram",
  },
  galeria7: {
    alt: "Cala de Les Rotes junto al restaurante",
    motif: "cala",
    tone: "mar",
    credit: "Google Maps",
  },
  galeria8: {
    alt: "Detalle de tarta de queso casera",
    motif: "postre",
    tone: "arena",
    credit: "Instagram",
  },
  reserva: {
    alt: "Mesa reservada junto al ventanal con vistas al Mediterráneo",
    motif: "terraza",
    tone: "mar",
  },
} satisfies Record<string, ImageEntry>;

export type ImageKey = keyof typeof IMAGES;

export function getImage(key: string): ImageEntry {
  const entry = (IMAGES as Record<string, ImageEntry | undefined>)[key];
  if (entry) return entry;
  // Fallback defensivo: una clave mal escrita no debe romper la página.
  return { alt: "Restaurante Sendra", motif: "horizonte", tone: "mar" };
}

/** Fotos que alimentan la cuadrícula de la galería, en orden. */
export const GALLERY_KEYS: ImageKey[] = [
  "galeria1",
  "galeria2",
  "galeria3",
  "galeria4",
  "galeria5",
  "galeria6",
  "galeria7",
  "galeria8",
];
