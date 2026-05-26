"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BookOpen, GraduationCap, LayoutDashboard, Users, UsersRound } from "lucide-react";

const links = [
  { href: "/admin", label: "Resumen", icon: LayoutDashboard },
  { href: "/admin/programas", label: "Programas", icon: BookOpen },
  { href: "/admin/grupos", label: "Grupos", icon: UsersRound },
  { href: "/admin/usuarios", label: "Usuarios", icon: Users },
  { href: "/admin/profesores", label: "Profesores", icon: GraduationCap, adminOnly: true },
];

export function AdminNavigation({ role }: { role: string }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Administracion" className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl gap-1 overflow-x-auto px-6">
        {links.filter((link) => !link.adminOnly || role === "ADMIN").map(({ href, label, icon: Icon }) => {
          const active = href === "/admin" ? pathname === href : pathname.startsWith(href);

          return (
            <Link
              className={`inline-flex h-12 shrink-0 items-center gap-2 border-b-2 px-3 text-sm font-semibold transition ${
                active
                  ? "border-emerald-700 text-emerald-800"
                  : "border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-950"
              }`}
              href={href}
              key={href}
            >
              <Icon size={16} />
              {label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
