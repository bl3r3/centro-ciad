import { NextResponse } from "next/server";
import { z } from "zod";

import { canManageContent, getCurrentSession } from "@/lib/auth";
import { getManagedModuleFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";

const exerciseSchema = z.object({
  lessonId: z.string().min(1),
  slug: z.string().regex(/^[a-z0-9-]+$/),
  title: z.string().min(3),
  prompt: z.string().min(10),
  starterCode: z.string().min(1),
  language: z.enum(["HTML", "CSS", "PYTHON", "JAVASCRIPT"]).default("PYTHON"),
  difficulty: z.enum(["BEGINNER", "EASY", "MEDIUM"]).default("BEGINNER"),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
  order: z.number().int().min(0),
  testCases: z
    .array(
      z.object({
        name: z.string().min(1),
        input: z.string().min(1),
        expected: z.string(),
        isHidden: z.boolean().default(false),
      }),
    )
    .min(1),
});

export async function POST(request: Request) {
  const session = await getCurrentSession();

  if (!canManageContent(session?.user.role)) {
    return NextResponse.json({ error: "No autorizado." }, { status: 403 });
  }

  const parsed = exerciseSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos.", details: parsed.error.flatten() }, { status: 400 });
  }

  const { testCases, ...exercise } = parsed.data;
  const moduleFilter = await getManagedModuleFilter(session!.user.id, session!.user.role);
  const lesson = await prisma.lesson.findFirst({
    where: { id: exercise.lessonId, module: moduleFilter },
    select: { id: true },
  });

  if (!lesson) {
    return NextResponse.json({ error: "Leccion no encontrada." }, { status: 404 });
  }

  const created = await prisma.exercise.create({
    data: {
      ...exercise,
      testCases: {
        create: testCases,
      },
    },
    include: { testCases: true },
  });

  return NextResponse.json(created, { status: 201 });
}
