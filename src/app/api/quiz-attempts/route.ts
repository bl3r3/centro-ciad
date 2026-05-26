import { NextResponse } from "next/server";
import { z } from "zod";

import { getCurrentSession } from "@/lib/auth";
import { getLearningModuleFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";

const quizAttemptSchema = z.object({
  scopeType: z.enum(["LESSON", "MODULE"]),
  lessonId: z.string().min(1).optional(),
  moduleId: z.string().min(1).optional(),
  score: z.number().int().min(0),
  total: z.number().int().min(1),
});

export const runtime = "nodejs";

export async function POST(request: Request) {
  const session = await getCurrentSession();

  if (!session?.user) {
    return NextResponse.json({ error: "No autenticado." }, { status: 401 });
  }

  const parsed = quizAttemptSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
  }

  const { scopeType, lessonId, moduleId, score, total } = parsed.data;
  const moduleFilter = await getLearningModuleFilter(session.user.id, session.user.role);

  if (scopeType === "LESSON" && !lessonId) {
    return NextResponse.json({ error: "Falta la clase del quiz." }, { status: 400 });
  }

  if (scopeType === "MODULE" && !moduleId) {
    return NextResponse.json({ error: "Falta el módulo del quiz." }, { status: 400 });
  }

  if (scopeType === "LESSON") {
    const lesson = await prisma.lesson.findFirst({ where: { id: lessonId, module: moduleFilter } });

    if (!lesson) {
      return NextResponse.json({ error: "Clase no encontrada." }, { status: 404 });
    }
  }

  if (scopeType === "MODULE") {
    const courseModule = await prisma.module.findFirst({ where: { id: moduleId, AND: [moduleFilter] } });

    if (!courseModule) {
      return NextResponse.json({ error: "Módulo no encontrado." }, { status: 404 });
    }
  }

  const quizAttemptDelegate = (prisma as unknown as {
    quizAttempt?: {
      create(args: unknown): Promise<{ id: string }>;
    };
  }).quizAttempt;

  if (!quizAttemptDelegate) {
    return NextResponse.json({ error: "Reinicia el servidor para activar el registro de quizzes." }, { status: 503 });
  }

  const attempt = await quizAttemptDelegate.create({
    data: {
      scopeType,
      score,
      total,
      passed: score === total,
      userId: session.user.id,
      lessonId: scopeType === "LESSON" ? lessonId : null,
      moduleId: scopeType === "MODULE" ? moduleId : null,
    },
  });

  return NextResponse.json({ attemptId: attempt.id });
}
