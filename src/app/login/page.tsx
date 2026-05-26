import Link from "next/link";
import type { Metadata } from "next";

import { BrandLogo } from "@/components/brand-logo";
import { LoginForm } from "@/components/login-form";

export const metadata: Metadata = {
  title: "Ingresar",
  robots: {
    index: false,
    follow: false,
  },
};

export default function LoginPage() {
  return (
    <main className="brand-surface grid min-h-screen place-items-center px-6 py-10">
      <section className="w-full max-w-md rounded-md border border-slate-200 bg-white p-6 shadow-sm">
        <BrandLogo />
        <h1 className="font-display mt-6 text-3xl font-bold text-brand-forest">Entrar</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Ingresa con tu cuenta para acceder a la plataforma.
        </p>
        <div className="mt-6">
          <LoginForm />
        </div>
        <p className="mt-5 text-sm text-slate-600">
          ¿Tienes código de invitación?{" "}
          <Link className="font-semibold text-brand-blue" href="/register">
            Crear cuenta
          </Link>
        </p>
      </section>
    </main>
  );
}
