import { Reveal } from "@/components/ui/Reveal";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import {
  IconClock,
  IconMail,
  IconPhone,
  IconPin,
  IconWhatsapp,
} from "@/components/ui/icons";
import { OPENING_HOURS, RESTAURANT } from "@/lib/data/restaurant";

/** Día de hoy en Madrid (0-6), para resaltar la fila del horario. */
function weekdayInMadrid(): number {
  const name = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Madrid",
    weekday: "short",
  }).format(new Date());
  return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(name);
}

const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(
  `${RESTAURANT.address.street}, ${RESTAURANT.address.postalCode} ${RESTAURANT.address.city}`,
)}&z=16&output=embed`;

export function Contact() {
  const today = weekdayInMadrid();

  return (
    <Section id="contacto" className="bg-arena-50">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Contacto y horarios"
            title="Nos encontrará al final de Les Rotes"
            intro="A diez minutos del centro de Dénia, siguiendo la carretera de la costa hasta donde el asfalto se acerca al agua."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          <div className="space-y-6">
            <Reveal>
              <div className="rounded-card bg-arena-100 p-7 sm:p-8">
                <h3 className="flex items-center gap-2.5 text-xl text-mar-900">
                  <IconPin className="h-5 w-5 text-terracota-500" />
                  Dónde estamos
                </h3>
                <address className="mt-4 text-base leading-relaxed text-mar-800/80 not-italic">
                  {RESTAURANT.address.street}
                  <br />
                  {RESTAURANT.address.postalCode} {RESTAURANT.address.city} (
                  {RESTAURANT.address.area})
                  <br />
                  {RESTAURANT.address.province}
                </address>
                <a
                  href={RESTAURANT.social.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-terracota-600 underline underline-offset-4 hover:text-terracota-700"
                >
                  Cómo llegar en Google Maps
                </a>
                <p className="mt-5 border-t border-arena-300/70 pt-5 text-sm text-mar-800/65">
                  Aparcamiento libre en la propia calle. En verano y fines de semana
                  conviene llegar con unos minutos de margen.
                </p>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="rounded-card bg-mar-900 p-7 text-arena-100 sm:p-8">
                <h3 className="text-xl text-arena-50">Hablemos</h3>
                <div className="mt-5 space-y-2.5">
                  <a
                    href={`tel:${RESTAURANT.phoneE164}`}
                    className="flex items-center gap-3 rounded-full bg-arena-50/10 px-5 py-3.5 font-medium transition-colors hover:bg-arena-50/20"
                  >
                    <IconPhone className="h-4 w-4 text-terracota-300" />
                    {RESTAURANT.phoneDisplay}
                  </a>
                  <a
                    href={`https://wa.me/${RESTAURANT.whatsappNumber}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-full bg-arena-50/10 px-5 py-3.5 font-medium transition-colors hover:bg-arena-50/20"
                  >
                    <IconWhatsapp className="h-4 w-4 text-terracota-300" />
                    WhatsApp
                  </a>
                  <a
                    href={`mailto:${RESTAURANT.email}`}
                    className="flex items-center gap-3 rounded-full bg-arena-50/10 px-5 py-3.5 font-medium transition-colors hover:bg-arena-50/20"
                  >
                    <IconMail className="h-4 w-4 text-terracota-300" />
                    <span className="truncate">{RESTAURANT.email}</span>
                  </a>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="space-y-8">
            <Reveal delay={60}>
              <div className="rounded-card bg-arena-100 p-7 sm:p-8">
                <h3 className="flex items-center gap-2.5 text-xl text-mar-900">
                  <IconClock className="h-5 w-5 text-terracota-500" />
                  Horarios
                </h3>
                <table className="mt-5 w-full text-sm">
                  <caption className="sr-only">Horario semanal de apertura</caption>
                  <tbody>
                    {OPENING_HOURS.map((day) => {
                      const isToday = day.weekday === today;
                      return (
                        <tr
                          key={day.label}
                          className={`border-b border-arena-300/60 last:border-b-0 ${
                            isToday ? "font-semibold text-mar-900" : "text-mar-800/75"
                          }`}
                        >
                          <th scope="row" className="py-3 text-left [font-weight:inherit]">
                            {day.label}
                            {isToday && (
                              <span className="ml-2 rounded-full bg-terracota-500/12 px-2 py-0.5 text-[0.65rem] font-semibold tracking-wide text-terracota-600 uppercase">
                                Hoy
                              </span>
                            )}
                          </th>
                          <td className="py-3 text-right tabular-nums">
                            {day.services.length === 0 ? (
                              <span className="text-mar-800/45">Cerrado</span>
                            ) : (
                              day.services
                                .map((service) => `${service.from}–${service.to}`)
                                .join(" · ")
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
                <p className="mt-5 text-sm text-mar-800/60">
                  Cocina abierta hasta media hora antes del cierre. En festivos y puentes
                  podemos ampliar el servicio: consúltenos.
                </p>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="overflow-hidden rounded-card shadow-suave">
                <iframe
                  title={`Mapa con la ubicación de ${RESTAURANT.name}`}
                  src={MAPS_EMBED}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-80 w-full border-0 sm:h-96"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
