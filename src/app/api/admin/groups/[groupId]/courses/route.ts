import { NextResponse } from "next/server";
import { z } from "zod";

import { canManageContent, getCurrentSession } from "@/lib/auth";
import { getManagedCourseFilter, getManagedGroupFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";

const assignmentSchema = z.object({
  courseId: z.string().min(1),
});

type RouteContext = {
  params: Promise<{ groupId: string }>;
};

export async function POST(request: Request, context: RouteContext) {
  const session = await getCurrentSession();

  if (!canManageContent(session?.user.role)) {
    return NextResponse.json({ error: "No autorizado." }, { status: 403 });
  }

  const [{ groupId }, parsed] = await Promise.all([context.params, assignmentSchema.safeParseAsync(await request.json())]);

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  const [courseFilter, groupFilter] = await Promise.all([
    getManagedCourseFilter(session!.user.id, session!.user.role),
    getManagedGroupFilter(session!.user.id, session!.user.role),
  ]);
  const [group, course] = await Promise.all([
    prisma.userGroup.findFirst({ where: { AND: [{ id: groupId }, groupFilter] } }),
    prisma.course.findFirst({ where: { AND: [{ id: parsed.data.courseId }, courseFilter] } }),
  ]);

  if (!group || !course) {
    return NextResponse.json({ error: "Grupo o programa no encontrado." }, { status: 404 });
  }

  const assignment = await prisma.groupCourseAssignment.upsert({
    where: {
      groupId_courseId: {
        groupId,
        courseId: parsed.data.courseId,
      },
    },
    update: {},
    create: {
      groupId,
      courseId: parsed.data.courseId,
    },
  });

  return NextResponse.json(assignment, { status: 201 });
}
