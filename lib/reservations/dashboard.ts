import { addDays } from "./validation";
import type { Reservation, ReservationStatus } from "./types";

export { addDays };

/**
 * Logica pura del panel: filtros y resumenes.
 *
 * Se mantiene aparte de la interfaz para poder razonarla (y probarla) sin
 * montar React.
 */

export type RangePreset = "hoy" | "manana" | "semana" | "proximas" | "todas" | "personalizado";

export const RANGE_LABELS: Record<RangePreset, string> = {
  hoy: "Hoy",
  manana: "Mañana",
  semana: "Próximos 7 días",
  proximas: "Todas las futuras",
  todas: "Historial completo",
  personalizado: "Fechas concretas",
};

/** Rango [desde, hasta] que cubre un preset. `null` = sin límite por ese lado. */
export function resolveRange(
  preset: RangePreset,
  today: string,
  custom: { from: string; to: string },
): { from: string | null; to: string | null } {
  switch (preset) {
    case "hoy":
      return { from: today, to: today };
    case "manana": {
      const tomorrow = addDays(today, 1);
      return { from: tomorrow, to: tomorrow };
    }
    case "semana":
      return { from: today, to: addDays(today, 6) };
    case "proximas":
      return { from: today, to: null };
    case "todas":
      return { from: null, to: null };
    case "personalizado":
      return { from: custom.from || null, to: custom.to || null };
  }
}

export type Filters = {
  preset: RangePreset;
  custom: { from: string; to: string };
  statuses: ReservationStatus[];
  query: string;
};

export function filterReservations(
  reservations: Reservation[],
  filters: Filters,
  today: string,
): Reservation[] {
  const { from, to } = resolveRange(filters.preset, today, filters.custom);
  const query = filters.query.trim().toLowerCase();

  return reservations.filter((reservation) => {
    if (from && reservation.date < from) return false;
    if (to && reservation.date > to) return false;
    if (filters.statuses.length > 0 && !filters.statuses.includes(reservation.status)) {
      return false;
    }
    if (query) {
      const haystack = [
        reservation.name,
        reservation.phone,
        reservation.email,
        reservation.reference,
        reservation.notes,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(query)) return false;
    }
    return true;
  });
}

export type Summary = {
  bookingsToday: number;
  guestsToday: number;
  pending: number;
  guestsWeek: number;
};

/**
 * Resumen del día. Las canceladas no cuentan: al dueño le importa cuánta
 * gente se va a sentar de verdad.
 */
export function summarize(reservations: Reservation[], today: string): Summary {
  const weekEnd = addDays(today, 6);
  let bookingsToday = 0;
  let guestsToday = 0;
  let pending = 0;
  let guestsWeek = 0;

  for (const reservation of reservations) {
    const active = reservation.status !== "cancelada";

    if (reservation.date === today && active) {
      bookingsToday += 1;
      guestsToday += reservation.guests;
    }
    if (reservation.status === "pendiente" && reservation.date >= today) {
      pending += 1;
    }
    if (active && reservation.date >= today && reservation.date <= weekEnd) {
      guestsWeek += reservation.guests;
    }
  }

  return { bookingsToday, guestsToday, pending, guestsWeek };
}

/** Agrupa por fecha conservando el orden recibido. */
export function groupByDate(reservations: Reservation[]): [string, Reservation[]][] {
  const groups = new Map<string, Reservation[]>();
  for (const reservation of reservations) {
    const bucket = groups.get(reservation.date);
    if (bucket) bucket.push(reservation);
    else groups.set(reservation.date, [reservation]);
  }
  return [...groups.entries()];
}
