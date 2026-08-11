import { About } from "@/components/site/About";
import { Contact } from "@/components/site/Contact";
import { Footer } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { Header } from "@/components/site/Header";
import { Hero } from "@/components/site/Hero";
import { Menu } from "@/components/site/Menu";
import { ReservationForm } from "@/components/site/ReservationForm";
import { Reviews } from "@/components/site/Reviews";
import { StickyCta } from "@/components/site/StickyCta";
import { todayInMadrid } from "@/lib/reservations/validation";

/**
 * La página se sirve estática, pero incrusta la fecha de hoy (para el mínimo
 * del formulario de reserva). Se regenera cada diez minutos para que esa fecha
 * no se quede congelada en el momento de la compilación.
 */
export const revalidate = 600;

/**
 * Pagina publica.
 *
 * El orden persigue la conversion: enganchar (hero) → dar confianza (historia,
 * carta, fotos, opiniones) → pedir la reserva → resolver las dudas practicas.
 */
export default function Home() {
  return (
    <>
      <a
        href="#carta"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-mar-900 focus:px-5 focus:py-3 focus:text-sm focus:text-arena-50"
      >
        Saltar al contenido
      </a>

      <Header />

      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Reviews />
        <ReservationForm hoy={todayInMadrid()} />
        <Contact />
      </main>

      <Footer />
      <StickyCta />
    </>
  );
}
