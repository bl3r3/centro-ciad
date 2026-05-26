import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AdminNavigation } from "@/components/admin-navigation";
import { BrandLogo } from "@/components/brand-logo";
import { SignOutButton } from "@/components/sign-out-button";
import { canManageContent, getCurrentSession } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Administracion",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login");
  }

  if (!canManageContent(session.user.role)) {
    redirect("/student");
  }

  return (
    <main className="brand-surface min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-4">
            <BrandLogo compact href="/student" />
            <h1 className="font-display text-2xl font-bold text-brand-forest">Administracion</h1>
          </div>
          <SignOutButton />
        </div>
      </header>
      <AdminNavigation role={session.user.role} />
      {children}
    </main>
  );
}
