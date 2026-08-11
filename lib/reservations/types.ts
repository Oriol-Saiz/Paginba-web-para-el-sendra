export const RESERVATION_STATUSES = [
  "pendiente",
  "confirmada",
  "cancelada",
  "completada",
] as const;

export type ReservationStatus = (typeof RESERVATION_STATUSES)[number];

export const SEATING_OPTIONS = ["terraza", "interior", "indiferente"] as const;
export type Seating = (typeof SEATING_OPTIONS)[number];

export type Reservation = {
  id: string;
  /** Fecha del servicio en formato ISO local `YYYY-MM-DD`. */
  date: string;
  /** Hora `HH:MM` en 24 h. */
  time: string;
  service: "comida" | "cena";
  guests: number;
  seating: Seating;
  name: string;
  phone: string;
  email: string;
  notes: string;
  status: ReservationStatus;
  /** Código corto que se enseña al cliente al confirmar el envío. */
  reference: string;
  createdAt: string;
  updatedAt: string;
};

/** Lo que envía el formulario público. El resto lo pone el servidor. */
export type ReservationInput = Omit<
  Reservation,
  "id" | "status" | "reference" | "createdAt" | "updatedAt" | "service"
>;

export const STATUS_LABELS: Record<ReservationStatus, string> = {
  pendiente: "Pendiente",
  confirmada: "Confirmada",
  cancelada: "Cancelada",
  completada: "Completada",
};

export const SEATING_LABELS: Record<Seating, string> = {
  terraza: "Terraza",
  interior: "Interior",
  indiferente: "Indiferente",
};
