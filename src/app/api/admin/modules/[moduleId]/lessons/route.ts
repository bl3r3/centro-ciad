import { NextResponse } from "next/server";
import { z } from "zod";

import { canManageContent, getCurrentSession } from "@/lib/auth";
import { getManagedModuleFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";
import { parseQuiz, parseTheory } from "@/lib/theory-content";

const lessonSchema = z.object({
  title: z.string().min(3).max(140),
  summary: z.string().min(10).max(500),
});

type ModuleLessonsRouteProps = {
  params: Promise<{ moduleId: string }>;
};

export async function POST(request: Request, { params }: ModuleLessonsRouteProps) {
  const session = await getCurrentSession();

  if (!canManageContent(session?.user.role)) {
    return NextResponse.json({ error: "No autorizado." }, { status: 403 });
  }

  const { moduleId } = await params;
  const parsed = lessonSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  const moduleFilter = await getManagedModuleFilter(session!.user.id, session!.user.role);
  const courseModule = await prisma.module.findFirst({
    where: { AND: [{ id: moduleId }, moduleFilter] },
    include: { lessons: { select: { id: true } } },
  });

  if (!courseModule) {
    return NextResponse.json({ error: "Módulo no encontrado." }, { status: 404 });
  }

  const topic = `${parsed.data.title} ${parsed.data.summary} ${courseModule.title}`;
  const lesson = await prisma.lesson.create({
    data: {
      moduleId: courseModule.id,
      title: parsed.data.title.trim(),
      summary: parsed.data.summary.trim(),
      guide: "{}",
      theory: JSON.stringify(parseTheory("{}", parsed.data.summary, topic)),
      quiz: JSON.stringify(parseQuiz("[]", topic)),
      order: courseModule.lessons.length,
    },
  });

  return NextResponse.json(lesson, { status: 201 });
}
