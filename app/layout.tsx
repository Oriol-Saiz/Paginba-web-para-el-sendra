import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { OPENING_HOURS, RESTAURANT } from "@/lib/data/restaurant";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const SITE_URL_POR_DEFECTO = "https://restaurantesendra.com";

/**
 * URL publica del sitio, tomada de NEXT_PUBLIC_SITE_URL.
 *
 * Se valida a conciencia porque `new URL()` lanza una excepcion y aqui eso
 * tumbaria la compilacion entera. Los dos casos reales que hay que aguantar:
 * la variable declarada pero vacia (muy facil de hacer en el panel de Vercel)
 * y un valor sin protocolo del tipo "midominio.com".
 */
function resolverSiteUrl(): string {
  const configurada = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configurada) return SITE_URL_POR_DEFECTO;

  // Sin protocolo no es una URL válida; se asume https antes de comprobarla.
  const candidata = /^https?:\/\//i.test(configurada)
    ? configurada
    : `https://${configurada}`;

  try {
    return new URL(candidata).toString().replace(/\/$/, "");
  } catch {
    console.warn(
      `[seo] NEXT_PUBLIC_SITE_URL no es una URL válida (${configurada}); se usa ${SITE_URL_POR_DEFECTO}.`,
    );
    return SITE_URL_POR_DEFECTO;
  }
}

const SITE_URL = resolverSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${RESTAURANT.name} · Arroces y pescado de lonja en Les Rotes, Dénia`,
    template: `%s · ${RESTAURANT.name}`,
  },
  description:
    "Restaurante Sendra, en Les Rotes (Dénia): arroces a leña, pulpo seco y pescado de la lonja frente al Mediterráneo. Reserve su mesa en la terraza.",
  keywords: [
    "restaurante Dénia",
    "arroces Les Rotes",
    "paella Dénia",
    "pulpo seco de Dénia",
    "gamba roja",
    "marisco Marina Alta",
    "restaurante con vistas al mar Dénia",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: SITE_URL,
    siteName: RESTAURANT.name,
    title: `${RESTAURANT.name} · Les Rotes, Dénia`,
    description: RESTAURANT.tagline,
  },
  twitter: {
    card: "summary_large_image",
    title: `${RESTAURANT.name} · Les Rotes, Dénia`,
    description: RESTAURANT.tagline,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0a2540",
  width: "device-width",
  initialScale: 1,
};

/** Datos estructurados para que Google muestre horario, teléfono y valoración. */
function structuredData() {
  const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: RESTAURANT.name,
    description: RESTAURANT.shortDescription,
    servesCuisine: ["Mediterránea", "Arroces", "Marisco", "Valenciana"],
    priceRange: "€€€",
    url: SITE_URL,
    telephone: RESTAURANT.phoneE164,
    email: RESTAURANT.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: RESTAURANT.address.street,
      addressLocality: RESTAURANT.address.city,
      addressRegion: RESTAURANT.address.province,
      postalCode: RESTAURANT.address.postalCode,
      addressCountry: "ES",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: RESTAURANT.geo.lat,
      longitude: RESTAURANT.geo.lng,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: RESTAURANT.rating.score,
      reviewCount: RESTAURANT.rating.count,
    },
    acceptsReservations: `${SITE_URL}/#reservas`,
    openingHoursSpecification: OPENING_HOURS.flatMap((day) =>
      day.services.map((service) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${dayNames[day.weekday]}`,
        opens: service.from,
        closes: service.to,
      })),
    ),
  };
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="antialiased">
        {children}
        <script
          type="application/ld+json"
          // El JSON lo genera el servidor a partir de constantes propias.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData()) }}
        />
      </body>
    </html>
  );
}
