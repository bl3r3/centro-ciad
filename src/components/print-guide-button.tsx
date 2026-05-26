"use client";

import { Printer } from "lucide-react";

export function PrintGuideButton() {
  return (
    <button
      className="inline-flex h-10 items-center gap-2 rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white hover:bg-emerald-800 print:hidden"
      onClick={() => window.print()}
      type="button"
    >
      <Printer size={16} />
      Imprimir / guardar PDF
    </button>
  );
}
