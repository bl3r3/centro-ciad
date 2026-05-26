"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";

export function SignOutButton() {
  return (
    <button
      className="inline-flex h-10 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
      onClick={() => signOut({ callbackUrl: "/login" })}
      type="button"
    >
      <LogOut size={16} />
      Salir
    </button>
  );
}
