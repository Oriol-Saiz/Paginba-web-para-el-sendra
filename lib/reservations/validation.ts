import {
  BOOKING_WINDOW_DAYS,
  HOURS_BY_WEEKDAY,
  MAX_GUESTS_ONLINE,
  TIME_SLOTS,
  type ServiceKey,
} from "@/lib/data/restaurant";
import { SEATING_OPTIONS, type ReservationInput, type Seating } from "./types";

export type ValidationResult =
  | { ok: true; value: ReservationInput & { service: ServiceKey } }
  | { ok: false; errors: Record<string, string> };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;
/** Teléfonos ES e internacionales: 9-15 dígitos, admite +, espacios y guiones. */
const PHONE_RE = /^\+?[\d\s().-]{9,20}$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;

const MAX_NOTES = 600;

function str(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

/**
 * Convierte `YYYY-MM-DD` en una fecha a mediodía UTC.
 * El mediodía evita que los desfases de zona horaria muevan el día.
 */
export function parseLocalDate(iso: string): Date | null {
  if (!DATE_RE.test(iso)) return null;
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d, 12));
  if (
    date.getUTCFullYear() !== y ||
    date.getUTCMonth() !== m - 1 ||
    date.getUTCDate() !== d
  ) {
    return null;
  }
  return date;
}

/** Suma días a una fecha `YYYY-MM-DD` sin salirse del calendario. */
export function addDays(iso: string, days: number): string {
  const [y, m, d] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(y, m - 1, d));
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

/** Hoy en `YYYY-MM-DD`, según la zona horaria de Madrid (la del restaurante). */
export function todayInMadrid(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Madrid",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/** A qué servicio pertenece una hora dada, o null si no es una franja válida. */
export function serviceForTime(time: string): ServiceKey | null {
  if (TIME_SLOTS.comida.includes(time)) return "comida";
  if (TIME_SLOTS.cena.includes(time)) return "cena";
  return null;
}

/** Franjas realmente disponibles para una fecha, según el horario semanal. */
export function availableSlots(dateIso: string): { key: ServiceKey; label: string; times: string[] }[] {
  const date = parseLocalDate(dateIso);
  if (!date) return [];
  const day = HOURS_BY_WEEKDAY.get(date.getUTCDay());
  if (!day) return [];
  return day.services.map((s) => ({
    key: s.key,
    label: `${s.label} · ${s.from} – ${s.to}`,
    times: TIME_SLOTS[s.key],
  }));
}

/**
 * Valida y normaliza el cuerpo de una petición de reserva.
 * Se ejecuta en el servidor: nunca confiar sólo en la validación del navegador.
 */
export function validateReservation(body: unknown): ValidationResult {
  const errors: Record<string, string> = {};
  const raw = (body ?? {}) as Record<string, unknown>;

  const name = str(raw.name);
  if (name.length < 2) errors.name = "Indíquenos su nombre y apellido.";
  else if (name.length > 80) errors.name = "El nombre es demasiado largo.";

  const phone = str(raw.phone);
  if (!PHONE_RE.test(phone)) {
    errors.phone = "Necesitamos un teléfono válido para poder confirmarle la mesa.";
  }

  const email = str(raw.email);
  if (!EMAIL_RE.test(email)) errors.email = "Revise el correo electrónico.";

  const guestsNumber = Number(raw.guests);
  const guests = Number.isInteger(guestsNumber) ? guestsNumber : NaN;
  if (!Number.isFinite(guests) || guests < 1) {
    errors.guests = "Indique cuántos van a ser.";
  } else if (guests > MAX_GUESTS_ONLINE) {
    errors.guests = `Para grupos de más de ${MAX_GUESTS_ONLINE} personas, llámenos y lo organizamos con usted.`;
  }

  const seating = str(raw.seating) as Seating;
  if (!SEATING_OPTIONS.includes(seating)) {
    errors.seating = "Elija dónde prefiere sentarse.";
  }

  const date = str(raw.date);
  const parsedDate = parseLocalDate(date);
  const today = todayInMadrid();
  if (!parsedDate) {
    errors.date = "Elija una fecha válida.";
  } else if (date < today) {
    errors.date = "Esa fecha ya ha pasado.";
  } else {
    const limit = new Date(Date.now() + BOOKING_WINDOW_DAYS * 86_400_000);
    if (parsedDate.getTime() > limit.getTime()) {
      errors.date = `De momento aceptamos reservas hasta ${BOOKING_WINDOW_DAYS} días vista.`;
    } else if ((HOURS_BY_WEEKDAY.get(parsedDate.getUTCDay())?.services.length ?? 0) === 0) {
      errors.date = "Ese día cerramos. Elija otra fecha, por favor.";
    }
  }

  const time = str(raw.time);
  const service = serviceForTime(time);
  if (!TIME_RE.test(time) || !service) {
    errors.time = "Elija una hora de las disponibles.";
  } else if (parsedDate && !errors.date) {
    const openServices = HOURS_BY_WEEKDAY.get(parsedDate.getUTCDay())?.services ?? [];
    if (!openServices.some((s) => s.key === service)) {
      errors.time = "Ese día no ofrecemos ese servicio. Pruebe con otra franja.";
    }
  }

  const notes = str(raw.notes);
  if (notes.length > MAX_NOTES) {
    errors.notes = `Las peticiones especiales no pueden superar los ${MAX_NOTES} caracteres.`;
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    value: {
      name,
      phone,
      email: email.toLowerCase(),
      guests,
      seating,
      date,
      time,
      notes,
      service: service as ServiceKey,
    },
  };
}
