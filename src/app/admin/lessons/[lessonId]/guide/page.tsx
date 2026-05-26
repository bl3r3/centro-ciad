import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { PrintGuideButton } from "@/components/print-guide-button";
import { canManageContent, getCurrentSession } from "@/lib/auth";
import { getManagedModuleFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";
import { parseQuiz, parseTheory } from "@/lib/theory-content";

export const dynamic = "force-dynamic";

type LessonGuidePageProps = {
  params: Promise<{ lessonId: string }>;
};

type LessonGuide = {
  overview?: string;
  objectives?: string[];
  materials?: string[];
  agenda?: Array<{ minutes: number; title: string; description: string }>;
  teacherNotes?: string[];
  checks?: string[];
};

export default async function LessonGuidePage({ params }: LessonGuidePageProps) {
  const session = await getCurrentSession();

  if (!session?.user) {
    redirect("/login");
  }

  if (!canManageContent(session.user.role)) {
    redirect("/student");
  }

  const { lessonId } = await params;
  const moduleFilter = await getManagedModuleFilter(session.user.id, session.user.role);
  const lesson = await prisma.lesson.findFirst({
    where: { id: lessonId, module: moduleFilter },
    include: {
      module: {
        include: {
          course: true,
        },
      },
      exercises: {
        orderBy: { order: "asc" },
        include: {
          testCases: {
            where: { isHidden: false },
            orderBy: { createdAt: "asc" },
          },
        },
      },
    },
  });

  if (!lesson) {
    notFound();
  }

  const guide = parseGuide(lesson.guide);
  const topicText = `${lesson.title} ${lesson.summary} ${lesson.module.title}`;
  const theory = parseTheory(lesson.theory, lesson.summary, topicText);
  const quiz = parseQuiz(lesson.quiz, topicText);

  return (
    <section className="min-h-screen bg-slate-50 print:bg-white">
      <div className="border-b border-slate-200 bg-white print:hidden">
        <div className="mx-auto flex max-w-4xl items-center justify-between gap-4 px-6 py-4">
          <Link className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700" href="/admin/programas">
            <ArrowLeft size={16} />
            Volver a programas
          </Link>
          <PrintGuideButton />
        </div>
      </div>

      <article className="mx-auto max-w-4xl bg-white px-6 py-8 print:px-0">
        <div className="border-b border-slate-200 pb-6">
          <p className="text-sm font-semibold text-emerald-700">{lesson.module.course?.title ?? "Programa"}</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">{lesson.title}</h1>
          <p className="mt-2 text-sm text-slate-500">{lesson.module.title}</p>
          <p className="mt-4 text-base leading-7 text-slate-700">{guide.overview ?? lesson.summary}</p>
        </div>

        <GuideSection title="Objetivos" items={guide.objectives} />
        <GuideSection title="Materiales" items={guide.materials} />

        <section className="mt-8">
          <h2 className="text-xl font-bold text-slate-950">Teoría para explicar</h2>
          <p className="mt-3 text-sm leading-7 text-slate-700">{theory.intro}</p>

          {theory.keyIdeas.length > 0 ? (
            <div className="mt-4">
              <h3 className="font-semibold text-slate-900">Ideas principales</h3>
              <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-700">
                {theory.keyIdeas.map((idea) => (
                  <li className="rounded-md border border-slate-200 px-3 py-2" key={idea}>
                    {idea}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {theory.sections.length > 0 ? (
            <div className="mt-4 grid gap-3">
              {theory.sections.map((section) => (
                <article className="rounded-md border border-slate-200 p-4" key={section.title}>
                  <h3 className="font-semibold text-slate-900">{section.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">{section.body}</p>
                </article>
              ))}
            </div>
          ) : null}
        </section>

        {quiz.length > 0 ? (
          <section className="mt-8">
            <h2 className="text-xl font-bold text-slate-950">Quiz de selección simple</h2>
            <div className="mt-4 grid gap-3">
              {quiz.map((question, index) => (
                <div className="rounded-md border border-slate-200 p-4" key={question.question}>
                  <h3 className="font-semibold text-slate-900">
                    {index + 1}. {question.question}
                  </h3>
                  <ol className="mt-3 grid gap-2 text-sm leading-6 text-slate-700">
                    {question.options.map((option, optionIndex) => (
                      <li
                        className={`rounded-md px-3 py-2 ${
                          optionIndex === question.answerIndex ? "bg-emerald-50 font-semibold text-emerald-800" : "bg-slate-50"
                        }`}
                        key={option}
                      >
                        {option}
                      </li>
                    ))}
                  </ol>
                  {question.explanation ? <p className="mt-3 text-sm leading-6 text-slate-600">{question.explanation}</p> : null}
                </div>
              ))}
            </div>
          </section>
        ) : null}

        <section className="mt-8">
          <h2 className="text-xl font-bold text-slate-950">Agenda sugerida</h2>
          <div className="mt-4 grid gap-3">
            {(guide.agenda ?? []).map((item) => (
              <div className="rounded-md border border-slate-200 p-4" key={`${item.minutes}-${item.title}`}>
                <div className="flex items-start justify-between gap-4">
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">{item.minutes} min</span>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <h2 className="text-xl font-bold text-slate-950">Actividades de la lección</h2>
          <div className="mt-4 grid gap-3">
            {lesson.exercises.map((exercise) => (
              <div className="rounded-md border border-slate-200 p-4" key={exercise.id}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-slate-900">{exercise.title}</h3>
                  <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">
                    {exercise.language === "HTML" ? "HTML" : exercise.language === "CSS" ? "CSS" : exercise.language === "JAVASCRIPT" ? "JavaScript" : "Python"}
                  </span>
                </div>
                <p className="mt-2 whitespace-pre-line text-sm leading-6 text-slate-600">{exercise.prompt}</p>
                {exercise.testCases[0] ? (
                  <div className="mt-3 rounded-md bg-slate-50 p-3 text-sm text-slate-600">
                    {exercise.language === "HTML" || exercise.language === "CSS" ? (
                      <p>Escribe {exercise.language === "HTML" ? "el marcado solicitado" : "las reglas CSS solicitadas"} en el editor.</p>
                    ) : (
                      <p>
                        Ejecuta: <code>{exercise.testCases[0].input}</code>
                      </p>
                    )}
                    <p className="mt-1">
                      Espera: <code>{exercise.testCases[0].expected}</code>
                    </p>
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        <GuideSection title="Notas para el profesor" items={guide.teacherNotes} />
        <GuideSection title="Chequeo de comprensión" items={guide.checks} />
      </article>
    </section>
  );
}

function GuideSection({ title, items }: { title: string; items?: string[] }) {
  if (!items?.length) {
    return null;
  }

  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold text-slate-950">{title}</h2>
      <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-700">
        {items.map((item) => (
          <li className="rounded-md border border-slate-200 px-3 py-2" key={item}>
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function parseGuide(value: string): LessonGuide {
  try {
    const parsed = JSON.parse(value) as LessonGuide;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}
