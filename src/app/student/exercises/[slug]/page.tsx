import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { ExerciseHints } from "@/components/exercise-hints";
import { SubmitSolution } from "@/components/submit-solution";
import { getCurrentSession } from "@/lib/auth";
import { getLearningModuleFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type ExercisePageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ExercisePage({ params }: ExercisePageProps) {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login");
  }

  const { slug } = await params;
  const moduleFilter = await getLearningModuleFilter(session.user.id, session.user.role);
  const exercise = await prisma.exercise.findFirst({
    where: { slug, lesson: { module: moduleFilter } },
    include: {
      lesson: { include: { module: true } },
      testCases: {
        where: { isHidden: false },
      },
    },
  });

  if (!exercise || exercise.status !== "PUBLISHED") {
    notFound();
  }

  const publishedExercises = await prisma.exercise.findMany({
    where: { status: "PUBLISHED", lesson: { module: moduleFilter } },
    orderBy: [{ lesson: { module: { order: "asc" } } }, { lesson: { order: "asc" } }, { order: "asc" }],
    select: {
      id: true,
      slug: true,
      title: true,
    },
  });

  const currentIndex = publishedExercises.findIndex((item) => item.id === exercise.id);
  const previousExercise = currentIndex > 0 ? publishedExercises[currentIndex - 1] : null;
  const nextExercise = currentIndex >= 0 ? publishedExercises[currentIndex + 1] : null;
  const hints = parseHints(exercise.hints);

  return (
    <main className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <Link
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700"
            href={`/student/modules/${exercise.lesson.module.id}`}
          >
            <ArrowLeft size={16} />
            Volver a actividades
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-8 lg:grid-cols-[0.9fr_1.1fr]">
        <aside className="grid content-start gap-5">
          <div className="rounded-md border border-slate-200 bg-white p-5">
            <p className="text-sm font-semibold text-emerald-700">{exercise.lesson.module.title}</p>
            <h1 className="mt-2 text-3xl font-bold text-slate-950">{exercise.title}</h1>
            <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-700">{exercise.prompt}</p>
          </div>
          <ExerciseHints hints={hints} />
          <div className="rounded-md border border-slate-200 bg-white p-5">
            <h2 className="font-semibold text-slate-950">Tests visibles</h2>
            <div className="mt-4 grid gap-3">
              {exercise.testCases.map((test) => (
                <div key={test.id} className="rounded-md bg-slate-50 p-3">
                  <p className="font-medium text-slate-800">{test.name}</p>
                  {exercise.language === "HTML" || exercise.language === "CSS" ? (
                    <p className="mt-2 text-sm text-slate-600">
                      Escribe {exercise.language === "HTML" ? "el marcado solicitado" : "las reglas CSS solicitadas"} en el editor.
                    </p>
                  ) : (
                    <p className="mt-2 text-sm text-slate-600">
                      Ejecuta: <code>{test.input}</code>
                    </p>
                  )}
                  <p className="mt-1 text-sm text-slate-600">
                    Espera: <code>{test.expected}</code>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </aside>

        <SubmitSolution
          exerciseId={exercise.id}
          language={exercise.language}
          previousExercise={
            previousExercise ? { href: `/student/exercises/${previousExercise.slug}`, title: previousExercise.title } : null
          }
          nextExercise={nextExercise ? { href: `/student/exercises/${nextExercise.slug}`, title: nextExercise.title } : null}
          starterCode={exercise.starterCode}
        />
      </section>
    </main>
  );
}

function parseHints(hints: string) {
  try {
    const parsed = JSON.parse(hints);

    if (Array.isArray(parsed)) {
      return parsed.filter((hint): hint is string => typeof hint === "string" && hint.trim().length > 0);
    }
  } catch {
    return [];
  }

  return [];
}
