import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Panel de reservas",
  // El panel nunca debe aparecer en buscadores.
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <div className="min-h-svh bg-arena-100">{children}</div>;
}
