import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, BookOpen, CheckCircle2, Circle } from "lucide-react";

import { getCurrentSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getStudentModuleFilter } from "@/lib/student-access";

export const dynamic = "force-dynamic";

type ModulePageProps = {
  params: Promise<{ moduleId: string }>;
};

export default async function StudentModulePage({ params }: ModulePageProps) {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login");
  }

  const { moduleId } = await params;
  const moduleFilter = await getStudentModuleFilter(session.user.id, session.user.role);
  const [module, completed] = await Promise.all([
    prisma.module.findFirst({
      where: {
        AND: [{ id: moduleId }, moduleFilter],
      },
      include: {
        lessons: {
          orderBy: { order: "asc" },
          include: {
            exercises: {
              where: { status: "PUBLISHED" },
              orderBy: { order: "asc" },
            },
          },
        },
      },
    }),
    prisma.progress.findMany({
      where: { userId: session.user.id },
      select: { exerciseId: true },
    }),
  ]);

  if (!module) {
    notFound();
  }

  const completedIds = new Set(completed.map((item) => item.exerciseId));
  const exercises = module.lessons.flatMap((lesson) => lesson.exercises);
  const completedCount = exercises.filter((exercise) => completedIds.has(exercise.id)).length;
  const progress = exercises.length > 0 ? Math.round((completedCount / exercises.length) * 100) : 0;

  return (
    <main className="brand-surface min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <Link className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700" href="/student">
            <ArrowLeft size={16} />
            Volver a los modulos
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-8">
        <div className="grid gap-5 border-b border-slate-200 pb-6 lg:grid-cols-[1fr_280px] lg:items-end">
          <div>
            <p className="text-sm font-semibold text-brand-mint">Mes {module.order + 1}</p>
            <h1 className="font-display mt-1 text-4xl font-bold text-brand-forest">{module.title.replace(/^Mes \d+ - /, "")}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{module.description}</p>
            <Link
              className="mt-4 inline-flex items-center gap-2 rounded-md bg-brand-purple px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-[#8752f0]"
              href={`/student/modules/${module.id}/theory`}
            >
              <BookOpen size={16} />
              Ver teoria y quiz del modulo
            </Link>
          </div>
          {exercises.length > 0 ? (
            <div className="rounded-md border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-700">Progreso del modulo</span>
                <span className="text-slate-500">{progress}%</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full rounded-full bg-emerald-600" style={{ width: `${progress}%` }} />
              </div>
              <p className="mt-3 text-sm text-slate-500">
                {completedCount}/{exercises.length} actividades completadas
              </p>
            </div>
          ) : (
            <div className="rounded-md border border-purple-200 bg-purple-50 p-4">
              <p className="font-semibold text-brand-purple">Teoria y quiz disponibles</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Lee el contenido del modulo y completa el quiz breve.</p>
            </div>
          )}
        </div>

        <div className="grid gap-5">
          {module.lessons.map((lesson) => (
            <section className="rounded-md border border-slate-200 bg-white p-5" key={lesson.id}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold text-slate-950">{lesson.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{lesson.summary}</p>
                </div>
                <Link
                  className="inline-flex items-center gap-2 rounded-md border border-purple-200 bg-purple-50 px-3 py-2 text-sm font-bold text-brand-purple transition hover:bg-purple-100"
                  href={`/student/lessons/${lesson.id}/theory`}
                >
                  <BookOpen size={16} />
                  Teoria
                </Link>
              </div>
              <div className="mt-4 grid gap-2">
                {lesson.exercises.length === 0 ? (
                  <p className="rounded-md bg-purple-50 p-3 text-sm text-slate-600">Esta leccion se completa desde su teoria y quiz.</p>
                ) : lesson.exercises.map((exercise) => {
                  const done = completedIds.has(exercise.id);

                  return (
                    <Link
                      className="flex items-center justify-between gap-4 rounded-md border border-slate-200 p-3 transition hover:border-emerald-300 hover:bg-emerald-50"
                      href={`/student/exercises/${exercise.slug}`}
                      key={exercise.id}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        {done ? (
                          <CheckCircle2 className="shrink-0 text-emerald-700" size={20} />
                        ) : (
                          <Circle className="shrink-0 text-slate-400" size={20} />
                        )}
                        <span className="truncate font-medium text-slate-900">{exercise.title}</span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
                          {exercise.language === "HTML" ? "HTML" : exercise.language === "CSS" ? "CSS" : exercise.language === "JAVASCRIPT" ? "JS" : "PY"}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
                          {exercise.difficulty}
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </section>
    </main>
  );
}
