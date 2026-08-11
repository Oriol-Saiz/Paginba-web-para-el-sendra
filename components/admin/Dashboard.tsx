"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import {
  IconCalendar,
  IconCheck,
  IconClock,
  IconSpark,
  IconUsers,
  IconX,
} from "@/components/ui/icons";
import { RESTAURANT } from "@/lib/data/restaurant";
import {
  RANGE_LABELS,
  filterReservations,
  groupByDate,
  summarize,
  type Filters,
  type RangePreset,
} from "@/lib/reservations/dashboard";
import {
  RESERVATION_STATUSES,
  SEATING_LABELS,
  STATUS_LABELS,
  type Reservation,
  type ReservationStatus,
} from "@/lib/reservations/types";

const STATUS_STYLES: Record<ReservationStatus, string> = {
  pendiente: "bg-terracota-500/12 text-terracota-700 border-terracota-400/40",
  confirmada: "bg-oliva-500/14 text-oliva-700 border-oliva-500/35",
  cancelada: "bg-mar-900/8 text-mar-800/60 border-mar-900/15",
  completada: "bg-mar-600/12 text-mar-700 border-mar-600/30",
};

const PRESETS: RangePreset[] = ["hoy", "manana", "semana", "proximas", "todas", "personalizado"];

const fechaGrupo = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

function formatearFecha(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return fechaGrupo.format(new Date(Date.UTC(y, m - 1, d, 12)));
}

export function Dashboard({
  initialReservations,
  today,
  ephemeralStorage,
}: {
  initialReservations: Reservation[];
  today: string;
  ephemeralStorage: boolean;
}) {
  const router = useRouter();
  const [reservations, setReservations] = useState(initialReservations);
  const [filters, setFilters] = useState<Filters>({
    preset: "proximas",
    custom: { from: today, to: "" },
    statuses: [],
    query: "",
  });
  const [busyId, setBusyId] = useState<string | null>(null);
  const [aviso, setAviso] = useState<string | null>(null);

  const summary = useMemo(() => summarize(reservations, today), [reservations, today]);
  const visible = useMemo(
    () => filterReservations(reservations, filters, today),
    [reservations, filters, today],
  );
  const grupos = useMemo(() => groupByDate(visible), [visible]);
  const comensalesVisibles = visible
    .filter((r) => r.status !== "cancelada")
    .reduce((total, r) => total + r.guests, 0);

  async function cambiarEstado(id: string, status: ReservationStatus) {
    setBusyId(id);
    setAviso(null);
    try {
      const response = await fetch(`/api/reservations/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });

      if (response.status === 401) {
        router.replace("/admin/login");
        return;
      }
      if (!response.ok) {
        setAviso("No se ha podido guardar el cambio. Inténtelo otra vez.");
        return;
      }

      const { reservation } = (await response.json()) as { reservation: Reservation };
      setReservations((current) =>
        current.map((item) => (item.id === reservation.id ? reservation : item)),
      );
    } catch {
      setAviso("Sin conexión con el servidor.");
    } finally {
      setBusyId(null);
    }
  }

  async function recargar() {
    const response = await fetch("/api/reservations", { cache: "no-store" });
    if (response.status === 401) {
      router.replace("/admin/login");
      return;
    }
    if (!response.ok) {
      setAviso("No se ha podido actualizar el listado.");
      return;
    }
    const { reservations: frescas } = (await response.json()) as {
      reservations: Reservation[];
    };
    setReservations(frescas);
    setAviso(null);
  }

  async function salir() {
    await fetch("/api/admin/session", { method: "DELETE" });
    router.replace("/admin/login");
    router.refresh();
  }

  function alternarEstado(status: ReservationStatus) {
    setFilters((current) => ({
      ...current,
      statuses: current.statuses.includes(status)
        ? current.statuses.filter((item) => item !== status)
        : [...current.statuses, status],
    }));
  }

  return (
    <div className="min-h-svh">
      <header className="sticky top-0 z-30 border-b border-arena-300/70 bg-arena-50/95 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div>
            <p className="font-display text-2xl leading-none text-mar-900">
              {RESTAURANT.name}
            </p>
            <p className="mt-1 text-[0.68rem] font-semibold tracking-[0.2em] text-terracota-600 uppercase">
              Panel de reservas
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={recargar}
              className="rounded-full border border-arena-300 px-5 py-2.5 text-sm font-medium text-mar-800 transition-colors hover:border-mar-900"
            >
              Actualizar
            </button>
            <Link
              href="/"
              className="hidden rounded-full border border-arena-300 px-5 py-2.5 text-sm font-medium text-mar-800 transition-colors hover:border-mar-900 sm:inline-block"
            >
              Ver la web
            </Link>
            <button
              type="button"
              onClick={salir}
              className="rounded-full bg-mar-900 px-5 py-2.5 text-sm font-semibold text-arena-50 transition-colors hover:bg-mar-800"
            >
              Salir
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 sm:py-10">
        {ephemeralStorage && (
          <p className="mb-6 rounded-card border border-terracota-400/40 bg-terracota-500/8 px-5 py-4 text-sm text-terracota-700">
            <strong>Atención:</strong> este despliegue no puede escribir en disco, así que
            las reservas sólo viven en memoria y se perderán al reiniciar el servidor.
            Configure una base de datos antes de usarlo con clientes reales (ver README).
          </p>
        )}

        <section aria-label="Resumen del día">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard
              icon={<IconCalendar className="h-5 w-5" />}
              label="Reservas para hoy"
              value={summary.bookingsToday}
              hint="Sin contar las canceladas"
            />
            <StatCard
              icon={<IconUsers className="h-5 w-5" />}
              label="Comensales hoy"
              value={summary.guestsToday}
              hint="Total de cubiertos previstos"
            />
            <StatCard
              icon={<IconClock className="h-5 w-5" />}
              label="Pendientes de confirmar"
              value={summary.pending}
              hint="De hoy en adelante"
              destacado={summary.pending > 0}
            />
            <StatCard
              icon={<IconSpark className="h-5 w-5" />}
              label="Comensales · 7 días"
              value={summary.guestsWeek}
              hint="Carga de la próxima semana"
            />
          </div>
        </section>

        <section aria-label="Filtros" className="mt-8 rounded-card bg-arena-50 p-5 shadow-suave sm:p-6">
          <div className="flex flex-wrap gap-2">
            {PRESETS.map((preset) => (
              <button
                key={preset}
                type="button"
                onClick={() => setFilters((current) => ({ ...current, preset }))}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                  filters.preset === preset
                    ? "bg-mar-900 text-arena-50"
                    : "border border-arena-300 text-mar-800/75 hover:border-mar-900"
                }`}
              >
                {RANGE_LABELS[preset]}
              </button>
            ))}
          </div>

          {filters.preset === "personalizado" && (
            <div className="mt-4 flex flex-wrap items-end gap-4">
              <label className="text-sm text-mar-800">
                Desde
                <input
                  type="date"
                  value={filters.custom.from}
                  onChange={(event) =>
                    setFilters((current) => ({
                      ...current,
                      custom: { ...current.custom, from: event.target.value },
                    }))
                  }
                  className="mt-1.5 block rounded-xl border border-arena-300 bg-arena-100/60 px-3.5 py-2.5"
                />
              </label>
              <label className="text-sm text-mar-800">
                Hasta
                <input
                  type="date"
                  value={filters.custom.to}
                  onChange={(event) =>
                    setFilters((current) => ({
                      ...current,
                      custom: { ...current.custom, to: event.target.value },
                    }))
                  }
                  className="mt-1.5 block rounded-xl border border-arena-300 bg-arena-100/60 px-3.5 py-2.5"
                />
              </label>
            </div>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4 border-t border-arena-200 pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold tracking-[0.16em] text-mar-800/50 uppercase">
                Estado
              </span>
              {RESERVATION_STATUSES.map((status) => {
                const activo = filters.statuses.includes(status);
                return (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={activo}
                    onClick={() => alternarEstado(status)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      activo
                        ? STATUS_STYLES[status]
                        : "border-arena-300 text-mar-800/55 hover:border-mar-900"
                    }`}
                  >
                    {STATUS_LABELS[status]}
                  </button>
                );
              })}
            </div>

            <label className="ml-auto flex-1 sm:max-w-xs">
              <span className="sr-only">Buscar por nombre, teléfono o referencia</span>
              <input
                type="search"
                value={filters.query}
                onChange={(event) =>
                  setFilters((current) => ({ ...current, query: event.target.value }))
                }
                placeholder="Buscar nombre, teléfono, referencia…"
                className="w-full rounded-full border border-arena-300 bg-arena-100/60 px-4 py-2.5 text-sm"
              />
            </label>
          </div>
        </section>

        {aviso && (
          <p
            role="alert"
            className="mt-6 rounded-card border border-terracota-400/40 bg-terracota-500/8 px-5 py-3.5 text-sm text-terracota-700"
          >
            {aviso}
          </p>
        )}

        <section aria-label="Reservas" className="mt-8">
          <div className="flex items-baseline justify-between gap-4">
            <h2 className="text-xl text-mar-900">
              {visible.length} {visible.length === 1 ? "reserva" : "reservas"}
            </h2>
            <p className="text-sm text-mar-800/60">
              {comensalesVisibles} comensales en la selección
            </p>
          </div>

          {grupos.length === 0 ? (
            <p className="mt-6 rounded-card border border-dashed border-arena-400 bg-arena-50 px-6 py-12 text-center text-mar-800/60">
              No hay reservas que encajen con estos filtros.
            </p>
          ) : (
            <div className="mt-5 space-y-8">
              {grupos.map(([fecha, delDia]) => (
                <div key={fecha}>
                  <div className="flex flex-wrap items-baseline gap-3">
                    <h3 className="text-lg text-mar-900 first-letter:uppercase">
                      {formatearFecha(fecha)}
                    </h3>
                    {fecha === today && (
                      <span className="rounded-full bg-terracota-500/12 px-2.5 py-0.5 text-[0.65rem] font-semibold tracking-wide text-terracota-600 uppercase">
                        Hoy
                      </span>
                    )}
                    <span className="text-sm text-mar-800/55">
                      {delDia
                        .filter((r) => r.status !== "cancelada")
                        .reduce((total, r) => total + r.guests, 0)}{" "}
                      comensales
                    </span>
                  </div>

                  <ul className="mt-3 space-y-3">
                    {delDia.map((reservation) => (
                      <ReservationCard
                        key={reservation.id}
                        reservation={reservation}
                        busy={busyId === reservation.id}
                        onChangeStatus={cambiarEstado}
                      />
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  hint,
  destacado = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  hint: string;
  destacado?: boolean;
}) {
  return (
    <div
      className={`rounded-card p-6 shadow-suave ${
        destacado ? "bg-terracota-500 text-arena-50" : "bg-arena-50 text-mar-900"
      }`}
    >
      <div
        className={`flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase ${
          destacado ? "text-arena-100/85" : "text-mar-800/50"
        }`}
      >
        {icon}
        {label}
      </div>
      <p className="mt-3 font-display text-5xl leading-none lining-nums tabular-nums">{value}</p>
      <p className={`mt-2 text-xs ${destacado ? "text-arena-100/75" : "text-mar-800/50"}`}>
        {hint}
      </p>
    </div>
  );
}

function ReservationCard({
  reservation,
  busy,
  onChangeStatus,
}: {
  reservation: Reservation;
  busy: boolean;
  onChangeStatus: (id: string, status: ReservationStatus) => void;
}) {
  const { status } = reservation;

  return (
    <li
      className={`rounded-card bg-arena-50 p-5 shadow-suave transition-opacity sm:p-6 ${
        busy ? "opacity-50" : ""
      } ${status === "cancelada" ? "opacity-70" : ""}`}
    >
      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="font-display text-2xl text-mar-900 lining-nums tabular-nums">
              {reservation.time}
            </span>
            <span
              className={`rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_STYLES[status]}`}
            >
              {STATUS_LABELS[status]}
            </span>
            <span className="rounded-full bg-mar-900/6 px-3 py-1 text-xs font-medium text-mar-800/70">
              {SEATING_LABELS[reservation.seating]}
            </span>
            <span className="font-mono text-xs tracking-widest text-mar-800/45">
              {reservation.reference}
            </span>
          </div>

          <p className="mt-3 text-lg font-semibold text-mar-900">
            {reservation.name}
            <span className="ml-3 text-base font-normal text-mar-800/70">
              {reservation.guests}{" "}
              {reservation.guests === 1 ? "comensal" : "comensales"}
            </span>
          </p>

          <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm text-mar-800/70">
            <a
              href={`tel:${reservation.phone.replace(/\s/g, "")}`}
              className="underline underline-offset-4 hover:text-mar-900"
            >
              {reservation.phone}
            </a>
            <a
              href={`mailto:${reservation.email}`}
              className="truncate underline underline-offset-4 hover:text-mar-900"
            >
              {reservation.email}
            </a>
          </div>

          {reservation.notes && (
            <p className="mt-3 rounded-xl border-l-2 border-terracota-400 bg-arena-100/70 px-4 py-3 text-sm text-pretty text-mar-800/85">
              {reservation.notes}
            </p>
          )}
        </div>

        <div className="flex flex-wrap gap-2 lg:shrink-0">
          {status !== "confirmada" && status !== "completada" && (
            <AccionButton
              onClick={() => onChangeStatus(reservation.id, "confirmada")}
              disabled={busy}
              tono="aceptar"
            >
              <IconCheck className="h-4 w-4" />
              Aceptar
            </AccionButton>
          )}
          {status !== "cancelada" && (
            <AccionButton
              onClick={() => onChangeStatus(reservation.id, "cancelada")}
              disabled={busy}
              tono="rechazar"
            >
              <IconX className="h-4 w-4" />
              {status === "confirmada" ? "Anular" : "Rechazar"}
            </AccionButton>
          )}
          {status === "confirmada" && (
            <AccionButton
              onClick={() => onChangeStatus(reservation.id, "completada")}
              disabled={busy}
              tono="neutro"
            >
              Servida
            </AccionButton>
          )}
          {(status === "cancelada" || status === "completada") && (
            <AccionButton
              onClick={() => onChangeStatus(reservation.id, "pendiente")}
              disabled={busy}
              tono="neutro"
            >
              Reabrir
            </AccionButton>
          )}
        </div>
      </div>
    </li>
  );
}

function AccionButton({
  children,
  onClick,
  disabled,
  tono,
}: {
  children: React.ReactNode;
  onClick: () => void;
  disabled: boolean;
  tono: "aceptar" | "rechazar" | "neutro";
}) {
  const estilos = {
    aceptar: "bg-oliva-500 text-arena-50 hover:bg-oliva-700",
    rechazar: "border border-arena-300 text-mar-800/80 hover:border-terracota-500 hover:text-terracota-600",
    neutro: "border border-arena-300 text-mar-800/80 hover:border-mar-900 hover:text-mar-900",
  }[tono];

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${estilos}`}
    >
      {children}
    </button>
  );
}
