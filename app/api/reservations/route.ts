import { NextResponse } from "next/server";
import { clientIp, rateLimit, requireSession } from "@/lib/api";
import { createReservation, listReservations } from "@/lib/reservations/store";
import { validateReservation } from "@/lib/reservations/validation";

/** El almacén escribe en disco: nada de cachear estas rutas. */
export const dynamic = "force-dynamic";

/** POST /api/reservations — alta pública desde el formulario. */
export async function POST(request: Request) {
  if (!rateLimit(`reserva:${clientIp(request)}`, { limit: 6, windowMs: 10 * 60 * 1000 })) {
    return NextResponse.json(
      {
        message:
          "Ha enviado varias solicitudes seguidas. Espere unos minutos o llámenos por teléfono.",
      },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Solicitud mal formada." }, { status: 400 });
  }

  const result = validateReservation(body);
  if (!result.ok) {
    return NextResponse.json(
      { message: "Revise los datos marcados.", errors: result.errors },
      { status: 422 },
    );
  }

  try {
    const reservation = await createReservation(result.value);
    // Sólo se devuelve lo que el cliente necesita ver.
    return NextResponse.json(
      {
        message: "Reserva registrada.",
        reservation: {
          reference: reservation.reference,
          date: reservation.date,
          time: reservation.time,
          guests: reservation.guests,
          status: reservation.status,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("[reservas] Error al crear la reserva", error);
    return NextResponse.json(
      {
        message:
          "No hemos podido guardar la reserva. Inténtelo de nuevo o llámenos por teléfono.",
      },
      { status: 500 },
    );
  }
}

/** GET /api/reservations — listado completo para el panel del dueño. */
export async function GET() {
  const unauthorized = await requireSession();
  if (unauthorized) return unauthorized;

  const reservations = await listReservations();
  return NextResponse.json({ reservations });
}
