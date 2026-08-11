"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [enviando, setEnviando] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setEnviando(true);
    setError(null);

    try {
      const response = await fetch("/api/admin/session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        setError(body.message ?? "No se ha podido entrar.");
        setEnviando(false);
        return;
      }

      // `next` sólo se acepta si es una ruta interna: evita redirecciones abiertas.
      const next = searchParams.get("next");
      const destino = next && next.startsWith("/") && !next.startsWith("//") ? next : "/admin";

      router.replace(destino);
      router.refresh();
    } catch {
      setError("Sin conexión con el servidor.");
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div>
        <label htmlFor="password" className="text-sm font-medium text-mar-800">
          Contraseña del restaurante
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoFocus
          autoComplete="current-password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="mt-2 w-full rounded-xl border border-arena-300 bg-arena-100/60 px-4 py-3.5 text-mar-900 transition-colors focus:border-terracota-400"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-terracota-400/40 bg-terracota-500/8 px-4 py-3 text-sm text-terracota-700"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={enviando || password.length === 0}
        className="w-full rounded-full bg-mar-900 px-6 py-3.5 text-sm font-semibold text-arena-50 transition-colors hover:bg-mar-800 disabled:cursor-not-allowed disabled:bg-arena-400"
      >
        {enviando ? "Entrando…" : "Entrar"}
      </button>
    </form>
  );
}
