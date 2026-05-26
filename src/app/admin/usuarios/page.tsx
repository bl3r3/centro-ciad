import { ListChecks } from "lucide-react";

import { AdminInvitationsManager } from "@/components/admin-invitations-manager";
import { getCurrentSession } from "@/lib/auth";
import { getManagedCourseFilter, getManagedGroupFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const session = await getCurrentSession();
  const [courseFilter, groupFilter] = await Promise.all([
    getManagedCourseFilter(session!.user.id, session!.user.role),
    getManagedGroupFilter(session!.user.id, session!.user.role),
  ]);
  const isAdmin = session!.user.role === "ADMIN";
  const [students, groups, modules, invitations, progressRecords, submissions, quizAttempts] = await Promise.all([
    prisma.user.findMany({
      where: isAdmin ? { role: "STUDENT" } : { role: "STUDENT", groupMemberships: { some: { group: groupFilter } } },
      orderBy: { name: "asc" },
      select: { id: true, name: true, email: true, role: true },
    }),
    prisma.userGroup.findMany({
      where: groupFilter,
      include: {
        memberships: { select: { userId: true } },
        assignedCourses: { select: { courseId: true } },
        assignedModules: { select: { moduleId: true } },
      },
    }),
    prisma.module.findMany({
      where: { course: courseFilter },
      orderBy: [{ course: { order: "asc" } }, { order: "asc" }],
      select: {
        id: true,
        title: true,
        courseId: true,
        lessons: {
          orderBy: { order: "asc" },
          select: {
            title: true,
            exercises: {
              where: { status: "PUBLISHED" },
              orderBy: { order: "asc" },
              select: { id: true, title: true },
            },
          },
        },
      },
    }),
    isAdmin ? prisma.invitation.findMany({
      orderBy: { createdAt: "desc" },
      take: 10,
      select: { id: true, code: true, role: true, usedAt: true, expiresAt: true, createdAt: true },
    }) : Promise.resolve([]),
    prisma.progress.findMany({
      where: { exercise: { lesson: { module: { course: courseFilter } } } },
      select: { userId: true, exerciseId: true },
    }),
    prisma.submission.findMany({
      where: { exercise: { lesson: { module: { course: courseFilter } } } },
      orderBy: { createdAt: "desc" },
      take: 100,
      select: {
        userId: true,
        status: true,
        createdAt: true,
        exercise: { select: { title: true } },
      },
    }),
    prisma.quizAttempt.findMany({
      where: {
        OR: [
          { lesson: { module: { course: courseFilter } } },
          { module: { course: courseFilter } },
        ],
      },
      orderBy: { createdAt: "desc" },
      take: 100,
      select: {
        userId: true,
        score: true,
        total: true,
        createdAt: true,
        lesson: { select: { title: true } },
        module: { select: { title: true } },
      },
    }),
  ]);

  const studentProgressRows = buildStudentProgressRows({ students, groups, modules, progressRecords, submissions, quizAttempts });

  return (
    <section className="mx-auto grid max-w-6xl gap-6 px-6 py-8">
      <div>
        <h2 className="font-display text-3xl font-bold text-brand-forest">Usuarios</h2>
        <p className="mt-1 text-sm text-slate-600">Gestiona accesos y consulta el avance de los estudiantes.</p>
      </div>

      {isAdmin ? <AdminInvitationsManager invitations={invitations} /> : null}

      <section className="rounded-md border border-slate-200 bg-white p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-950">Progreso de alumnos</h2>
            <p className="mt-1 text-sm text-slate-500">Actividades completadas, ejercicio actual y evaluaciones recientes.</p>
          </div>
          <span className="inline-flex items-center gap-2 rounded-md bg-purple-50 px-3 py-2 text-sm font-semibold text-brand-purple">
            <ListChecks size={16} />
            {studentProgressRows.length} alumnos
          </span>
        </div>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[980px] text-left text-sm">
            <thead className="border-b border-slate-200 text-slate-500">
              <tr>
                <th className="py-2 pr-4">Alumno</th>
                <th className="py-2 pr-4">Progreso</th>
                <th className="py-2 pr-4">Actividad actual</th>
                <th className="py-2 pr-4">Ultimo envio</th>
                <th className="py-2 pr-4">Ultimo quiz</th>
              </tr>
            </thead>
            <tbody>
              {studentProgressRows.map((row) => (
                <tr className="border-b border-slate-100 align-top" key={row.studentId}>
                  <td className="py-3 pr-4">
                    <p className="font-semibold text-slate-900">{row.name}</p>
                    <p className="text-xs text-slate-500">{row.email}</p>
                  </td>
                  <td className="py-3 pr-4">
                    <div className="flex items-center justify-between gap-3 text-xs font-semibold text-slate-600">
                      <span>
                        {row.completed}/{row.total} actividades
                      </span>
                      <span>{row.percent}%</span>
                    </div>
                    <div className="mt-2 h-2 w-40 overflow-hidden rounded-full bg-slate-100">
                      <div className="h-full rounded-full bg-brand-purple" style={{ width: `${row.percent}%` }} />
                    </div>
                  </td>
                  <td className="py-3 pr-4">
                    <p className="font-medium text-slate-800">{row.currentActivity}</p>
                    <p className="mt-1 text-xs text-slate-500">{row.currentModule}</p>
                  </td>
                  <td className="py-3 pr-4">
                    {row.lastSubmission ? (
                      <>
                        <p className="font-medium text-slate-800">{row.lastSubmission.exerciseTitle}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          {row.lastSubmission.status} - {row.lastSubmission.date}
                        </p>
                      </>
                    ) : (
                      <p className="text-slate-500">Sin envios</p>
                    )}
                  </td>
                  <td className="py-3 pr-4">
                    {row.lastQuiz ? (
                      <>
                        <p className="font-medium text-slate-800">{row.lastQuiz.title}</p>
                        <p className="mt-1 text-xs text-slate-500">
                          {row.lastQuiz.score}/{row.lastQuiz.total} - {row.lastQuiz.date}
                        </p>
                      </>
                    ) : (
                      <p className="text-slate-500">Sin quiz</p>
                    )}
                  </td>
                </tr>
              ))}
              {studentProgressRows.length === 0 ? (
                <tr>
                  <td className="py-5 text-slate-500" colSpan={5}>
                    Aun no hay alumnos registrados.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
}

type StudentProgressInput = {
  students: Array<{ id: string; name: string; email: string; role: string }>;
  groups: Array<{
    memberships: Array<{ userId: string }>;
    assignedCourses: Array<{ courseId: string }>;
    assignedModules: Array<{ moduleId: string }>;
  }>;
  modules: Array<{
    id: string;
    title: string;
    courseId: string | null;
    lessons: Array<{ title: string; exercises: Array<{ id: string; title: string }> }>;
  }>;
  progressRecords: Array<{ userId: string; exerciseId: string }>;
  submissions: Array<{ userId: string; status: string; createdAt: Date; exercise: { title: string } }>;
  quizAttempts: Array<{
    userId: string;
    score: number;
    total: number;
    createdAt: Date;
    lesson: { title: string } | null;
    module: { title: string } | null;
  }>;
};

function buildStudentProgressRows({ students, groups, modules, progressRecords, submissions, quizAttempts }: StudentProgressInput) {
  const allExercises = modules.flatMap((module) =>
    module.lessons.flatMap((lesson) =>
      lesson.exercises.map((exercise) => ({
        ...exercise,
        moduleId: module.id,
        moduleTitle: module.title,
        courseId: module.courseId,
      })),
    ),
  );

  return students.map((student) => {
    const studentGroups = groups.filter((group) => group.memberships.some((membership) => membership.userId === student.id));
    const assignedCourseIds = new Set(studentGroups.flatMap((group) => group.assignedCourses.map((assignment) => assignment.courseId)));
    const assignedModuleIds = new Set(studentGroups.flatMap((group) => group.assignedModules.map((assignment) => assignment.moduleId)));
    const assignedExercises = allExercises.filter(
      (exercise) => assignedModuleIds.has(exercise.moduleId) || assignedCourseIds.has(exercise.courseId ?? ""),
    );
    const completedExerciseIds = new Set(
      progressRecords.filter((record) => record.userId === student.id).map((record) => record.exerciseId),
    );
    const completed = assignedExercises.filter((exercise) => completedExerciseIds.has(exercise.id)).length;
    const currentExercise = assignedExercises.find((exercise) => !completedExerciseIds.has(exercise.id)) ?? assignedExercises.at(-1);
    const lastSubmission = submissions.find((submission) => submission.userId === student.id);
    const lastQuiz = quizAttempts.find((attempt) => attempt.userId === student.id);

    return {
      studentId: student.id,
      name: student.name,
      email: student.email,
      completed,
      total: assignedExercises.length,
      percent: assignedExercises.length > 0 ? Math.round((completed / assignedExercises.length) * 100) : 0,
      currentActivity: currentExercise?.title ?? "Sin programa asignado",
      currentModule: currentExercise?.moduleTitle ?? "Asigna un programa o modulo para iniciar",
      lastSubmission: lastSubmission
        ? {
            exerciseTitle: lastSubmission.exercise.title,
            status: lastSubmission.status,
            date: lastSubmission.createdAt.toLocaleDateString("es"),
          }
        : null,
      lastQuiz: lastQuiz
        ? {
            title: lastQuiz.lesson?.title ?? lastQuiz.module?.title ?? "Quiz",
            score: lastQuiz.score,
            total: lastQuiz.total,
            date: lastQuiz.createdAt.toLocaleDateString("es"),
          }
        : null,
    };
  });
}
