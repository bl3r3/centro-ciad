import { NextResponse } from "next/server";
import { z } from "zod";

import { getCurrentSession } from "@/lib/auth";
import { runCodeTests } from "@/lib/code-runner";
import { getLearningModuleFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";

const submissionSchema = z.object({
  exerciseId: z.string().min(1),
  code: z.string().min(1).max(20000),
});

export const runtime = "nodejs";

export async function POST(request: Request) {
  const session = await getCurrentSession();

  if (!session?.user) {
    return NextResponse.json({ error: "No autenticado." }, { status: 401 });
  }

  const parsed = submissionSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Solicitud inválida." }, { status: 400 });
  }

  const moduleFilter = await getLearningModuleFilter(session.user.id, session.user.role);
  const exercise = await prisma.exercise.findFirst({
    where: { id: parsed.data.exerciseId, lesson: { module: moduleFilter } },
    include: { testCases: true },
  });

  if (!exercise || exercise.status !== "PUBLISHED") {
    return NextResponse.json({ error: "Ejercicio no disponible." }, { status: 404 });
  }

  const runnerResult = await runCodeTests(exercise.language, parsed.data.code, exercise.testCases);

  const submission = await prisma.submission.create({
    data: {
      code: parsed.data.code,
      status: runnerResult.status,
      output: runnerResult.results,
      error: runnerResult.error,
      runtimeMs: runnerResult.runtimeMs,
      memoryKb: runnerResult.memoryKb,
      userId: session.user.id,
      exerciseId: exercise.id,
    },
  });

  if (runnerResult.status === "PASSED") {
    await prisma.progress.upsert({
      where: {
        userId_exerciseId: {
          userId: session.user.id,
          exerciseId: exercise.id,
        },
      },
      create: {
        userId: session.user.id,
        exerciseId: exercise.id,
      },
      update: {
        completedAt: new Date(),
      },
    });
  }

  return NextResponse.json({
    submissionId: submission.id,
    status: runnerResult.status,
    results: runnerResult.results,
    error: runnerResult.error,
    runtimeMs: runnerResult.runtimeMs,
    memoryKb: runnerResult.memoryKb,
  });
}
