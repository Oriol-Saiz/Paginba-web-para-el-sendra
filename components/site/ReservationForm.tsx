"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Figure } from "@/components/ui/Figure";
import { Reveal } from "@/components/ui/Reveal";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import {
  IconCalendar,
  IconCheck,
  IconClock,
  IconPhone,
  IconUsers,
  IconWhatsapp,
} from "@/components/ui/icons";
import { BOOKING_WINDOW_DAYS, MAX_GUESTS_ONLINE, RESTAURANT } from "@/lib/data/restaurant";
import { addDays, availableSlots } from "@/lib/reservations/validation";
import { SEATING_OPTIONS, SEATING_LABELS, type Seating } from "@/lib/reservations/types";

type Estado =
  | { fase: "editando" }
  | { fase: "enviando" }
  | { fase: "hecho"; referencia: string }
  | { fase: "error"; mensaje: string };

const SEATING_HINTS: Record<Seating, string> = {
  terraza: "Al aire libre, sobre la cala. Sujeta al tiempo.",
  interior: "Comedor con ventanales y vistas al mar.",
  indiferente: "Nos encargamos de darle la mejor mesa libre.",
};

const fechaLarga = new Intl.DateTimeFormat("es-ES", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "UTC",
});

function formatearFecha(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return fechaLarga.format(new Date(Date.UTC(y, m - 1, d, 12)));
}

/**
 * `hoy` llega calculado desde el servidor (zona horaria del restaurante), no
 * del reloj del navegador: así el formulario no depende de en qué huso esté el
 * cliente y el HTML del servidor y el del cliente coinciden siempre.
 */
export function ReservationForm({ hoy }: { hoy: string }) {
  const maximo = useMemo(() => addDays(hoy, BOOKING_WINDOW_DAYS), [hoy]);

  const [date, setDate] = useState(hoy);
  const [time, setTime] = useState("");
  const [guests, setGuests] = useState(2);
  const [seating, setSeating] = useState<Seating>("terraza");
  const [notes, setNotes] = useState("");
  const [consent, setConsent] = useState(false);
  const [estado, setEstado] = useState<Estado>({ fase: "editando" });
  const [errores, setErrores] = useState<Record<string, string>>({});
  const confirmacionRef = useRef<HTMLDivElement>(null);

  const servicios = useMemo(() => availableSlots(date), [date]);
  const cerrado = servicios.length === 0;

  /*
    Al confirmar, el formulario (muy alto) se sustituye por una tarjeta corta:
    la página encoge y el usuario se quedaría mirando otra sección sin haber
    visto el acuse. Se lleva la vista al mensaje y se le da el foco, que además
    hace que los lectores de pantalla lo anuncien.
  */
  useEffect(() => {
    if (estado.fase !== "hecho") return;
    document.getElementById("reservas")?.scrollIntoView({ block: "start" });
    confirmacionRef.current?.focus();
  }, [estado.fase]);

  function cambiarFecha(valor: string) {
    setDate(valor);
    // La hora elegida puede no existir en el nuevo día: se limpia siempre.
    setTime("");
  }

  async function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (estado.fase === "enviando") return;

    const form = event.currentTarget;
    const datos = new FormData(form);

    setEstado({ fase: "enviando" });
    setErrores({});

    try {
      const respuesta = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date,
          time,
          guests,
          seating,
          notes,
          name: String(datos.get("name") ?? ""),
          phone: String(datos.get("phone") ?? ""),
          email: String(datos.get("email") ?? ""),
        }),
      });

      const cuerpo = await respuesta.json().catch(() => ({}));

      if (!respuesta.ok) {
        setErrores(cuerpo.errors ?? {});
        setEstado({
          fase: "error",
          mensaje:
            cuerpo.message ??
            "No hemos podido registrar la reserva. Revise los datos marcados.",
        });
        return;
      }

      setEstado({ fase: "hecho", referencia: cuerpo.reservation.reference });
      form.reset();
      setNotes("");
      setConsent(false);
    } catch {
      setEstado({
        fase: "error",
        mensaje:
          "No hay conexión con el servidor. Puede llamarnos y le damos la mesa por teléfono.",
      });
    }
  }

  if (estado.fase === "hecho") {
    return (
      <Section id="reservas" className="bg-arena-100">
        <Container>
          <div
            ref={confirmacionRef}
            tabIndex={-1}
            role="status"
            className="mx-auto max-w-xl animate-emerger rounded-card bg-arena-50 p-9 text-center shadow-elevada outline-none sm:p-12"
          >
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-oliva-500/15 text-oliva-700">
              <IconCheck className="h-8 w-8" />
            </span>
            <h2 className="mt-6 text-3xl text-mar-900">Solicitud recibida</h2>
            <p className="mt-4 leading-relaxed text-pretty text-mar-800/75">
              Gracias. Hemos apuntado su mesa para el{" "}
              <strong className="text-mar-900">{formatearFecha(date)}</strong> a las{" "}
              <strong className="text-mar-900">{time}</strong>, {guests}{" "}
              {guests === 1 ? "comensal" : "comensales"}. Le confirmaremos por teléfono o
              correo en cuanto la revisemos en sala.
            </p>
            <p className="mt-6 inline-block rounded-full bg-mar-900 px-6 py-2.5 font-mono text-sm tracking-widest text-arena-50">
              {estado.referencia}
            </p>
            <p className="mt-3 text-xs text-mar-800/55">
              Guarde esta referencia por si necesita cambiar o anular la reserva.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={`tel:${RESTAURANT.phoneE164}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-terracota-500 px-6 py-3 text-sm font-semibold text-arena-50 transition-colors hover:bg-terracota-600"
              >
                <IconPhone className="h-4 w-4" />
                Llamar al restaurante
              </a>
              <button
                type="button"
                onClick={() => setEstado({ fase: "editando" })}
                className="rounded-full border border-arena-300 px-6 py-3 text-sm font-semibold text-mar-800 transition-colors hover:border-mar-900"
              >
                Hacer otra reserva
              </button>
            </div>
          </div>
        </Container>
      </Section>
    );
  }

  const enviando = estado.fase === "enviando";

  return (
    <Section id="reservas" className="bg-arena-100">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow="Reservas"
              title="Reserve su mesa"
              intro="Rellene el formulario y le confirmamos en el mismo día. Para grupos grandes, comuniones o mesas con vistas concretas, mejor llámenos."
            />

            <form onSubmit={enviar} noValidate className="mt-10 space-y-9">
              {/* ---- Fecha ---- */}
              <fieldset>
                <legend className="flex items-center gap-2 text-sm font-semibold text-mar-900">
                  <IconCalendar className="h-4 w-4 text-terracota-500" />
                  ¿Qué día?
                </legend>
                <input
                  type="date"
                  name="date"
                  value={date}
                  min={hoy}
                  max={maximo}
                  required
                  onChange={(event) => cambiarFecha(event.target.value)}
                  className="mt-3 w-full rounded-xl border border-arena-300 bg-arena-50 px-4 py-3.5 text-mar-900 transition-colors focus:border-terracota-400 sm:max-w-xs"
                />
                {date && !cerrado && (
                  <p className="mt-2 text-sm text-mar-800/60 first-letter:uppercase">
                    {formatearFecha(date)}
                  </p>
                )}
                {errores.date && <MensajeError texto={errores.date} />}
              </fieldset>

              {/* ---- Franja horaria ---- */}
              <fieldset>
                <legend className="flex items-center gap-2 text-sm font-semibold text-mar-900">
                  <IconClock className="h-4 w-4 text-terracota-500" />
                  ¿A qué hora?
                </legend>

                {cerrado ? (
                  <p className="mt-3 rounded-xl border border-dashed border-arena-400 bg-arena-50 px-4 py-4 text-sm text-mar-800/70">
                    Ese día cerramos. Elija otra fecha y le mostramos las horas
                    disponibles.
                  </p>
                ) : (
                  <div className="mt-3 space-y-5">
                    {servicios.map((servicio) => (
                      <div key={servicio.key}>
                        <p className="text-xs font-semibold tracking-[0.16em] text-mar-800/50 uppercase">
                          {servicio.label}
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-2">
                          {servicio.times.map((hora) => {
                            const elegida = time === hora;
                            return (
                              <button
                                key={hora}
                                type="button"
                                onClick={() => setTime(hora)}
                                aria-pressed={elegida}
                                className={`rounded-full px-5 py-2.5 text-sm font-medium tabular-nums transition-all ${
                                  elegida
                                    ? "bg-mar-900 text-arena-50 shadow-suave"
                                    : "border border-arena-300 bg-arena-50 text-mar-800 hover:border-mar-900"
                                }`}
                              >
                                {hora}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
                {errores.time && <MensajeError texto={errores.time} />}
              </fieldset>

              {/* ---- Comensales ---- */}
              <fieldset>
                <legend className="flex items-center gap-2 text-sm font-semibold text-mar-900">
                  <IconUsers className="h-4 w-4 text-terracota-500" />
                  ¿Cuántos van a ser?
                </legend>
                <div className="mt-3 flex items-center gap-4">
                  <div className="flex items-center gap-1 rounded-full border border-arena-300 bg-arena-50 p-1">
                    <StepButton
                      label="Quitar un comensal"
                      disabled={guests <= 1}
                      onClick={() => setGuests((n) => Math.max(1, n - 1))}
                    >
                      −
                    </StepButton>
                    <span
                      aria-live="polite"
                      className="w-12 text-center font-display text-2xl text-mar-900 lining-nums tabular-nums"
                    >
                      {guests}
                    </span>
                    <StepButton
                      label="Añadir un comensal"
                      disabled={guests >= MAX_GUESTS_ONLINE}
                      onClick={() => setGuests((n) => Math.min(MAX_GUESTS_ONLINE, n + 1))}
                    >
                      +
                    </StepButton>
                  </div>
                  {guests >= MAX_GUESTS_ONLINE && (
                    <p className="text-sm text-mar-800/65">
                      ¿Más de {MAX_GUESTS_ONLINE}?{" "}
                      <a
                        href={`tel:${RESTAURANT.phoneE164}`}
                        className="font-medium text-terracota-600 underline underline-offset-4"
                      >
                        Llámenos
                      </a>{" "}
                      y lo organizamos.
                    </p>
                  )}
                </div>
                {errores.guests && <MensajeError texto={errores.guests} />}
              </fieldset>

              {/* ---- Ubicación ---- */}
              <fieldset>
                <legend className="text-sm font-semibold text-mar-900">
                  ¿Dónde prefiere sentarse?
                </legend>
                <div className="mt-3 grid gap-2.5 sm:grid-cols-3">
                  {SEATING_OPTIONS.map((opcion) => {
                    const elegida = seating === opcion;
                    return (
                      <label
                        key={opcion}
                        className={`cursor-pointer rounded-xl border p-4 transition-all ${
                          elegida
                            ? "border-mar-900 bg-arena-50 shadow-suave"
                            : "border-arena-300 bg-arena-50/60 hover:border-arena-400"
                        }`}
                      >
                        <input
                          type="radio"
                          name="seating"
                          value={opcion}
                          checked={elegida}
                          onChange={() => setSeating(opcion)}
                          className="sr-only"
                        />
                        <span className="flex items-center justify-between text-sm font-semibold text-mar-900">
                          {SEATING_LABELS[opcion]}
                          <span
                            aria-hidden="true"
                            className={`h-4 w-4 rounded-full border-2 transition-colors ${
                              elegida
                                ? "border-terracota-500 bg-terracota-500"
                                : "border-arena-400"
                            }`}
                          />
                        </span>
                        <span className="mt-1.5 block text-xs leading-snug text-mar-800/65">
                          {SEATING_HINTS[opcion]}
                        </span>
                      </label>
                    );
                  })}
                </div>
                {errores.seating && <MensajeError texto={errores.seating} />}
              </fieldset>

              {/* ---- Datos de contacto ---- */}
              <fieldset>
                <legend className="text-sm font-semibold text-mar-900">
                  ¿A nombre de quién?
                </legend>
                <div className="mt-3 grid gap-5 sm:grid-cols-2">
                  <Campo
                    label="Nombre y apellido"
                    name="name"
                    autoComplete="name"
                    placeholder="María Server"
                    error={errores.name}
                  />
                  <Campo
                    label="Teléfono"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="600 000 000"
                    error={errores.phone}
                    hint="Le llamamos sólo para confirmar."
                  />
                  <div className="sm:col-span-2">
                    <Campo
                      label="Correo electrónico"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="maria@ejemplo.com"
                      error={errores.email}
                    />
                  </div>
                </div>
              </fieldset>

              {/* ---- Peticiones ---- */}
              <div>
                <label
                  htmlFor="notes"
                  className="text-sm font-semibold text-mar-900"
                >
                  Alergias, celebraciones o peticiones
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={3}
                  maxLength={600}
                  value={notes}
                  onChange={(event) => setNotes(event.target.value)}
                  placeholder="Un celíaco en la mesa, cumpleaños, carrito de bebé, mesa a la sombra…"
                  className="mt-2.5 w-full resize-y rounded-xl border border-arena-300 bg-arena-50 px-4 py-3.5 text-mar-900 transition-colors placeholder:text-mar-800/35 focus:border-terracota-400"
                />
                <p className="mt-1.5 text-right text-xs text-mar-800/45 tabular-nums">
                  {notes.length}/600
                </p>
                {errores.notes && <MensajeError texto={errores.notes} />}
              </div>

              <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-mar-800/75">
                <input
                  type="checkbox"
                  required
                  checked={consent}
                  onChange={(event) => setConsent(event.target.checked)}
                  className="mt-0.5 h-4 w-4 shrink-0 accent-terracota-500"
                />
                <span>
                  Acepto que {RESTAURANT.name} guarde estos datos con el único fin de
                  gestionar la reserva.{" "}
                  <Link href="/privacidad" className="underline underline-offset-4">
                    Política de privacidad
                  </Link>
                  .
                </span>
              </label>

              {estado.fase === "error" && (
                <p
                  role="alert"
                  className="rounded-xl border border-terracota-400/40 bg-terracota-500/8 px-4 py-3.5 text-sm text-terracota-700"
                >
                  {estado.mensaje}
                </p>
              )}

              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={enviando || cerrado || !time || !consent}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-terracota-500 px-9 py-4 text-base font-semibold text-arena-50 shadow-suave transition-all hover:bg-terracota-600 hover:shadow-elevada disabled:cursor-not-allowed disabled:bg-arena-400 disabled:shadow-none"
                >
                  {enviando ? "Enviando…" : "Solicitar mesa"}
                </button>
                <p className="text-sm text-mar-800/60">
                  {!time && !cerrado
                    ? "Elija una hora para continuar."
                    : "Sin pago por adelantado. Confirmación el mismo día."}
                </p>
              </div>
            </form>
          </Reveal>

          {/* ---- Columna lateral ---- */}
          <Reveal delay={120} className="lg:sticky lg:top-28 lg:self-start">
            <Figure
              imageKey="reserva"
              sizes="(max-width: 1024px) 100vw, 22rem"
              className="aspect-4/3 w-full rounded-card shadow-suave"
            />

            <div className="mt-6 rounded-card bg-mar-900 p-7 text-arena-100">
              <h3 className="text-xl text-arena-50">¿Prefiere hablarlo?</h3>
              <p className="mt-2 text-sm leading-relaxed text-arena-200/80">
                Para grupos de más de {MAX_GUESTS_ONLINE}, menús cerrados o cualquier duda,
                le atendemos directamente.
              </p>
              <div className="mt-5 space-y-2.5">
                <a
                  href={`tel:${RESTAURANT.phoneE164}`}
                  className="flex items-center gap-3 rounded-full bg-arena-50/10 px-5 py-3 text-sm font-medium transition-colors hover:bg-arena-50/20"
                >
                  <IconPhone className="h-4 w-4 text-terracota-300" />
                  {RESTAURANT.phoneDisplay}
                </a>
                <a
                  href={`https://wa.me/${RESTAURANT.whatsappNumber}?text=${encodeURIComponent(
                    "Hola, me gustaría reservar mesa en el Restaurante Sendra.",
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-full bg-arena-50/10 px-5 py-3 text-sm font-medium transition-colors hover:bg-arena-50/20"
                >
                  <IconWhatsapp className="h-4 w-4 text-terracota-300" />
                  Escribir por WhatsApp
                </a>
              </div>
            </div>

            <ul className="mt-6 space-y-3 text-sm text-mar-800/70">
              {[
                "Los arroces tardan unos 35 minutos: si lo sabe, encárguelo al reservar.",
                "La terraza depende del tiempo; si hay levante, pasamos la mesa dentro.",
                "Guardamos la mesa 20 minutos. Si se retrasa, avísenos y la mantenemos.",
              ].map((nota) => (
                <li key={nota} className="flex gap-2.5">
                  <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-oliva-500" />
                  {nota}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}

function MensajeError({ texto }: { texto: string }) {
  return (
    <p role="alert" className="mt-2 text-sm text-terracota-600">
      {texto}
    </p>
  );
}

function StepButton({
  children,
  label,
  onClick,
  disabled,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full text-xl text-mar-900 transition-colors hover:bg-arena-200 disabled:cursor-not-allowed disabled:text-mar-800/25 disabled:hover:bg-transparent"
    >
      {children}
    </button>
  );
}

function Campo({
  label,
  name,
  type = "text",
  autoComplete,
  placeholder,
  error,
  hint,
}: {
  label: string;
  name: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  error?: string;
  hint?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-sm font-medium text-mar-800">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        autoComplete={autoComplete}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={hint ? `${name}-hint` : undefined}
        className={`mt-2 w-full rounded-xl border bg-arena-50 px-4 py-3.5 text-mar-900 transition-colors placeholder:text-mar-800/35 focus:border-terracota-400 ${
          error ? "border-terracota-500" : "border-arena-300"
        }`}
      />
      {hint && !error && (
        <p id={`${name}-hint`} className="mt-1.5 text-xs text-mar-800/50">
          {hint}
        </p>
      )}
      {error && <MensajeError texto={error} />}
    </div>
  );
}
