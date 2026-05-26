import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, ArrowRight, Atom, Braces, Code2, Database, FileCode2, ServerCog, type LucideIcon } from "lucide-react";

import { getCurrentSession } from "@/lib/auth";
import { getLearningCourseFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type CoursePageProps = {
  params: Promise<{ courseId: string }>;
};

export default async function StudentCoursePage({ params }: CoursePageProps) {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login");
  }

  const { courseId } = await params;
  const courseFilter = await getLearningCourseFilter(session.user.id, session.user.role);
  const [course, completed] = await Promise.all([
    prisma.course.findFirst({
      where: {
        AND: [{ id: courseId }, courseFilter],
      },
      include: {
        modules: {
          orderBy: { order: "asc" },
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
        },
      },
    }),
    prisma.progress.findMany({
      where: { userId: session.user.id },
      select: { exerciseId: true },
    }),
  ]);

  if (!course) {
    notFound();
  }

  const completedIds = new Set(completed.map((item) => item.exerciseId));
  const exercises = course.modules.flatMap((module) => module.lessons.flatMap((lesson) => lesson.exercises));
  const completedCount = exercises.filter((exercise) => completedIds.has(exercise.id)).length;
  const progress = exercises.length > 0 ? Math.round((completedCount / exercises.length) * 100) : 0;

  return (
    <main className="brand-surface min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <Link className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700" href="/student">
            <ArrowLeft size={16} />
            Volver a programas
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-8">
        <div className="grid gap-5 border-b border-slate-200 pb-6 lg:grid-cols-[1fr_280px] lg:items-end">
          <div>
            <p className="text-sm font-semibold text-brand-mint">{course.duration}</p>
            <h1 className="font-display mt-1 text-4xl font-bold text-brand-forest">{course.title}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">{course.description}</p>
          </div>
          {exercises.length > 0 ? (
            <div className="rounded-md border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-slate-700">Progreso del programa</span>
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
              <p className="font-semibold text-brand-purple">Programa de teoria y quizzes</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">Abre cada modulo para leer la leccion y responder su quiz.</p>
            </div>
          )}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {course.modules.map((module) => {
            const visual = getModuleVisual(module.order);
            const moduleExercises = module.lessons.flatMap((lesson) => lesson.exercises);
            const moduleCompleted = moduleExercises.filter((exercise) => completedIds.has(exercise.id)).length;
            const moduleProgress = moduleExercises.length > 0 ? Math.round((moduleCompleted / moduleExercises.length) * 100) : 0;
            const Icon = visual.icon;

            return (
              <Link
                className="group overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                href={`/student/modules/${module.id}`}
                key={module.id}
              >
                <div className={`h-2 ${visual.bar}`} />
                <div className="p-5">
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-md ${visual.iconSurface}`}>
                    <Icon size={24} />
                  </div>
                  <h2 className="mt-5 text-xl font-bold text-slate-950">{module.title.replace(/^.* - /, "")}</h2>
                  <p className="mt-2 min-h-16 text-sm leading-6 text-slate-600">{module.description}</p>
                  {moduleExercises.length > 0 ? (
                    <div className="mt-5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-semibold text-slate-700">{moduleCompleted}/{moduleExercises.length} actividades</span>
                        <span className="text-slate-500">{moduleProgress}%</span>
                      </div>
                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                        <div className={`h-full rounded-full ${visual.bar}`} style={{ width: `${moduleProgress}%` }} />
                      </div>
                    </div>
                  ) : (
                    <p className="mt-5 rounded-md bg-purple-50 px-3 py-2 text-sm font-semibold text-brand-purple">Teoria y quiz disponibles</p>
                  )}
                  <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 group-hover:text-emerald-700">
                    {moduleExercises.length > 0 ? "Ver actividades" : "Ver teoria y quiz"}
                    <ArrowRight size={16} />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </main>
  );
}

function getModuleVisual(order: number): { bar: string; iconSurface: string; icon: LucideIcon } {
  const visuals = [
    { bar: "bg-brand-mint", iconSurface: "bg-emerald-50 text-brand-mint", icon: Code2 },
    { bar: "bg-brand-blue", iconSurface: "bg-indigo-50 text-brand-blue", icon: Braces },
    { bar: "bg-brand-purple", iconSurface: "bg-purple-50 text-brand-purple", icon: Atom },
    { bar: "bg-brand-yellow", iconSurface: "bg-amber-50 text-amber-700", icon: FileCode2 },
    { bar: "bg-brand-pink", iconSurface: "bg-rose-50 text-brand-pink", icon: ServerCog },
    { bar: "bg-brand-forest", iconSurface: "bg-emerald-50 text-brand-forest", icon: Database },
  ];

  return visuals[order] ?? visuals[0];
}
