import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/components/site/Footer";
import { RESTAURANT } from "@/lib/data/restaurant";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description:
    "Cómo trata el Restaurante Sendra los datos personales que se facilitan al reservar mesa.",
  robots: { index: false, follow: true },
};

/**
 * Aviso de privacidad de partida.
 *
 * IMPORTANTE: es una plantilla. Antes de publicar, complétela con la razón
 * social, el NIF y el domicilio fiscal reales y revisela con un asesor legal.
 */
export default function PrivacidadPage() {
  return (
    <>
      <main className="mx-auto w-full max-w-3xl px-5 py-24 sm:px-8">
        <Link
          href="/"
          className="text-sm text-terracota-600 underline underline-offset-4 hover:text-terracota-700"
        >
          ← Volver a la web
        </Link>

        <h1 className="filete mt-6 text-4xl text-mar-900">Política de privacidad</h1>

        <div className="mt-10 space-y-8 leading-relaxed text-mar-800/80">
          <section>
            <h2 className="text-xl text-mar-900">Responsable del tratamiento</h2>
            <p className="mt-2">
              {RESTAURANT.name}, con domicilio en {RESTAURANT.address.full}. Puede
              contactarnos en{" "}
              <a
                href={`mailto:${RESTAURANT.email}`}
                className="underline underline-offset-4"
              >
                {RESTAURANT.email}
              </a>{" "}
              o en el teléfono {RESTAURANT.phoneDisplay}.
            </p>
          </section>

          <section>
            <h2 className="text-xl text-mar-900">Qué datos recogemos y para qué</h2>
            <p className="mt-2">
              Al reservar mesa le pedimos nombre, teléfono, correo electrónico, número de
              comensales, fecha, hora, preferencia de ubicación y las peticiones que quiera
              indicarnos (por ejemplo, alergias). Los usamos únicamente para gestionar y
              confirmar su reserva y para adaptar el servicio a lo que nos cuente.
            </p>
          </section>

          <section>
            <h2 className="text-xl text-mar-900">Base legal</h2>
            <p className="mt-2">
              El tratamiento se basa en la ejecución de la reserva solicitada y en su
              consentimiento, que presta al marcar la casilla del formulario. La información
              sobre alergias e intolerancias se trata como dato de salud y sólo se comunica
              a la cocina para poder atenderle con seguridad.
            </p>
          </section>

          <section>
            <h2 className="text-xl text-mar-900">Cuánto tiempo los guardamos</h2>
            <p className="mt-2">
              Conservamos los datos de la reserva mientras sea necesario para prestar el
              servicio y, después, durante el plazo legalmente exigible para atender
              posibles responsabilidades. Pasado ese plazo, se eliminan.
            </p>
          </section>

          <section>
            <h2 className="text-xl text-mar-900">Con quién los compartimos</h2>
            <p className="mt-2">
              No cedemos sus datos a terceros con fines comerciales. Únicamente tienen
              acceso los proveedores tecnológicos que alojan la web, que actúan como
              encargados del tratamiento bajo contrato.
            </p>
          </section>

          <section>
            <h2 className="text-xl text-mar-900">Sus derechos</h2>
            <p className="mt-2">
              Puede solicitar acceso, rectificación, supresión, limitación, oposición y
              portabilidad de sus datos escribiéndonos a{" "}
              <a
                href={`mailto:${RESTAURANT.email}`}
                className="underline underline-offset-4"
              >
                {RESTAURANT.email}
              </a>
              . También puede presentar una reclamación ante la Agencia Española de
              Protección de Datos.
            </p>
          </section>

          <p className="rounded-card border border-arena-300 bg-arena-100 px-5 py-4 text-sm">
            <strong className="text-mar-900">Nota para el propietario:</strong> este texto
            es una base de partida. Antes de publicar, complételo con la razón social, el
            NIF y el domicilio fiscal, y revíselo con un asesor legal.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
