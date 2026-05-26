import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, Code2, Lightbulb, ListChecks } from "lucide-react";

import { SimpleQuiz } from "@/components/simple-quiz";
import { getCurrentSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getStudentModuleFilter } from "@/lib/student-access";
import { parseQuiz, parseTheory } from "@/lib/theory-content";

export const dynamic = "force-dynamic";

type LessonTheoryPageProps = {
  params: Promise<{ lessonId: string }>;
};

export default async function LessonTheoryPage({ params }: LessonTheoryPageProps) {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login");
  }

  const { lessonId } = await params;
  const moduleFilter = await getStudentModuleFilter(session.user.id, session.user.role);
  const lesson = await prisma.lesson.findFirst({
    where: {
      id: lessonId,
      module: moduleFilter,
    },
    include: {
      module: { include: { course: true } },
      exercises: {
        where: { status: "PUBLISHED" },
        orderBy: { order: "asc" },
        select: {
          id: true,
          slug: true,
          title: true,
          prompt: true,
          language: true,
          difficulty: true,
        },
      },
    },
  });

  if (!lesson) {
    notFound();
  }

  const topicText = `${lesson.title} ${lesson.summary} ${lesson.module.title}`;
  const theory = parseTheory(lesson.theory, lesson.summary, topicText);
  const quiz = parseQuiz(lesson.quiz, topicText);

  return (
    <main className="brand-surface min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <Link className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700" href={`/student/modules/${lesson.module.id}`}>
            <ArrowLeft size={16} />
            Volver a actividades
          </Link>
          <Link
            className="inline-flex items-center gap-2 rounded-md border border-purple-200 bg-purple-50 px-3 py-2 text-sm font-bold text-brand-purple"
            href={`/student/modules/${lesson.module.id}/theory`}
          >
            <Lightbulb size={16} />
            Teoria del modulo
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-8">
        <div className="rounded-md border border-slate-200 bg-white p-6">
          <p className="text-sm font-semibold text-brand-purple">{lesson.module.title}</p>
          <h1 className="font-display mt-1 text-4xl font-bold text-brand-forest">{lesson.title}</h1>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{theory.intro}</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
          <section className="grid gap-4">
            <div className="rounded-md border border-slate-200 bg-white p-5">
              <h2 className="text-2xl font-bold text-slate-950">Ideas principales</h2>
              <div className="mt-4 grid gap-3">
                {theory.keyIdeas.map((idea) => (
                  <div className="rounded-md bg-purple-50 p-3 text-sm leading-6 text-slate-700" key={idea}>
                    {idea}
                  </div>
                ))}
              </div>
            </div>

            {theory.sections.map((section) => (
              <article className="rounded-md border border-slate-200 bg-white p-5" key={section.title}>
                <h2 className="text-xl font-bold text-slate-950">{section.title}</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">{section.body}</p>
              </article>
            ))}
          </section>

          <aside className="grid content-start gap-4">
            <section className="rounded-md border border-slate-200 bg-white p-5">
              <h2 className="text-xl font-bold text-slate-950">Vocabulario</h2>
              <div className="mt-4 grid gap-3">
                {theory.vocabulary.map((item) => (
                  <div className="rounded-md border border-slate-200 p-3" key={item.term}>
                    <p className="font-bold text-brand-forest">{item.term}</p>
                    <p className="mt-1 text-sm leading-6 text-slate-600">{item.definition}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-md border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2">
                <ListChecks className="text-brand-mint" size={20} />
                <h2 className="text-xl font-bold text-slate-950">Tips de practica</h2>
              </div>
              <ul className="mt-4 grid gap-2 text-sm leading-6 text-slate-600">
                {theory.practiceTips.map((tip) => (
                  <li className="rounded-md bg-emerald-50 p-3" key={tip}>
                    {tip}
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>

        <section className="rounded-md border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2">
            <Code2 className="text-brand-purple" size={20} />
            <h2 className="text-2xl font-bold text-slate-950">Practica conectada</h2>
          </div>
          <div className="mt-4 grid gap-2">
            {lesson.exercises.map((exercise) => (
              <Link
                className="flex items-center justify-between gap-4 rounded-md border border-slate-200 p-3 transition hover:border-purple-200 hover:bg-purple-50"
                href={`/student/exercises/${exercise.slug}`}
                key={exercise.id}
              >
                <span className="font-medium text-slate-900">{exercise.title}</span>
                <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
                  {exercise.language === "HTML" ? "HTML" : exercise.language === "CSS" ? "CSS" : exercise.language === "JAVASCRIPT" ? "JS" : "PY"}
                </span>
              </Link>
            ))}
          </div>
        </section>

        <SimpleQuiz questions={quiz} scope={{ type: "LESSON", id: lesson.id }} />
      </section>
    </main>
  );
}
