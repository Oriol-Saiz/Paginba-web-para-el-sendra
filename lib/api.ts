import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { SESSION_COOKIE, verifySessionToken } from "./auth";

/** Corta la petición con 401 si quien llama no tiene sesión de administración. */
export async function requireSession(): Promise<NextResponse | null> {
  const store = await cookies();
  const valid = await verifySessionToken(store.get(SESSION_COOKIE)?.value);
  if (valid) return null;
  return NextResponse.json({ message: "No autorizado." }, { status: 401 });
}

/**
 * Limitador de peticiones en memoria.
 *
 * Frena el spam del formulario público sin añadir dependencias. Al ser por
 * instancia, en un despliegue con varias no es una garantía dura; para eso
 * hace falta un contador compartido (Redis/Upstash). Ver README.
 */
const hits = new Map<string, number[]>();

export function rateLimit(
  key: string,
  { limit, windowMs }: { limit: number; windowMs: number },
): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < windowMs);

  if (recent.length >= limit) {
    hits.set(key, recent);
    return false;
  }

  recent.push(now);
  hits.set(key, recent);

  // Poda ocasional para que el mapa no crezca sin límite.
  if (hits.size > 2000) {
    for (const [entry, times] of hits) {
      if (times.every((time) => now - time >= windowMs)) hits.delete(entry);
    }
  }

  return true;
}

/** IP del cliente detrás del proxy de Vercel/Netlify. */
export function clientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "desconocida";
}
