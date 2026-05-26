import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft, BookOpen, CheckCircle2, ClipboardCheck } from "lucide-react";

import { SimpleQuiz } from "@/components/simple-quiz";
import { getCurrentSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { getStudentModuleFilter } from "@/lib/student-access";
import { parseQuiz, parseTheory } from "@/lib/theory-content";

export const dynamic = "force-dynamic";

type ModuleTheoryPageProps = {
  params: Promise<{ moduleId: string }>;
};

export default async function ModuleTheoryPage({ params }: ModuleTheoryPageProps) {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login");
  }

  const { moduleId } = await params;
  const moduleFilter = await getStudentModuleFilter(session.user.id, session.user.role);
  const courseModule = await prisma.module.findFirst({
    where: {
      AND: [{ id: moduleId }, moduleFilter],
    },
    include: {
      course: true,
      lessons: {
        orderBy: { order: "asc" },
        include: {
          exercises: {
            where: { status: "PUBLISHED" },
            orderBy: { order: "asc" },
            select: { id: true },
          },
        },
      },
    },
  });

  if (!courseModule) {
    notFound();
  }

  const topicText = `${courseModule.title} ${courseModule.description}`;
  const theory = parseTheory(courseModule.theory, courseModule.description, topicText);
  const quiz = parseQuiz(courseModule.quiz, topicText);
  const exerciseCount = courseModule.lessons.reduce((total, lesson) => total + lesson.exercises.length, 0);

  return (
    <main className="brand-surface min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-4">
          <Link className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700" href={`/student/modules/${courseModule.id}`}>
            <ArrowLeft size={16} />
            Volver a actividades
          </Link>
          <Link
            className="inline-flex items-center gap-2 rounded-md border border-purple-200 bg-purple-50 px-3 py-2 text-sm font-bold text-brand-purple"
            href={`/student/courses/${courseModule.courseId}`}
          >
            <BookOpen size={16} />
            Ver programa
          </Link>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-6 px-6 py-8">
        <div className="grid gap-5 rounded-md border border-slate-200 bg-white p-6 lg:grid-cols-[1fr_260px] lg:items-end">
          <div>
            <p className="text-sm font-semibold text-brand-purple">Teoria del modulo</p>
            <h1 className="font-display mt-1 text-4xl font-bold text-brand-forest">{courseModule.title}</h1>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-600">{theory.intro}</p>
          </div>
          <div className="rounded-md bg-purple-50 p-4">
            <p className="text-sm font-semibold text-brand-purple">{courseModule.course?.title ?? "Programa"}</p>
            <p className="mt-2 text-3xl font-bold text-slate-950">{courseModule.lessons.length}</p>
            <p className="text-sm text-slate-600">clases y {exerciseCount} actividades</p>
          </div>
        </div>

        <TheoryBlocks theory={theory} />

        <section className="rounded-md border border-slate-200 bg-white p-5">
          <div className="flex items-center gap-2">
            <ClipboardCheck className="text-brand-purple" size={20} />
            <h2 className="text-2xl font-bold text-slate-950">Clases del modulo</h2>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-2">
            {courseModule.lessons.map((lesson) => (
              <Link
                className="rounded-md border border-slate-200 p-4 transition hover:border-purple-200 hover:bg-purple-50"
                href={`/student/lessons/${lesson.id}/theory`}
                key={lesson.id}
              >
                <p className="font-bold text-slate-950">{lesson.title}</p>
                <p className="mt-1 text-sm leading-6 text-slate-600">{lesson.summary}</p>
                <p className="mt-3 text-sm font-semibold text-brand-purple">Ver teoria y quiz</p>
              </Link>
            ))}
          </div>
        </section>

        <SimpleQuiz questions={quiz} scope={{ type: "MODULE", id: courseModule.id }} />
      </section>
    </main>
  );
}

function TheoryBlocks({ theory }: { theory: ReturnType<typeof parseTheory> }) {
  return (
    <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-md border border-slate-200 bg-white p-5">
        <h2 className="text-2xl font-bold text-slate-950">Conceptos clave</h2>
        <div className="mt-4 grid gap-3">
          {theory.keyIdeas.map((idea) => (
            <div className="flex gap-3 rounded-md bg-emerald-50 p-3 text-sm leading-6 text-slate-700" key={idea}>
              <CheckCircle2 className="mt-0.5 shrink-0 text-brand-mint" size={18} />
              <p>{idea}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-md border border-slate-200 bg-white p-5">
        <h2 className="text-2xl font-bold text-slate-950">Vocabulario</h2>
        <div className="mt-4 grid gap-3">
          {theory.vocabulary.map((item) => (
            <div className="rounded-md border border-slate-200 p-3" key={item.term}>
              <p className="font-bold text-brand-forest">{item.term}</p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{item.definition}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-3 lg:col-span-2">
        {theory.sections.map((section) => (
          <article className="rounded-md border border-slate-200 bg-white p-5" key={section.title}>
            <h2 className="text-xl font-bold text-slate-950">{section.title}</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">{section.body}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
