import Link from "next/link";
import { BookOpen, CheckCircle2, ListChecks, Users, UsersRound, type LucideIcon } from "lucide-react";

import { getCurrentSession } from "@/lib/auth";
import { getManagedCourseFilter, getManagedGroupFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminDashboard() {
  const session = await getCurrentSession();
  const [courseFilter, groupFilter] = await Promise.all([
    getManagedCourseFilter(session!.user.id, session!.user.role),
    getManagedGroupFilter(session!.user.id, session!.user.role),
  ]);
  const scopedExercise = { exercise: { lesson: { module: { course: courseFilter } } } };
  const [users, courses, groups, completed, latestSubmissions] = await Promise.all([
    prisma.user.count(session!.user.role === "ADMIN" ? undefined : { where: { role: "STUDENT", groupMemberships: { some: { group: groupFilter } } } }),
    prisma.course.count({ where: courseFilter }),
    prisma.userGroup.count({ where: groupFilter }),
    prisma.progress.count({ where: scopedExercise }),
    prisma.submission.findMany({
      where: scopedExercise,
      orderBy: { createdAt: "desc" },
      take: 8,
      include: { user: true, exercise: true },
    }),
  ]);

  const metrics: Array<[string, number, LucideIcon]> = [
    ["Usuarios", users, Users],
    ["Programas", courses, BookOpen],
    ["Grupos", groups, UsersRound],
    ["Completados", completed, CheckCircle2],
  ];

  const sections = [
    {
      href: "/admin/programas",
      title: "Programas y contenido",
      description: "Cursos, modulos, lecciones, teoria y quizzes.",
      icon: BookOpen,
    },
    {
      href: "/admin/grupos",
      title: "Grupos y asignaciones",
      description: "Agrupa alumnos y asigna sus programas.",
      icon: UsersRound,
    },
    {
      href: "/admin/usuarios",
      title: "Usuarios y progreso",
      description: "Invitaciones, avance y resultados recientes.",
      icon: ListChecks,
    },
  ];

  if (session!.user.role === "ADMIN") {
    sections.push({
      href: "/admin/profesores",
      title: "Profesores y programas",
      description: "Controla el acceso profesional por programa.",
      icon: Users,
    });
  }

  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-6 py-8">
      <div>
        <h2 className="font-display text-3xl font-bold text-brand-forest">Resumen</h2>
        <p className="mt-1 text-sm text-slate-600">Indicadores principales y actividad reciente de la plataforma.</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {metrics.map(([label, value, Icon]) => (
          <div className="rounded-md border border-slate-200 bg-white p-5" key={label}>
            <Icon className="text-emerald-700" size={22} />
            <p className="mt-4 text-sm text-slate-500">{label}</p>
            <p className="text-3xl font-bold text-slate-950">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {sections.map(({ href, title, description, icon: Icon }) => (
          <Link className="rounded-md border border-slate-200 bg-white p-5 transition hover:border-emerald-300" href={href} key={href}>
            <Icon className="text-brand-purple" size={20} />
            <h3 className="mt-4 font-semibold text-slate-950">{title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{description}</p>
          </Link>
        ))}
      </div>

      <section className="rounded-md border border-slate-200 bg-white p-5">
        <h2 className="text-lg font-semibold text-slate-950">Intentos recientes</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[680px] text-left text-sm">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="py-2 pr-4">Estudiante</th>
                <th className="py-2 pr-4">Ejercicio</th>
                <th className="py-2 pr-4">Estado</th>
                <th className="py-2 pr-4">Fecha</th>
              </tr>
            </thead>
            <tbody>
              {latestSubmissions.map((submission) => (
                <tr className="border-b border-slate-100" key={submission.id}>
                  <td className="py-3 pr-4 font-medium text-slate-900">{submission.user.name}</td>
                  <td className="py-3 pr-4 text-slate-700">{submission.exercise.title}</td>
                  <td className="py-3 pr-4 text-slate-700">{submission.status}</td>
                  <td className="py-3 pr-4 text-slate-500">{submission.createdAt.toLocaleString("es")}</td>
                </tr>
              ))}
              {latestSubmissions.length === 0 ? (
                <tr>
                  <td className="py-5 text-slate-500" colSpan={4}>
                    Aun no hay intentos registrados.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}
