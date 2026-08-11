import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/api";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE_SECONDS,
  createSessionToken,
  isAuthConfigured,
  sessionCookieOptions,
  verifyPassword,
} from "@/lib/auth";

export const dynamic = "force-dynamic";

/** POST /api/admin/session — iniciar sesión en el panel. */
export async function POST(request: Request) {
  // Freno a la fuerza bruta: 8 intentos cada cuarto de hora por IP.
  if (!rateLimit(`login:${clientIp(request)}`, { limit: 8, windowMs: 15 * 60 * 1000 })) {
    return NextResponse.json(
      { message: "Demasiados intentos. Vuelva a probar en unos minutos." },
      { status: 429 },
    );
  }

  if (!isAuthConfigured()) {
    console.error("[admin] Falta ADMIN_PASSWORD: el panel queda cerrado.");
    return NextResponse.json(
      { message: "El panel no está configurado. Avise al administrador del sitio." },
      { status: 503 },
    );
  }

  let password = "";
  try {
    const body = (await request.json()) as { password?: unknown };
    password = typeof body.password === "string" ? body.password : "";
  } catch {
    return NextResponse.json({ message: "Solicitud mal formada." }, { status: 400 });
  }

  if (!(await verifyPassword(password))) {
    return NextResponse.json({ message: "Contraseña incorrecta." }, { status: 401 });
  }

  const token = await createSessionToken();
  if (!token) {
    return NextResponse.json({ message: "No se pudo iniciar sesión." }, { status: 500 });
  }

  const store = await cookies();
  store.set(SESSION_COOKIE, token, sessionCookieOptions(SESSION_MAX_AGE_SECONDS));

  return NextResponse.json({ ok: true });
}

/** DELETE /api/admin/session — cerrar sesión. */
export async function DELETE() {
  const store = await cookies();
  store.set(SESSION_COOKIE, "", sessionCookieOptions(0));
  return NextResponse.json({ ok: true });
}
