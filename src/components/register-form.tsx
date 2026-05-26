"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";

export function RegisterForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);
    setMessage("");

    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/register", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        password: form.get("password"),
        code: form.get("code"),
      }),
    });

    setIsLoading(false);

    if (!response.ok) {
      const payload = await response.json();
      setMessage(payload.error ?? "No se pudo crear la cuenta.");
      return;
    }

    router.push("/login");
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      {[
        ["name", "Nombre", "text"],
        ["email", "Email", "email"],
        ["password", "Contraseña", "password"],
        ["code", "Código de invitación", "text"],
      ].map(([name, label, type]) => (
        <label className="grid gap-2 text-sm font-medium text-slate-700" key={name}>
          {label}
          <input
            className="h-11 rounded-md border border-slate-300 px-3 text-slate-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
            minLength={name === "password" ? 8 : undefined}
            name={name}
            required
            type={type}
          />
        </label>
      ))}
      {message ? <p className="text-sm font-medium text-red-700">{message}</p> : null}
      <button
        className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-400"
        disabled={isLoading}
        type="submit"
      >
        <UserPlus size={18} />
        {isLoading ? "Creando..." : "Crear cuenta"}
      </button>
    </form>
  );
}
