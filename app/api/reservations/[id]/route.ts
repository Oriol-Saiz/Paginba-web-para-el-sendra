import { NextResponse } from "next/server";
import { requireSession } from "@/lib/api";
import { deleteReservation, updateReservationStatus } from "@/lib/reservations/store";
import { RESERVATION_STATUSES, type ReservationStatus } from "@/lib/reservations/types";

export const dynamic = "force-dynamic";

type Context = { params: Promise<{ id: string }> };

/** PATCH /api/reservations/:id — cambia el estado desde el panel. */
export async function PATCH(request: Request, { params }: Context) {
  const unauthorized = await requireSession();
  if (unauthorized) return unauthorized;

  const { id } = await params;

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ message: "Solicitud mal formada." }, { status: 400 });
  }

  const status = (body as { status?: unknown }).status;
  if (
    typeof status !== "string" ||
    !(RESERVATION_STATUSES as readonly string[]).includes(status)
  ) {
    return NextResponse.json({ message: "Estado no válido." }, { status: 422 });
  }

  const updated = await updateReservationStatus(id, status as ReservationStatus);
  if (!updated) {
    return NextResponse.json({ message: "Reserva no encontrada." }, { status: 404 });
  }

  return NextResponse.json({ reservation: updated });
}

/** DELETE /api/reservations/:id — borrado definitivo. */
export async function DELETE(_request: Request, { params }: Context) {
  const unauthorized = await requireSession();
  if (unauthorized) return unauthorized;

  const { id } = await params;
  const deleted = await deleteReservation(id);
  if (!deleted) {
    return NextResponse.json({ message: "Reserva no encontrada." }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
