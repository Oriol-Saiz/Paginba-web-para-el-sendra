import { Dashboard } from "@/components/admin/Dashboard";
import { isEphemeralStorage, listReservations } from "@/lib/reservations/store";
import { todayInMadrid } from "@/lib/reservations/validation";

// Las reservas cambian a cada minuto: siempre se leen frescas.
export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const reservations = await listReservations();

  return (
    <Dashboard
      initialReservations={reservations}
      today={todayInMadrid()}
      ephemeralStorage={isEphemeralStorage()}
    />
  );
}
