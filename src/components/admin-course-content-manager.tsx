"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpen, FileText, Pencil, Plus, Save, X } from "lucide-react";

import type { QuizQuestion, TheoryContent } from "@/lib/theory-content";

type AdminCourse = {
  id: string;
  title: string;
  description: string;
  duration: string;
};

type AdminLesson = {
  id: string;
  title: string;
  summary: string;
  theory: string;
  quiz: string;
  exercises: Array<{ id: string }>;
};

type AdminModule = {
  id: string;
  title: string;
  description: string;
  courseId: string | null;
  lessons: AdminLesson[];
};

type AdminCourseContentManagerProps = {
  courses: AdminCourse[];
  modules: AdminModule[];
  canCreatePrograms: boolean;
};

type EditableLesson = {
  id: string;
  title: string;
  summary: string;
  theoryIntro: string;
  keyIdeas: string;
  vocabulary: string;
  sections: string;
  practiceTips: string;
  quiz: string;
};

export function AdminCourseContentManager({ canCreatePrograms, courses, modules }: AdminCourseContentManagerProps) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingLesson, setEditingLesson] = useState<EditableLesson | null>(null);
  const [openModuleFormCourseId, setOpenModuleFormCourseId] = useState<string | null>(null);
  const [openLessonFormModuleId, setOpenLessonFormModuleId] = useState<string | null>(null);
  const totalLessons = modules.reduce((total, courseModule) => total + courseModule.lessons.length, 0);
  const modulesByCourse = useMemo(
    () => courses.map((course) => ({ course, modules: modules.filter((courseModule) => courseModule.courseId === course.id) })),
    [courses, modules],
  );

  async function createCourse(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/courses", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        title: form.get("title"),
        description: form.get("description"),
        duration: form.get("duration"),
        moduleTitle: form.get("moduleTitle"),
        moduleDescription: form.get("moduleDescription"),
        lessonTitle: form.get("lessonTitle"),
        lessonSummary: form.get("lessonSummary"),
      }),
    });

    setIsSubmitting(false);

    if (!response.ok) {
      const payload = await response.json();
      setMessage(payload.error ?? "No se pudo crear el programa.");
      return;
    }

    event.currentTarget.reset();
    router.refresh();
  }

  async function saveLesson(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!editingLesson) {
      return;
    }

    setMessage("");
    setIsSubmitting(true);

    const response = await fetch(`/api/admin/lessons/${editingLesson.id}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        title: editingLesson.title,
        summary: editingLesson.summary,
        theory: lessonToTheory(editingLesson),
        quiz: parseQuizLines(editingLesson.quiz),
      }),
    });

    setIsSubmitting(false);

    if (!response.ok) {
      const payload = await response.json();
      setMessage(payload.error ?? "No se pudo actualizar la lección.");
      return;
    }

    setEditingLesson(null);
    router.refresh();
  }

  async function createModule(event: React.FormEvent<HTMLFormElement>, courseId: string) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/admin/modules", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        courseId,
        title: form.get("title"),
        description: form.get("description"),
      }),
    });

    setIsSubmitting(false);

    if (!response.ok) {
      const payload = await response.json();
      setMessage(payload.error ?? "No se pudo crear el módulo.");
      return;
    }

    event.currentTarget.reset();
    setOpenModuleFormCourseId(null);
    router.refresh();
  }

  async function createLesson(event: React.FormEvent<HTMLFormElement>, moduleId: string) {
    event.preventDefault();
    setMessage("");
    setIsSubmitting(true);

    const form = new FormData(event.currentTarget);
    const response = await fetch(`/api/admin/modules/${moduleId}/lessons`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({
        title: form.get("title"),
        summary: form.get("summary"),
      }),
    });

    setIsSubmitting(false);

    if (!response.ok) {
      const payload = await response.json();
      setMessage(payload.error ?? "No se pudo crear la lección.");
      return;
    }

    event.currentTarget.reset();
    setOpenLessonFormModuleId(null);
    router.refresh();
  }

  return (
    <section className="rounded-md border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">Programas y lecciones</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Crea programas desde cero y edita el contenido teórico o quizzes de cada clase.
          </p>
        </div>
        <div className="inline-flex h-10 items-center gap-2 rounded-md bg-purple-50 px-3 text-sm font-semibold text-brand-purple">
          <BookOpen size={16} />
          {courses.length} programas · {totalLessons} lecciones
        </div>
      </div>

      {canCreatePrograms ? <form className="mt-5 grid gap-3 rounded-md border border-slate-200 bg-slate-50 p-4" onSubmit={createCourse}>
        <div className="grid gap-3 md:grid-cols-[1fr_1.6fr_160px]">
          <input className={inputClassName} name="title" placeholder="Nombre del programa" required />
          <input className={inputClassName} name="description" placeholder="Descripción del programa" required />
          <input className={inputClassName} name="duration" placeholder="Duración" required />
        </div>
        <div className="grid gap-3 md:grid-cols-2">
          <input className={inputClassName} name="moduleTitle" placeholder="Primer módulo" required />
          <input className={inputClassName} name="moduleDescription" placeholder="Descripción del módulo" required />
        </div>
        <div className="grid gap-3 md:grid-cols-[1fr_1.5fr_auto]">
          <input className={inputClassName} name="lessonTitle" placeholder="Primera lección" required />
          <input className={inputClassName} name="lessonSummary" placeholder="Resumen de la lección" required />
          <button className={primaryButtonClassName} disabled={isSubmitting} type="submit">
            <Plus size={16} />
            Crear programa
          </button>
        </div>
      </form> : null}

      {message ? <p className="mt-3 text-sm font-medium text-red-700">{message}</p> : null}

      <div className="mt-5 grid gap-4">
        {modulesByCourse.map(({ course, modules: courseModules }) => (
          <article className="rounded-md border border-slate-200 p-4" key={course.id}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-slate-950">{course.title}</h3>
                <p className="mt-1 text-sm leading-6 text-slate-500">{course.description}</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-600">{course.duration}</span>
                <button
                  className="inline-flex items-center gap-1 rounded-md border border-purple-200 bg-purple-50 px-3 py-2 text-sm font-semibold text-brand-purple transition hover:bg-purple-100"
                  onClick={() => setOpenModuleFormCourseId((current) => (current === course.id ? null : course.id))}
                  type="button"
                >
                  <Plus size={14} />
                  Agregar módulo
                </button>
              </div>
            </div>

            {openModuleFormCourseId === course.id ? (
              <form className="mt-4 grid gap-3 rounded-md border border-purple-100 bg-purple-50/40 p-3 md:grid-cols-[1fr_1.5fr_auto]" onSubmit={(event) => createModule(event, course.id)}>
                <input className={inputClassName} name="title" placeholder="Nombre del módulo" required />
                <input className={inputClassName} name="description" placeholder="Descripción del módulo" required />
                <button className={primaryButtonClassName} disabled={isSubmitting} type="submit">
                  <Plus size={16} />
                  Crear módulo
                </button>
              </form>
            ) : null}

            <div className="mt-4 grid gap-3">
              {courseModules.map((courseModule) => (
                <div className="rounded-md border border-slate-200 bg-slate-50 p-3" key={courseModule.id}>
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <h4 className="font-semibold text-slate-900">{courseModule.title}</h4>
                      <p className="mt-1 text-sm text-slate-500">{courseModule.description}</p>
                    </div>
                    <button
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
                      onClick={() => setOpenLessonFormModuleId((current) => (current === courseModule.id ? null : courseModule.id))}
                      type="button"
                    >
                      <Plus size={14} />
                      Agregar lección
                    </button>
                  </div>

                  {openLessonFormModuleId === courseModule.id ? (
                    <form
                      className="mt-3 grid gap-3 rounded-md border border-slate-200 bg-white p-3 md:grid-cols-[1fr_1.5fr_auto]"
                      onSubmit={(event) => createLesson(event, courseModule.id)}
                    >
                      <input className={inputClassName} name="title" placeholder="Título de la lección" required />
                      <input className={inputClassName} name="summary" placeholder="Resumen de la lección" required />
                      <button className={primaryButtonClassName} disabled={isSubmitting} type="submit">
                        <Plus size={16} />
                        Crear lección
                      </button>
                    </form>
                  ) : null}

                  <div className="mt-3 grid gap-2">
                    {courseModule.lessons.map((lesson) => (
                      <div
                        className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                        key={lesson.id}
                      >
                        <div>
                          <p className="font-semibold text-slate-900">{lesson.title}</p>
                          <p className="text-slate-500">{lesson.summary}</p>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <Link
                            className="inline-flex items-center gap-1 rounded-md border border-slate-200 px-3 py-2 font-semibold text-slate-700 transition hover:bg-slate-50"
                            href={`/admin/lessons/${lesson.id}/guide`}
                          >
                            <FileText size={14} />
                            Guía
                          </Link>
                          <button
                            className="inline-flex items-center gap-1 rounded-md bg-brand-purple px-3 py-2 font-semibold text-white transition hover:bg-[#8752f0]"
                            onClick={() => setEditingLesson(toEditableLesson(lesson))}
                            type="button"
                          >
                            <Pencil size={14} />
                            Editar teoría
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      {editingLesson ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/50 p-4">
          <form className="max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-md bg-white p-5 shadow-xl" onSubmit={saveLesson}>
            <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-950">Editar lección, teoría y quiz</h3>
                <p className="mt-1 text-sm text-slate-500">Usa una línea por idea, tip o pregunta para mantenerlo fácil de editar.</p>
              </div>
              <button className="rounded-md border border-slate-200 p-2 text-slate-600 hover:bg-slate-50" onClick={() => setEditingLesson(null)} type="button">
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 grid gap-4">
              <div className="grid gap-3 md:grid-cols-2">
                <label className="grid gap-1 text-sm font-semibold text-slate-700">
                  Título
                  <input className={inputClassName} value={editingLesson.title} onChange={(event) => updateEditingLesson("title", event.target.value)} />
                </label>
                <label className="grid gap-1 text-sm font-semibold text-slate-700">
                  Resumen
                  <input className={inputClassName} value={editingLesson.summary} onChange={(event) => updateEditingLesson("summary", event.target.value)} />
                </label>
              </div>

              <label className="grid gap-1 text-sm font-semibold text-slate-700">
                Introducción teórica
                <textarea className={textareaClassName} rows={3} value={editingLesson.theoryIntro} onChange={(event) => updateEditingLesson("theoryIntro", event.target.value)} />
              </label>

              <div className="grid gap-3 md:grid-cols-2">
                <label className="grid gap-1 text-sm font-semibold text-slate-700">
                  Ideas principales
                  <textarea className={textareaClassName} rows={5} value={editingLesson.keyIdeas} onChange={(event) => updateEditingLesson("keyIdeas", event.target.value)} />
                </label>
                <label className="grid gap-1 text-sm font-semibold text-slate-700">
                  Tips de práctica
                  <textarea className={textareaClassName} rows={5} value={editingLesson.practiceTips} onChange={(event) => updateEditingLesson("practiceTips", event.target.value)} />
                </label>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                <label className="grid gap-1 text-sm font-semibold text-slate-700">
                  Vocabulario
                  <span className="text-xs font-normal text-slate-500">Formato: término: definición</span>
                  <textarea className={textareaClassName} rows={5} value={editingLesson.vocabulary} onChange={(event) => updateEditingLesson("vocabulary", event.target.value)} />
                </label>
                <label className="grid gap-1 text-sm font-semibold text-slate-700">
                  Secciones
                  <span className="text-xs font-normal text-slate-500">Formato: título | contenido</span>
                  <textarea className={textareaClassName} rows={5} value={editingLesson.sections} onChange={(event) => updateEditingLesson("sections", event.target.value)} />
                </label>
              </div>

              <label className="grid gap-1 text-sm font-semibold text-slate-700">
                Quiz de selección simple
                <span className="text-xs font-normal text-slate-500">Formato por línea: pregunta | respuesta correcta | opción 2 | opción 3 | explicación</span>
                <textarea className={textareaClassName} rows={7} value={editingLesson.quiz} onChange={(event) => updateEditingLesson("quiz", event.target.value)} />
              </label>
            </div>

            <div className="mt-5 flex flex-wrap justify-end gap-3 border-t border-slate-200 pt-4">
              <button className="rounded-md border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50" onClick={() => setEditingLesson(null)} type="button">
                Cancelar
              </button>
              <button className={primaryButtonClassName} disabled={isSubmitting} type="submit">
                <Save size={16} />
                Guardar lección
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </section>
  );

  function updateEditingLesson(field: keyof EditableLesson, value: string) {
    setEditingLesson((current) => (current ? { ...current, [field]: value } : current));
  }
}

const inputClassName =
  "h-11 rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition focus:border-brand-purple focus:ring-2 focus:ring-purple-100";
const textareaClassName =
  "rounded-md border border-slate-300 px-3 py-2 text-sm leading-6 text-slate-950 outline-none transition focus:border-brand-purple focus:ring-2 focus:ring-purple-100";
const primaryButtonClassName =
  "inline-flex h-11 items-center justify-center gap-2 rounded-md bg-brand-purple px-4 text-sm font-semibold text-white transition hover:bg-[#8752f0] disabled:cursor-not-allowed disabled:bg-slate-400";

function toEditableLesson(lesson: AdminLesson): EditableLesson {
  const theory = parseTheory(lesson.theory, lesson.summary);
  const quiz = parseQuiz(lesson.quiz);

  return {
    id: lesson.id,
    title: lesson.title,
    summary: lesson.summary,
    theoryIntro: theory.intro,
    keyIdeas: theory.keyIdeas.join("\n"),
    vocabulary: theory.vocabulary.map((item) => `${item.term}: ${item.definition}`).join("\n"),
    sections: theory.sections.map((section) => `${section.title} | ${section.body}`).join("\n"),
    practiceTips: theory.practiceTips.join("\n"),
    quiz: quiz.map((question) => formatQuizQuestion(question)).join("\n"),
  };
}

function lessonToTheory(lesson: EditableLesson): TheoryContent {
  return {
    intro: lesson.theoryIntro.trim(),
    keyIdeas: lines(lesson.keyIdeas),
    vocabulary: lines(lesson.vocabulary).map((line) => {
      const [term, ...definition] = line.split(":");

      return {
        term: term.trim(),
        definition: definition.join(":").trim() || "Definición pendiente.",
      };
    }),
    sections: lines(lesson.sections).map((line) => {
      const [title, ...body] = line.split("|");

      return {
        title: title.trim(),
        body: body.join("|").trim() || "Contenido pendiente.",
      };
    }),
    practiceTips: lines(lesson.practiceTips),
  };
}

function parseTheory(value: string, fallbackIntro: string): TheoryContent {
  try {
    const parsed = JSON.parse(value) as TheoryContent;

    return {
      intro: parsed.intro || fallbackIntro,
      keyIdeas: Array.isArray(parsed.keyIdeas) ? parsed.keyIdeas : [],
      vocabulary: Array.isArray(parsed.vocabulary) ? parsed.vocabulary : [],
      sections: Array.isArray(parsed.sections) ? parsed.sections : [],
      practiceTips: Array.isArray(parsed.practiceTips) ? parsed.practiceTips : [],
    };
  } catch {
    return { intro: fallbackIntro, keyIdeas: [], vocabulary: [], sections: [], practiceTips: [] };
  }
}

function parseQuiz(value: string): QuizQuestion[] {
  try {
    const parsed = JSON.parse(value) as QuizQuestion[];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function parseQuizLines(value: string): QuizQuestion[] {
  return lines(value).map((line) => {
    const [question, correct, optionTwo, optionThree, explanation] = line.split("|").map((part) => part.trim());
    const options = [correct, optionTwo, optionThree].filter(Boolean);

    return {
      question,
      options: options.length >= 2 ? options : [correct || "Respuesta correcta", "Otra opción"],
      answerIndex: 0,
      explanation,
    };
  });
}

function formatQuizQuestion(question: QuizQuestion) {
  const correct = question.options[question.answerIndex] ?? question.options[0] ?? "";
  const distractors = question.options.filter((_, index) => index !== question.answerIndex);

  return [question.question, correct, distractors[0] ?? "", distractors[1] ?? "", question.explanation ?? ""].join(" | ");
}

function lines(value: string) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}
