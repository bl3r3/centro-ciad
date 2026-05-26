import { AdminCourseContentManager } from "@/components/admin-course-content-manager";
import { getCurrentSession } from "@/lib/auth";
import { getManagedCourseFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminProgramsPage() {
  const session = await getCurrentSession();
  const courseFilter = await getManagedCourseFilter(session!.user.id, session!.user.role);
  const [modules, courses] = await Promise.all([
    prisma.module.findMany({
      where: { course: courseFilter },
      orderBy: [{ course: { order: "asc" } }, { order: "asc" }],
      include: {
        course: true,
        lessons: {
          orderBy: { order: "asc" },
          include: {
            exercises: {
              orderBy: { order: "asc" },
            },
          },
        },
      },
    }),
    prisma.course.findMany({
      where: courseFilter,
      orderBy: { order: "asc" },
      select: {
        id: true,
        title: true,
        description: true,
        duration: true,
      },
    }),
  ]);

  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-6 py-8">
      <div>
        <h2 className="font-display text-3xl font-bold text-brand-forest">Programas</h2>
        <p className="mt-1 text-sm text-slate-600">Gestiona los programas, modulos, lecciones y material educativo.</p>
      </div>
      <AdminCourseContentManager canCreatePrograms={session!.user.role === "ADMIN"} courses={courses} modules={modules} />
    </section>
  );
}
