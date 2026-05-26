import { NextResponse } from "next/server";
import { z } from "zod";

import { canManageContent, getCurrentSession } from "@/lib/auth";
import { getManagedCourseFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";
import { parseQuiz, parseTheory } from "@/lib/theory-content";

const moduleSchema = z.object({
  courseId: z.string().min(1),
  title: z.string().min(3).max(140),
  description: z.string().min(10).max(500),
});

export async function POST(request: Request) {
  const session = await getCurrentSession();

  if (!canManageContent(session?.user.role)) {
    return NextResponse.json({ error: "No autorizado." }, { status: 403 });
  }

  const parsed = moduleSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  const courseFilter = await getManagedCourseFilter(session!.user.id, session!.user.role);
  const course = await prisma.course.findFirst({
    where: { AND: [{ id: parsed.data.courseId }, courseFilter] },
    include: { modules: { select: { id: true } } },
  });

  if (!course) {
    return NextResponse.json({ error: "Programa no encontrado." }, { status: 404 });
  }

  const topic = `${parsed.data.title} ${parsed.data.description}`;
  const courseModule = await prisma.module.create({
    data: {
      courseId: course.id,
      title: parsed.data.title.trim(),
      description: parsed.data.description.trim(),
      theory: JSON.stringify(parseTheory("{}", parsed.data.description, topic)),
      quiz: JSON.stringify(parseQuiz("[]", topic)),
      order: course.modules.length,
    },
  });

  return NextResponse.json(courseModule, { status: 201 });
}
