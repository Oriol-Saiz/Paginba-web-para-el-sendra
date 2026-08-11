/**
 * Datos maestros del negocio.
 *
 * Este es el UNICO sitio donde viven telefono, direccion, horarios y redes.
 * Cambiar aqui actualiza cabecera, pie, seccion de contacto, datos
 * estructurados de SEO y los enlaces de WhatsApp / click-to-call.
 */

export const RESTAURANT = {
  name: "Restaurante Sendra",
  tagline: "Tradición marinera y arroces a la orilla del mar desde Dénia.",
  shortDescription:
    "Arroces, salazones y pescado de lonja en Les Rotes, con el Mediterráneo a un paso de la mesa.",

  address: {
    street: "Carrer Fènix, 15",
    area: "Les Rotes",
    postalCode: "03700",
    city: "Dénia",
    province: "Alicante",
    country: "España",
    get full() {
      return `${this.street}, ${this.postalCode} ${this.city}, ${this.province}`;
    },
  },

  /** Coordenadas aproximadas de Les Rotes (Dénia) para el mapa. */
  geo: { lat: 38.8281, lng: 0.1231 },

  /** Formato E.164 para tel: y wa.me — sin espacios ni signos. */
  phoneE164: "+34965780000",
  /** Formato legible para mostrar en pantalla. */
  phoneDisplay: "+34 965 78 00 00",
  /** wa.me exige el numero sin "+". */
  get whatsappNumber() {
    return this.phoneE164.replace("+", "");
  },
  email: "reservas@restaurantesendra.com",

  social: {
    instagram: "https://www.instagram.com/",
    googleMaps: "https://maps.google.com/?q=Carrer+Fenix+15+Denia",
    tripadvisor: "https://www.tripadvisor.es/",
  },

  rating: {
    score: 4.6,
    count: 812,
    source: "Google Reviews",
  },
} as const;

export type ServiceKey = "comida" | "cena";

export type DaySchedule = {
  /** 0 = domingo … 6 = sábado, igual que Date.getDay(). */
  weekday: number;
  label: string;
  /** Lista vacía = cerrado ese día. */
  services: { key: ServiceKey; label: string; from: string; to: string }[];
};

const LUNCH = { key: "comida" as const, label: "Comida", from: "13:00", to: "16:30" };
const DINNER = { key: "cena" as const, label: "Cena", from: "20:00", to: "23:30" };

export const OPENING_HOURS: DaySchedule[] = [
  { weekday: 1, label: "Lunes", services: [] },
  { weekday: 2, label: "Martes", services: [LUNCH] },
  { weekday: 3, label: "Miércoles", services: [LUNCH, DINNER] },
  { weekday: 4, label: "Jueves", services: [LUNCH, DINNER] },
  { weekday: 5, label: "Viernes", services: [LUNCH, DINNER] },
  { weekday: 6, label: "Sábado", services: [LUNCH, DINNER] },
  { weekday: 0, label: "Domingo", services: [LUNCH] },
];

/** Horarios indexados por día de la semana, para validar reservas. */
export const HOURS_BY_WEEKDAY = new Map(OPENING_HOURS.map((d) => [d.weekday, d]));

/** Franjas horarias ofrecidas en el formulario de reserva. */
export const TIME_SLOTS: Record<ServiceKey, string[]> = {
  comida: ["13:00", "13:30", "14:00", "14:30", "15:00", "15:30"],
  cena: ["20:00", "20:30", "21:00", "21:30", "22:00"],
};

export const MAX_GUESTS_ONLINE = 12;

/** Cuántos días hacia delante se puede reservar desde la web. */
export const BOOKING_WINDOW_DAYS = 90;
