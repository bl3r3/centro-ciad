"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Copy, TicketPlus } from "lucide-react";

type Invitation = {
  id: string;
  code: string;
  role: string;
  usedAt: Date | string | null;
  expiresAt: Date | string | null;
  createdAt: Date | string;
};

type AdminInvitationsManagerProps = {
  invitations: Invitation[];
};

export function AdminInvitationsManager({ invitations }: AdminInvitationsManagerProps) {
  const router = useRouter();
  const [createdCode, setCreatedCode] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function createInvitation(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setIsSubmitting(true);
    setMessage("");
    setCreatedCode("");

    const form = new FormData(formElement);
    const expiresAt = form.get("expiresAt");

    const response = await fetch("/api/admin/invitations", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        role: form.get("role"),
        expiresAt: expiresAt ? new Date(String(expiresAt)).toISOString() : undefined,
      }),
    });

    setIsSubmitting(false);

    if (!response.ok) {
      const payload = await response.json();
      setMessage(payload.error ?? "No se pudo crear la invitación.");
      return;
    }

    const invitation = (await response.json()) as Invitation;
    setCreatedCode(invitation.code);
    formElement.reset();
    router.refresh();
  }

  async function copyCode(code: string) {
    await navigator.clipboard.writeText(code);
    setMessage(`Código copiado: ${code}`);
  }

  return (
    <section className="rounded-md border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">Invitaciones</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Genera códigos para que estudiantes o profesores creen su cuenta en registro.
          </p>
        </div>
        {createdCode ? (
          <button
            className="inline-flex h-10 items-center gap-2 rounded-md bg-emerald-700 px-3 text-sm font-semibold text-white hover:bg-emerald-800"
            onClick={() => copyCode(createdCode)}
            type="button"
          >
            <Copy size={16} />
            {createdCode}
          </button>
        ) : null}
      </div>

      <form className="mt-5 grid gap-3 rounded-md border border-slate-200 bg-slate-50 p-4 md:grid-cols-[180px_1fr_auto]" onSubmit={createInvitation}>
        <select
          className="h-11 rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          defaultValue="STUDENT"
          name="role"
        >
          <option value="STUDENT">Estudiante</option>
          <option value="TEACHER">Profesor</option>
        </select>
        <input
          className="h-11 rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          name="expiresAt"
          type="datetime-local"
        />
        <button
          className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          disabled={isSubmitting}
          type="submit"
        >
          <TicketPlus size={16} />
          Generar código
        </button>
      </form>

      {message ? <p className="mt-3 text-sm font-medium text-emerald-800">{message}</p> : null}

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[680px] text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-500">
            <tr>
              <th className="py-2 pr-4">Código</th>
              <th className="py-2 pr-4">Rol</th>
              <th className="py-2 pr-4">Estado</th>
              <th className="py-2 pr-4">Vence</th>
              <th className="py-2 pr-4">Acción</th>
            </tr>
          </thead>
          <tbody>
            {invitations.map((invitation) => (
              <tr className="border-b border-slate-100" key={invitation.id}>
                <td className="py-3 pr-4 font-mono font-semibold text-slate-950">{invitation.code}</td>
                <td className="py-3 pr-4 text-slate-700">{invitation.role}</td>
                <td className="py-3 pr-4 text-slate-700">{invitation.usedAt ? "Usada" : "Disponible"}</td>
                <td className="py-3 pr-4 text-slate-500">
                  {invitation.expiresAt ? new Date(invitation.expiresAt).toLocaleString("es") : "Sin vencimiento"}
                </td>
                <td className="py-3 pr-4">
                  <button
                    className="inline-flex h-8 items-center gap-2 rounded-md border border-slate-300 px-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                    onClick={() => copyCode(invitation.code)}
                    type="button"
                  >
                    <Copy size={14} />
                    Copiar
                  </button>
                </td>
              </tr>
            ))}
            {invitations.length === 0 ? (
              <tr>
                <td className="py-5 text-slate-500" colSpan={5}>
                  Aún no hay invitaciones creadas.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </section>
  );
}
