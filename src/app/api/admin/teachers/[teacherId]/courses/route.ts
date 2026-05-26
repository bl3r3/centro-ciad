import { NextResponse } from "next/server";
import { z } from "zod";

import { getCurrentSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const assignmentSchema = z.object({
  courseId: z.string().min(1),
});

type RouteContext = {
  params: Promise<{ teacherId: string }>;
};

export async function POST(request: Request, { params }: RouteContext) {
  const session = await getCurrentSession();

  if (session?.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Solo un administrador puede asignar programas a profesores." }, { status: 403 });
  }

  const [{ teacherId }, parsed] = await Promise.all([params, assignmentSchema.safeParseAsync(await request.json())]);

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos invalidos." }, { status: 400 });
  }

  const [teacher, course] = await Promise.all([
    prisma.user.findFirst({ where: { id: teacherId, role: "TEACHER" } }),
    prisma.course.findUnique({ where: { id: parsed.data.courseId } }),
  ]);

  if (!teacher || !course) {
    return NextResponse.json({ error: "Profesor o programa no encontrado." }, { status: 404 });
  }

  const assignment = await prisma.teacherCourseAssignment.upsert({
    where: {
      teacherId_courseId: {
        teacherId,
        courseId: course.id,
      },
    },
    create: { teacherId, courseId: course.id },
    update: {},
  });

  return NextResponse.json(assignment, { status: 201 });
}

export async function DELETE(request: Request, { params }: RouteContext) {
  const session = await getCurrentSession();

  if (session?.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Solo un administrador puede quitar programas a profesores." }, { status: 403 });
  }

  const [{ teacherId }, parsed] = await Promise.all([params, assignmentSchema.safeParseAsync(await request.json())]);

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos invalidos." }, { status: 400 });
  }

  await prisma.teacherCourseAssignment.deleteMany({
    where: { teacherId, courseId: parsed.data.courseId },
  });

  return NextResponse.json({ ok: true });
}
