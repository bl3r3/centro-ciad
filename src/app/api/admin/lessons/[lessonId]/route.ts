import { NextResponse } from "next/server";
import { z } from "zod";

import { canManageContent, getCurrentSession } from "@/lib/auth";
import { getManagedModuleFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";

const theorySchema = z.object({
  intro: z.string().min(1),
  keyIdeas: z.array(z.string().min(1)),
  vocabulary: z.array(z.object({ term: z.string().min(1), definition: z.string().min(1) })),
  sections: z.array(z.object({ title: z.string().min(1), body: z.string().min(1) })),
  practiceTips: z.array(z.string().min(1)),
});

const quizSchema = z.array(
  z.object({
    question: z.string().min(1),
    options: z.array(z.string().min(1)).min(2),
    answerIndex: z.number().int().min(0),
    explanation: z.string().optional(),
  }),
);

const lessonUpdateSchema = z.object({
  title: z.string().min(3).max(140),
  summary: z.string().min(10).max(500),
  theory: theorySchema,
  quiz: quizSchema,
});

type LessonRouteProps = {
  params: Promise<{ lessonId: string }>;
};

export async function PATCH(request: Request, { params }: LessonRouteProps) {
  const session = await getCurrentSession();

  if (!canManageContent(session?.user.role)) {
    return NextResponse.json({ error: "No autorizado." }, { status: 403 });
  }

  const { lessonId } = await params;
  const parsed = lessonUpdateSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  const normalizedQuiz = parsed.data.quiz.map((question) => ({
    ...question,
    answerIndex: Math.min(question.answerIndex, question.options.length - 1),
  }));

  const moduleFilter = await getManagedModuleFilter(session!.user.id, session!.user.role);
  const existingLesson = await prisma.lesson.findFirst({
    where: { id: lessonId, module: moduleFilter },
    select: { id: true },
  });

  if (!existingLesson) {
    return NextResponse.json({ error: "Leccion no encontrada." }, { status: 404 });
  }

  const lesson = await prisma.lesson.update({
    where: { id: lessonId },
    data: {
      title: parsed.data.title.trim(),
      summary: parsed.data.summary.trim(),
      theory: JSON.stringify(parsed.data.theory),
      quiz: JSON.stringify(normalizedQuiz),
    },
  });

  return NextResponse.json(lesson);
}
