import { AdminGroupsManager } from "@/components/admin-groups-manager";
import { getCurrentSession } from "@/lib/auth";
import { getManagedCourseFilter, getManagedGroupFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminGroupsPage() {
  const session = await getCurrentSession();
  const [courseFilter, groupFilter] = await Promise.all([
    getManagedCourseFilter(session!.user.id, session!.user.role),
    getManagedGroupFilter(session!.user.id, session!.user.role),
  ]);
  const [groups, courses, users] = await Promise.all([
    prisma.userGroup.findMany({
      where: groupFilter,
      orderBy: { createdAt: "desc" },
      include: {
        memberships: {
          include: {
            user: {
              select: { id: true, name: true, email: true, role: true },
            },
          },
        },
        assignedModules: {
          include: {
            module: {
              select: { id: true, title: true },
            },
          },
        },
        assignedCourses: {
          where: { course: courseFilter },
          include: {
            course: {
              select: { id: true, title: true, duration: true },
            },
          },
        },
      },
    }),
    prisma.course.findMany({
      where: courseFilter,
      orderBy: { order: "asc" },
      select: { id: true, title: true, description: true, duration: true },
    }),
    prisma.user.findMany({
      where: { role: "STUDENT" },
      orderBy: { name: "asc" },
      select: { id: true, name: true, email: true, role: true },
    }),
  ]);

  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-6 py-8">
      <div>
        <h2 className="font-display text-3xl font-bold text-brand-forest">Grupos</h2>
        <p className="mt-1 text-sm text-slate-600">Organiza alumnos y asigna programas a sus recorridos.</p>
      </div>
      <AdminGroupsManager canCreateGroups={session!.user.role === "ADMIN"} courses={courses} groups={groups} users={users} />
    </section>
  );
}
