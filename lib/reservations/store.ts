import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import type { ServiceKey } from "@/lib/data/restaurant";
import {
  RESERVATION_STATUSES,
  type Reservation,
  type ReservationInput,
  type ReservationStatus,
} from "./types";

/**
 * Almacen de reservas.
 *
 * Implementacion por defecto: un JSON en `.data/reservations.json`, suficiente
 * para desarrollo local y para un `next start` en un servidor propio (VPS,
 * Docker, Raspberry en el propio local).
 *
 * En plataformas serverless (Vercel, Netlify Functions) el sistema de ficheros
 * es de solo lectura y efimero: el modulo lo detecta, avisa por consola una
 * sola vez y sigue funcionando en memoria para no tumbar la web. Para
 * produccion real ahi, sustituir `readAll`/`writeAll` por una base de datos.
 * Ver README > "Persistencia de las reservas".
 */

const DATA_DIR = path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "reservations.json");

let memoryCache: Reservation[] | null = null;
let usingMemoryFallback = false;
/** Cola de escritura: serializa las operaciones para evitar carreras. */
let writeQueue: Promise<unknown> = Promise.resolve();

function warnFallbackOnce(error: unknown) {
  if (usingMemoryFallback) return;
  usingMemoryFallback = true;
  console.warn(
    "[reservas] No se puede escribir en disco; usando almacenamiento en memoria. " +
      "Las reservas se perderán al reiniciar. Configure una base de datos para producción.",
    error instanceof Error ? error.message : error,
  );
}

function isReservation(value: unknown): value is Reservation {
  if (!value || typeof value !== "object") return false;
  const r = value as Record<string, unknown>;
  return (
    typeof r.id === "string" &&
    typeof r.date === "string" &&
    typeof r.time === "string" &&
    typeof r.guests === "number" &&
    typeof r.status === "string" &&
    (RESERVATION_STATUSES as readonly string[]).includes(r.status)
  );
}

async function readAll(): Promise<Reservation[]> {
  if (memoryCache) return memoryCache;
  try {
    const raw = await readFile(DATA_FILE, "utf8");
    const parsed: unknown = JSON.parse(raw);
    memoryCache = Array.isArray(parsed) ? parsed.filter(isReservation) : [];
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code !== "ENOENT") warnFallbackOnce(error);
    memoryCache = [];
  }
  return memoryCache;
}

async function writeAll(reservations: Reservation[]): Promise<void> {
  memoryCache = reservations;
  if (usingMemoryFallback) return;
  try {
    await mkdir(DATA_DIR, { recursive: true });
    // Escritura atómica: un fallo a media escritura no deja el JSON corrupto.
    const tmp = `${DATA_FILE}.${process.pid}.tmp`;
    await writeFile(tmp, JSON.stringify(reservations, null, 2), "utf8");
    await rename(tmp, DATA_FILE);
  } catch (error) {
    warnFallbackOnce(error);
  }
}

/** Encola una operación de lectura-modificación-escritura. */
function enqueue<T>(operation: () => Promise<T>): Promise<T> {
  const next = writeQueue.then(operation, operation);
  // La cola no debe romperse aunque una operación falle.
  writeQueue = next.catch(() => undefined);
  return next;
}

/** Referencia corta y legible por teléfono, p. ej. "SN-7K4Q". */
function buildReference(): string {
  const alphabet = "ACDEFGHJKLMNPQRTUVWXY34679";
  let code = "";
  for (let i = 0; i < 4; i += 1) {
    code += alphabet[Math.floor(Math.random() * alphabet.length)];
  }
  return `SN-${code}`;
}

export async function listReservations(): Promise<Reservation[]> {
  const all = await readAll();
  return [...all].sort((a, b) => {
    const byDate = a.date.localeCompare(b.date);
    if (byDate !== 0) return byDate;
    return a.time.localeCompare(b.time);
  });
}

export async function createReservation(
  input: ReservationInput & { service: ServiceKey },
): Promise<Reservation> {
  return enqueue(async () => {
    const all = await readAll();
    const now = new Date().toISOString();
    const reservation: Reservation = {
      ...input,
      id: randomUUID(),
      status: "pendiente",
      reference: buildReference(),
      createdAt: now,
      updatedAt: now,
    };
    await writeAll([...all, reservation]);
    return reservation;
  });
}

export async function updateReservationStatus(
  id: string,
  status: ReservationStatus,
): Promise<Reservation | null> {
  return enqueue(async () => {
    const all = await readAll();
    const index = all.findIndex((r) => r.id === id);
    if (index === -1) return null;
    const updated: Reservation = {
      ...all[index],
      status,
      updatedAt: new Date().toISOString(),
    };
    const next = [...all];
    next[index] = updated;
    await writeAll(next);
    return updated;
  });
}

export async function deleteReservation(id: string): Promise<boolean> {
  return enqueue(async () => {
    const all = await readAll();
    const next = all.filter((r) => r.id !== id);
    if (next.length === all.length) return false;
    await writeAll(next);
    return true;
  });
}

/** True si las reservas sólo viven en memoria (el panel lo avisa al dueño). */
export function isEphemeralStorage(): boolean {
  return usingMemoryFallback;
}
