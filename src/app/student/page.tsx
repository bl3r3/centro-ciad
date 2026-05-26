import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowRight,
  Atom,
  BookOpen,
  Braces,
  Code2,
  Database,
  LayoutDashboard,
  Languages,
  ServerCog,
  type LucideIcon,
} from "lucide-react";

import { BrandLogo } from "@/components/brand-logo";
import { SignOutButton } from "@/components/sign-out-button";
import { getCurrentSession } from "@/lib/auth";
import { getLearningCourseFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function StudentDashboard() {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login");
  }

  const [courseFilter, completed] = await Promise.all([
    getLearningCourseFilter(session.user.id, session.user.role),
    prisma.progress.findMany({
      where: { userId: session.user.id },
      select: { exerciseId: true },
    }),
  ]);

  const courses = await prisma.course.findMany({
    orderBy: { order: "asc" },
    where: courseFilter,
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
  });

  const completedIds = new Set(completed.map((item) => item.exerciseId));
  const totalExercises = courses.flatMap((course) => course.modules.flatMap((module) => module.lessons.flatMap((lesson) => lesson.exercises))).length;
  const totalCompleted = courses
    .flatMap((course) => course.modules.flatMap((module) => module.lessons.flatMap((lesson) => lesson.exercises)))
    .filter((exercise) => completedIds.has(exercise.id)).length;

  return (
    <main className="brand-surface min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <div className="flex items-center gap-4">
            <BrandLogo compact />
            <h1 className="font-display text-2xl font-bold text-brand-forest">Ruta de aprendizaje</h1>
          </div>
          <div className="flex items-center gap-3">
            {session.user.role !== "STUDENT" ? (
              <Link
                className="inline-flex h-10 items-center gap-2 rounded-md border border-slate-300 bg-white px-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                href="/admin"
              >
                <LayoutDashboard size={16} />
                Admin
              </Link>
            ) : null}
            <SignOutButton />
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-8">
        {courses.length === 0 ? (
          <div className="grid min-h-[520px] place-items-center">
            <div className="max-w-md rounded-md border border-dashed border-slate-300 bg-white p-8 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-md bg-emerald-50 text-emerald-700">
                <BookOpenOpenIcon />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-slate-950">Aún no tienes programas asignados</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Tu cuenta ya está activa. Cuando se asignen programas a tu perfil, aparecerán aquí.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="grid gap-4 border-b border-slate-200 pb-6 md:grid-cols-[1fr_auto] md:items-end">
              <div>
                <p className="text-sm font-semibold text-brand-mint">Programas disponibles</p>
                <h2 className="font-display mt-1 text-4xl font-bold text-brand-forest">Elige un programa para ver sus módulos</h2>
              </div>
              <div className="rounded-md border border-slate-200 bg-white px-4 py-3">
                <p className="text-sm text-slate-500">Progreso total</p>
                <p className="mt-1 text-2xl font-bold text-slate-950">
                  {totalCompleted}/{totalExercises}
                </p>
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {courses.map((course) => {
                const visual = getModuleVisual(course.order);
                const courseExercises = course.modules.flatMap((module) => module.lessons.flatMap((lesson) => lesson.exercises));
                const courseCompleted = courseExercises.filter((exercise) => completedIds.has(exercise.id)).length;
                const progress = courseExercises.length > 0 ? Math.round((courseCompleted / courseExercises.length) * 100) : 0;
                const Icon = visual.icon;

                return (
                  <Link
                    className="group overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
                    href={`/student/courses/${course.id}`}
                    key={course.id}
                  >
                    <div className={`h-2 ${visual.bar}`} />
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-4">
                        <div className={`inline-flex h-12 w-12 items-center justify-center rounded-md ${visual.iconSurface}`}>
                          <Icon size={24} />
                        </div>
                        <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
                          {course.duration}
                        </span>
                      </div>
                      <h3 className="mt-5 text-xl font-bold text-slate-950">{course.title}</h3>
                      <p className="mt-2 min-h-16 text-sm leading-6 text-slate-600">{course.description}</p>
                      {courseExercises.length > 0 ? (
                        <div className="mt-5">
                          <div className="flex items-center justify-between text-sm">
                            <span className="font-semibold text-slate-700">{courseCompleted}/{courseExercises.length} actividades</span>
                            <span className="text-slate-500">{progress}%</span>
                          </div>
                          <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100">
                            <div className={`h-full rounded-full ${visual.bar}`} style={{ width: `${progress}%` }} />
                          </div>
                        </div>
                      ) : (
                        <p className="mt-5 rounded-md bg-purple-50 px-3 py-2 text-sm font-semibold text-brand-purple">Teoria y quizzes disponibles</p>
                      )}
                      <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-slate-900 group-hover:text-emerald-700">
                        Ver módulos
                        <ArrowRight size={16} />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </>
        )}
      </section>
    </main>
  );
}

function BookOpenOpenIcon() {
  return <BookOpen size={26} />;
}

function getModuleVisual(order: number): { bar: string; iconSurface: string; icon: LucideIcon } {
  const visuals = [
    { bar: "bg-brand-mint", iconSurface: "bg-emerald-50 text-brand-mint", icon: Code2 },
    { bar: "bg-brand-blue", iconSurface: "bg-indigo-50 text-brand-blue", icon: Braces },
    { bar: "bg-brand-purple", iconSurface: "bg-purple-50 text-brand-purple", icon: Atom },
    { bar: "bg-brand-yellow", iconSurface: "bg-amber-50 text-amber-700", icon: Languages },
    { bar: "bg-brand-pink", iconSurface: "bg-rose-50 text-brand-pink", icon: ServerCog },
    { bar: "bg-brand-forest", iconSurface: "bg-emerald-50 text-brand-forest", icon: Database },
  ];

  return visuals[order] ?? visuals[0];
}
