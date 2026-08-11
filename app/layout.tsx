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

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://restaurantesendra.com";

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
        {/*
          Marca que hay JavaScript antes de pintar. Las animaciones de
          aparición sólo ocultan contenido bajo `.js`, así que sin JS la web
          se ve entera en lugar de quedarse en blanco.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add("js")`,
          }}
        />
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
