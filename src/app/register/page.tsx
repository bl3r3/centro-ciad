import type { Metadata } from "next";

import { BrandLogo } from "@/components/brand-logo";
import { RegisterForm } from "@/components/register-form";

export const metadata: Metadata = {
  title: "Crear cuenta",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RegisterPage() {
  return (
    <main className="brand-surface grid min-h-screen place-items-center px-6 py-10">
      <section className="w-full max-w-md rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <BrandLogo />
        <h1 className="font-display mt-6 text-3xl font-bold text-brand-forest">Crear cuenta con invitación</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Ingresa el código entregado por tu profesor o administrador.
        </p>
        <div className="mt-6">
          <RegisterForm />
        </div>
      </section>
    </main>
  );
}
