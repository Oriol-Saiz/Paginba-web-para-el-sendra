/**
 * Reseñas destacadas.
 *
 * Son testimonios de muestra, redactados para maquetar la sección. Antes de
 * publicar, sustituirlos por reseñas reales (con permiso) o conectar la
 * Google Places API — ver README > "Reseñas en vivo".
 */

export type Review = {
  author: string;
  /** Puntuación de 1 a 5. */
  rating: number;
  date: string;
  text: string;
  source: "Google" | "TripAdvisor";
  /** Etiqueta corta que resume el motivo de la visita. */
  tag?: string;
};

export const REVIEWS: Review[] = [
  {
    author: "Marta G.",
    rating: 5,
    date: "Agosto 2025",
    text: "El arroz a banda es de los mejores que he comido en la Marina Alta, y comerlo con el mar delante no tiene precio. El pulpo seco, espectacular.",
    source: "Google",
    tag: "Comida en familia",
  },
  {
    author: "Jean-Pierre L.",
    rating: 5,
    date: "Julio 2025",
    text: "Réservé une table en terrasse au coucher du soleil. Service attentionné, produit d'une fraîcheur irréprochable. La gamba rouge de Dénia vaut le détour.",
    source: "TripAdvisor",
    tag: "Cena en pareja",
  },
  {
    author: "Familia Server",
    rating: 5,
    date: "Junio 2025",
    text: "Venimos desde hace años. Trato de siempre, producto de lonja y arroces cocinados con paciencia. Reservamos con antelación porque en verano se llena.",
    source: "Google",
    tag: "Cliente habitual",
  },
  {
    author: "Andrea R.",
    rating: 4,
    date: "Mayo 2025",
    text: "Muy buena relación calidad-precio y unas vistas preciosas de Les Rotes. Tuvimos que esperar un poco por el arroz, pero avisan al reservar y merece la pena.",
    source: "Google",
    tag: "Primera visita",
  },
  {
    author: "Thomas B.",
    rating: 5,
    date: "Abril 2025",
    text: "Wir hatten eine Glutenunverträglichkeit angemeldet und die Küche hat alles angepasst. Der Reis mit Gemüse war fantastisch. Sehr empfehlenswert!",
    source: "TripAdvisor",
    tag: "Alergias e intolerancias",
  },
  {
    author: "Nuria P.",
    rating: 5,
    date: "Marzo 2025",
    text: "Fuimos por la fideuà y nos quedamos por los postres caseros. La coca de llanda con helado de moscatel es puro Dénia.",
    source: "Google",
    tag: "Comida de trabajo",
  },
];

/** Puntos fuertes que más se repiten en las reseñas, para la fila de destacados. */
export const REVIEW_HIGHLIGHTS = [
  { label: "Arroces", detail: "Citados en 9 de cada 10 reseñas" },
  { label: "Vistas al mar", detail: "Terraza sobre Les Rotes" },
  { label: "Producto de lonja", detail: "Compra diaria en Dénia" },
  { label: "Trato familiar", detail: "Tres generaciones en sala" },
];
