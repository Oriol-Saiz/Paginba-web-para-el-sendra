/**
 * La carta. Editar este archivo actualiza la seccion "La Carta" del sitio.
 *
 * Los precios son orientativos: revisarlos con el restaurante antes de publicar.
 */

/** Alérgenos según el Reglamento (UE) 1169/2011. */
export type Allergen =
  | "gluten"
  | "crustaceos"
  | "huevo"
  | "pescado"
  | "cacahuetes"
  | "soja"
  | "lacteos"
  | "frutos-cascara"
  | "apio"
  | "mostaza"
  | "sesamo"
  | "sulfitos"
  | "moluscos";

export const ALLERGEN_LABELS: Record<Allergen, string> = {
  gluten: "Gluten",
  crustaceos: "Crustáceos",
  huevo: "Huevo",
  pescado: "Pescado",
  cacahuetes: "Cacahuetes",
  soja: "Soja",
  lacteos: "Lácteos",
  "frutos-cascara": "Frutos de cáscara",
  apio: "Apio",
  mostaza: "Mostaza",
  sesamo: "Sésamo",
  sulfitos: "Sulfitos",
  moluscos: "Moluscos",
};

export type Dish = {
  name: string;
  description: string;
  /** Precio en euros. `null` cuando se sirve a peso ("según mercado"). */
  price: number | null;
  /** Texto alternativo al precio, p. ej. "S/M" o "por persona". */
  priceNote?: string;
  allergens: Allergen[];
  /** Marca el plato como recomendación de la casa. */
  signature?: boolean;
  /** Mínimo de comensales, típico en arroces. */
  minDiners?: number;
};

export type MenuCategory = {
  id: string;
  label: string;
  /** Frase corta bajo el título de la categoría. */
  blurb: string;
  /** Clave de imagen en lib/data/images.ts */
  image: string;
  dishes: Dish[];
};

export const MENU: MenuCategory[] = [
  {
    id: "entrantes",
    label: "Entrantes y Salazones",
    blurb:
      "El aperitivo de siempre en Dénia: salazones curadas al sol y marisco crudo de la bahía.",
    image: "salazones",
    dishes: [
      {
        name: "Pulpo Seco de Dénia",
        description:
          "Secado al sol y a la brisa marina, pasado por la brasa y regado con aceite de oliva virgen extra. El bocado más identitario de la casa.",
        price: 22.5,
        allergens: ["moluscos", "sulfitos"],
        signature: true,
      },
      {
        name: "Gamba Roja de Dénia",
        description:
          "Cruda o hervida en agua de mar, según la pesca del día. Servida por ración de 250 g.",
        price: null,
        priceNote: "Según lonja",
        allergens: ["crustaceos"],
        signature: true,
      },
      {
        name: "Surtido de salazones",
        description:
          "Hueva de maruca, mojama de atún, bonito curado y almendra marcona.",
        price: 19.0,
        allergens: ["pescado", "frutos-cascara"],
      },
      {
        name: "Esgarraet valenciano",
        description:
          "Pimiento rojo asado a leña, bacalao desmigado, ajo y aceite. Con pan de coca.",
        price: 12.5,
        allergens: ["pescado", "gluten"],
      },
      {
        name: "Clóchinas al vapor",
        description: "Mejillón valenciano al vapor con limón y pimienta negra.",
        price: 13.5,
        allergens: ["moluscos", "sulfitos"],
      },
      {
        name: "Croquetas caseras de gamba roja",
        description: "Seis unidades, con bisque reducido de la propia cabeza.",
        price: 13.0,
        allergens: ["gluten", "lacteos", "crustaceos", "huevo"],
      },
      {
        name: "Ensalada de tomate valenciano y ventresca",
        description:
          "Tomate de temporada, ventresca de bonito, cebolla tierna y olivas de Dénia.",
        price: 14.5,
        allergens: ["pescado"],
      },
    ],
  },
  {
    id: "arroces",
    label: "Arroces y Fideuàs",
    blurb:
      "Elaborados al momento en paella de hierro. Mínimo dos comensales y unos 35 minutos de espera: el arroz manda.",
    image: "arroces",
    dishes: [
      {
        name: "Paella Valenciana",
        description:
          "Pollo de corral, conejo, garrofó, bajoqueta y azafrán. La receta de siempre, cocinada a leña.",
        price: 21.0,
        priceNote: "por persona",
        allergens: ["apio"],
        minDiners: 2,
      },
      {
        name: "Arroz a Banda",
        description:
          "Arroz cocido en caldo de morralla y sepia, servido con all i oli de la casa.",
        price: 22.0,
        priceNote: "por persona",
        allergens: ["pescado", "moluscos", "huevo"],
        minDiners: 2,
        signature: true,
      },
      {
        name: "Arroz del Senyoret",
        description:
          "Todo pelado: gamba, sepia y rape limpios para comer sin mancharse las manos.",
        price: 24.0,
        priceNote: "por persona",
        allergens: ["crustaceos", "moluscos", "pescado"],
        minDiners: 2,
        signature: true,
      },
      {
        name: "Arroz caldoso de bogavante",
        description: "Meloso, con bogavante fresco de nuestro vivero.",
        price: 29.5,
        priceNote: "por persona",
        allergens: ["crustaceos", "moluscos"],
        minDiners: 2,
      },
      {
        name: "Fideuà de Dénia",
        description:
          "Fideo del número 2, gamba, sepia y rape. Denominación de origen deniera.",
        price: 21.5,
        priceNote: "por persona",
        allergens: ["gluten", "crustaceos", "pescado", "moluscos"],
        minDiners: 2,
      },
      {
        name: "Arroz negro con sepia",
        description: "Tinta de calamar, sepia de la bahía y all i oli suave.",
        price: 21.0,
        priceNote: "por persona",
        allergens: ["moluscos", "pescado", "huevo"],
        minDiners: 2,
      },
      {
        name: "Arroz de verduras de la huerta",
        description:
          "Alcachofa, coliflor, garrofó y bajoqueta. Opción vegetariana, disponible sin gluten.",
        price: 18.5,
        priceNote: "por persona",
        allergens: [],
        minDiners: 2,
      },
    ],
  },
  {
    id: "lonja",
    label: "Pescados y Mariscos de Lonja",
    blurb:
      "Compramos cada mañana en la lonja de Dénia. Lo que hay en el expositor es lo que hay: pregunte a sala.",
    image: "lonja",
    dishes: [
      {
        name: "Pescado del día a la sal",
        description:
          "Dorada, lubina o dentón, según subasta. Horneado en costra de sal marina.",
        price: null,
        priceNote: "Según lonja (kg)",
        allergens: ["pescado"],
      },
      {
        name: "Rape a la marinera",
        description: "Con almendra, azafrán y patata panadera.",
        price: 26.0,
        allergens: ["pescado", "frutos-cascara", "sulfitos"],
      },
      {
        name: "Sepia de la bahía a la plancha",
        description: "Con ajo, perejil y aceite de oliva de la Marina Alta.",
        price: 19.5,
        allergens: ["moluscos"],
      },
      {
        name: "Parrillada de mariscos",
        description:
          "Gamba, cigala, langostino, mejillón y almeja fina a la brasa. Para dos personas.",
        price: 62.0,
        priceNote: "2 pers.",
        allergens: ["crustaceos", "moluscos", "sulfitos"],
        minDiners: 2,
        signature: true,
      },
      {
        name: "Calamar de potera a la andaluza",
        description: "Enharinado y frito en aceite limpio, con limón.",
        price: 18.0,
        allergens: ["moluscos", "gluten"],
      },
      {
        name: "Bogavante a la plancha",
        description: "De vivero propio, con su jugo y aceite de cebollino.",
        price: null,
        priceNote: "Según lonja (kg)",
        allergens: ["crustaceos"],
      },
    ],
  },
  {
    id: "postres",
    label: "Postres Caseros y Vinos",
    blurb:
      "Repostería de la casa y una bodega corta pero muy de aquí: Marina Alta, moscatel y blancos atlánticos.",
    image: "postres",
    dishes: [
      {
        name: "Coca de llanda de la abuela",
        description: "Bizcocho tradicional con helado de moscatel de Dénia.",
        price: 6.5,
        allergens: ["gluten", "huevo", "lacteos"],
      },
      {
        name: "Tarta de queso al horno",
        description: "Cremosa por dentro, con mermelada de níspero de Callosa.",
        price: 7.0,
        allergens: ["lacteos", "huevo", "gluten"],
      },
      {
        name: "Flan de huevo casero",
        description: "Con nata montada al momento.",
        price: 5.5,
        allergens: ["huevo", "lacteos"],
      },
      {
        name: "Sorbete de mandarina de la Marina",
        description: "Con un chorrito de cava.",
        price: 6.0,
        allergens: ["sulfitos"],
      },
      {
        name: "Blanco Marina Alta D.O. Alicante",
        description: "Moscatel seco, cítrico y salino. Copa / botella.",
        price: 4.0,
        priceNote: "copa · 18 € botella",
        allergens: ["sulfitos"],
      },
      {
        name: "Mistela de moscatel de Dénia",
        description: "Dulce natural, servida muy fría. Copa.",
        price: 4.5,
        allergens: ["sulfitos"],
      },
    ],
  },
];

/** Nota legal que acompaña a las insignias de alérgenos. */
export const ALLERGEN_DISCLAIMER =
  "Información de alérgenos orientativa. Avísenos de cualquier alergia o intolerancia al reservar y adaptaremos el plato o le indicaremos alternativas seguras.";
