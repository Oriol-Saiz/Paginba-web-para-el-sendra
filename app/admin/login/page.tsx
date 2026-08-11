import Link from "next/link";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/LoginForm";
import { RESTAURANT } from "@/lib/data/restaurant";

export default function LoginPage() {
  return (
    <main className="flex min-h-svh items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm">
        <div className="text-center">
          <p className="font-display text-3xl text-mar-900">{RESTAURANT.name}</p>
          <p className="mt-1 text-xs font-semibold tracking-[0.2em] text-terracota-600 uppercase">
            Panel de reservas
          </p>
        </div>

        <div className="mt-8 rounded-card bg-arena-50 p-7 shadow-suave sm:p-8">
          {/* useSearchParams necesita un límite de Suspense en el prerender. */}
          <Suspense fallback={null}>
            <LoginForm />
          </Suspense>
        </div>

        <p className="mt-6 text-center text-sm text-mar-800/55">
          <Link href="/" className="underline underline-offset-4 hover:text-mar-900">
            Volver a la web
          </Link>
        </p>
      </div>
    </main>
  );
}
