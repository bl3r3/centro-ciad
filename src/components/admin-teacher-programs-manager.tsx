"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BookPlus, GraduationCap, X } from "lucide-react";

type Course = {
  id: string;
  title: string;
  duration: string;
};

type Teacher = {
  id: string;
  name: string;
  email: string;
  teachingAssignments: Array<{ course: Course }>;
};

export function AdminTeacherProgramsManager({ courses, teachers }: { courses: Course[]; teachers: Teacher[] }) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function assignCourse(event: React.FormEvent<HTMLFormElement>, teacherId: string) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await submit(`/api/admin/teachers/${teacherId}/courses`, "POST", { courseId: String(form.get("courseId")) });
  }

  async function removeCourse(teacherId: string, courseId: string) {
    await submit(`/api/admin/teachers/${teacherId}/courses`, "DELETE", { courseId });
  }

  async function submit(url: string, method: "POST" | "DELETE", body: { courseId: string }) {
    setMessage("");
    setIsSubmitting(true);
    const response = await fetch(url, {
      method,
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    setIsSubmitting(false);

    if (!response.ok) {
      const payload = await response.json();
      setMessage(payload.error ?? "No se pudo guardar la asignacion.");
      return;
    }

    router.refresh();
  }

  return (
    <section className="rounded-md border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">Programas por profesor</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Cada profesor solo podra consultar y editar el contenido de los programas asignados.
          </p>
        </div>
        <span className="inline-flex h-10 items-center gap-2 rounded-md bg-emerald-50 px-3 text-sm font-semibold text-emerald-800">
          <GraduationCap size={16} />
          {teachers.length} profesores
        </span>
      </div>

      {message ? <p className="mt-4 text-sm font-medium text-red-700">{message}</p> : null}

      <div className="mt-5 grid gap-4">
        {teachers.map((teacher) => {
          const assignedIds = new Set(teacher.teachingAssignments.map((assignment) => assignment.course.id));
          const availableCourses = courses.filter((course) => !assignedIds.has(course.id));

          return (
            <article className="rounded-md border border-slate-200 p-4" key={teacher.id}>
              <div className="grid gap-5 lg:grid-cols-[1fr_360px]">
                <div>
                  <h3 className="font-semibold text-slate-950">{teacher.name}</h3>
                  <p className="mt-1 text-sm text-slate-500">{teacher.email}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {teacher.teachingAssignments.map(({ course }) => (
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 py-1 pl-3 pr-1 text-xs font-semibold text-emerald-800" key={course.id}>
                        {course.title}
                        <button
                          className="inline-flex h-6 w-6 items-center justify-center rounded-full hover:bg-emerald-100"
                          disabled={isSubmitting}
                          onClick={() => removeCourse(teacher.id, course.id)}
                          title={`Quitar ${course.title}`}
                          type="button"
                        >
                          <X size={13} />
                        </button>
                      </span>
                    ))}
                    {teacher.teachingAssignments.length === 0 ? (
                      <span className="text-sm text-slate-500">Sin programas asignados</span>
                    ) : null}
                  </div>
                </div>

                <form className="grid content-start gap-2" onSubmit={(event) => assignCourse(event, teacher.id)}>
                  <label className="text-xs font-semibold uppercase text-slate-500" htmlFor={`program-${teacher.id}`}>
                    Agregar programa
                  </label>
                  <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
                    <select
                      className="h-10 min-w-0 rounded-md border border-slate-300 px-2 text-sm text-slate-950 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                      disabled={availableCourses.length === 0 || isSubmitting}
                      id={`program-${teacher.id}`}
                      name="courseId"
                      required
                    >
                      <option value="">Seleccionar</option>
                      {availableCourses.map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.title} - {course.duration}
                        </option>
                      ))}
                    </select>
                    <button
                      className="inline-flex h-10 w-12 items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50 disabled:text-slate-300"
                      disabled={availableCourses.length === 0 || isSubmitting}
                      title="Asignar programa"
                      type="submit"
                    >
                      <BookPlus size={16} />
                    </button>
                  </div>
                </form>
              </div>
            </article>
          );
        })}
        {teachers.length === 0 ? (
          <p className="rounded-md border border-dashed border-slate-300 p-6 text-sm text-slate-500">
            No hay profesores registrados. Crea una invitacion de profesor desde Usuarios.
          </p>
        ) : null}
      </div>
    </section>
  );
}
