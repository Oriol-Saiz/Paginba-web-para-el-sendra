/**
 * Autenticacion del panel del dueno.
 *
 * Una sola contrasena compartida (la del restaurante) que se cambia por una
 * cookie de sesion firmada con HMAC-SHA256. No se guarda ningun usuario en
 * base de datos: para un panel de una sola persona es suficiente y no anade
 * superficie de ataque.
 *
 * Se usa Web Crypto (no `node:crypto`) para que el mismo modulo funcione tanto
 * en el runtime de Node como en el middleware (edge).
 *
 * Variables de entorno:
 *   ADMIN_PASSWORD  contrasena del panel  (obligatoria en produccion)
 *   AUTH_SECRET     secreto de firma      (obligatorio en produccion)
 */

export const SESSION_COOKIE = "sendra_session";
/** Duración de la sesión: una jornada larga de servicio. */
export const SESSION_MAX_AGE_SECONDS = 12 * 60 * 60;

/** Contraseña usada sólo en desarrollo cuando no hay ADMIN_PASSWORD. */
const DEV_PASSWORD = "sendra2024";

const encoder = new TextEncoder();

function isProduction(): boolean {
  return process.env.NODE_ENV === "production";
}

/** `null` en producción sin configurar: en ese caso no se permite entrar. */
function getAdminPassword(): string | null {
  const configured = process.env.ADMIN_PASSWORD?.trim();
  if (configured) return configured;
  if (isProduction()) return null;
  return DEV_PASSWORD;
}

function getSecret(): string | null {
  const configured = process.env.AUTH_SECRET?.trim();
  if (configured) return configured;
  const password = getAdminPassword();
  if (!password) return null;
  // Sin AUTH_SECRET, la firma se deriva de la contraseña. Sirve para
  // desarrollo; en producción conviene un AUTH_SECRET propio para poder
  // rotar la contraseña sin invalidar nada más.
  return `sendra::${password}`;
}

/** True si falta configuración obligatoria y el panel debe quedar cerrado. */
export function isAuthConfigured(): boolean {
  return getAdminPassword() !== null;
}

function toBase64Url(bytes: ArrayBuffer): string {
  let binary = "";
  const view = new Uint8Array(bytes);
  for (const byte of view) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

async function sign(payload: string, secret: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    encoder.encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign("HMAC", key, encoder.encode(payload));
  return toBase64Url(signature);
}

/** Comparación en tiempo constante: no filtra información por la duración. */
function timingSafeEqual(a: string, b: string): boolean {
  const bytesA = encoder.encode(a);
  const bytesB = encoder.encode(b);
  // La longitud sí se filtra, pero eso no revela nada útil de un HMAC.
  if (bytesA.length !== bytesB.length) return false;
  let diff = 0;
  for (let i = 0; i < bytesA.length; i += 1) diff |= bytesA[i] ^ bytesB[i];
  return diff === 0;
}

export async function verifyPassword(candidate: string): Promise<boolean> {
  const password = getAdminPassword();
  const secret = getSecret();
  if (!password || !secret) return false;
  // Se comparan los HMAC en lugar de las cadenas: iguala las longitudes y
  // evita comparar el secreto en claro.
  const [expected, provided] = await Promise.all([
    sign(password, secret),
    sign(candidate, secret),
  ]);
  return timingSafeEqual(expected, provided);
}

/** Crea el valor de cookie `<expira>.<firma>`. */
export async function createSessionToken(): Promise<string | null> {
  const secret = getSecret();
  if (!secret) return null;
  const expiresAt = Date.now() + SESSION_MAX_AGE_SECONDS * 1000;
  const payload = String(expiresAt);
  return `${payload}.${await sign(payload, secret)}`;
}

export async function verifySessionToken(token: string | undefined): Promise<boolean> {
  if (!token) return false;
  const secret = getSecret();
  if (!secret) return false;

  const separator = token.lastIndexOf(".");
  if (separator <= 0) return false;

  const payload = token.slice(0, separator);
  const signature = token.slice(separator + 1);

  const expiresAt = Number(payload);
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now()) return false;

  return timingSafeEqual(await sign(payload, secret), signature);
}

/** Opciones de cookie compartidas por el login y el logout. */
export function sessionCookieOptions(maxAge: number) {
  return {
    httpOnly: true,
    sameSite: "lax" as const,
    secure: isProduction(),
    path: "/",
    maxAge,
  };
}
