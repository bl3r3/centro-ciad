import { redirect } from "next/navigation";

import { AdminTeacherProgramsManager } from "@/components/admin-teacher-programs-manager";
import { getCurrentSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminTeachersPage() {
  const session = await getCurrentSession();

  if (session?.user.role !== "ADMIN") {
    redirect("/admin");
  }

  const [teachers, courses] = await Promise.all([
    prisma.user.findMany({
      where: { role: "TEACHER" },
      orderBy: { name: "asc" },
      select: {
        id: true,
        name: true,
        email: true,
        teachingAssignments: {
          orderBy: { course: { order: "asc" } },
          select: {
            course: { select: { id: true, title: true, duration: true } },
          },
        },
      },
    }),
    prisma.course.findMany({
      orderBy: { order: "asc" },
      select: { id: true, title: true, duration: true },
    }),
  ]);

  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-6 py-8">
      <div>
        <h2 className="font-display text-3xl font-bold text-brand-forest">Profesores</h2>
        <p className="mt-1 text-sm text-slate-600">Asigna los programas que cada profesional puede consultar y administrar.</p>
      </div>
      <AdminTeacherProgramsManager courses={courses} teachers={teachers} />
    </section>
  );
}
