"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { BookOpenCheck, UserMinus, UserPlus, Users } from "lucide-react";

type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: string;
};

type AdminModule = {
  id: string;
  title: string;
};

type AdminCourse = {
  id: string;
  title: string;
  description?: string;
  duration: string;
};

type AdminGroup = {
  id: string;
  name: string;
  description: string;
  memberships: Array<{
    user: AdminUser;
  }>;
  assignedModules: Array<{
    module: AdminModule;
  }>;
  assignedCourses: Array<{
    course: AdminCourse;
  }>;
};

type AdminGroupsManagerProps = {
  groups: AdminGroup[];
  courses: AdminCourse[];
  users: AdminUser[];
  canCreateGroups: boolean;
};

export function AdminGroupsManager({ canCreateGroups, groups, courses, users }: AdminGroupsManagerProps) {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [pendingRemoval, setPendingRemoval] = useState<{
    groupId: string;
    groupName: string;
    userId: string;
    userName: string;
  } | null>(null);

  async function submit(url: string, body: Record<string, FormDataEntryValue | null>) {
    setIsSubmitting(true);
    setMessage("");

    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });

    setIsSubmitting(false);

    if (!response.ok) {
      const payload = await response.json();
      setMessage(payload.error ?? "No se pudo guardar el cambio.");
      return false;
    }

    router.refresh();
    return true;
  }

  async function submitDelete(url: string, body: Record<string, string>) {
    setIsSubmitting(true);
    setMessage("");

    const response = await fetch(url, {
      method: "DELETE",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });

    setIsSubmitting(false);

    if (!response.ok) {
      const payload = await response.json();
      setMessage(payload.error ?? "No se pudo eliminar el usuario del grupo.");
      return;
    }

    router.refresh();
  }

  async function createGroup(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const saved = await submit("/api/admin/groups", {
      name: form.get("name"),
      description: form.get("description"),
    });

    if (saved) {
      event.currentTarget.reset();
    }
  }

  async function addMember(event: React.FormEvent<HTMLFormElement>, groupId: string) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await submit(`/api/admin/groups/${groupId}/members`, {
      userId: form.get("userId"),
    });
  }

  async function assignCourse(event: React.FormEvent<HTMLFormElement>, groupId: string) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    await submit(`/api/admin/groups/${groupId}/courses`, {
      courseId: form.get("courseId"),
    });
  }

  async function removeMember(groupId: string, userId: string) {
    await submitDelete(`/api/admin/groups/${groupId}/members`, { userId });
    setPendingRemoval(null);
  }

  return (
    <section className="rounded-md border border-slate-200 bg-white p-5">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-slate-950">Grupos y cursos asignados</h2>
          <p className="mt-1 text-sm leading-6 text-slate-600">
            Crea grupos, agrega estudiantes y asigna los programas que verán en su ruta.
          </p>
        </div>
        <div className="inline-flex h-10 items-center gap-2 rounded-md bg-emerald-50 px-3 text-sm font-semibold text-emerald-800">
          <Users size={16} />
          {groups.length} grupos
        </div>
      </div>

      {canCreateGroups ? <form className="mt-5 grid gap-3 rounded-md border border-slate-200 bg-slate-50 p-4 md:grid-cols-[1fr_1.4fr_auto]" onSubmit={createGroup}>
        <input
          className="h-11 rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          name="name"
          placeholder="Nombre del grupo"
          required
        />
        <input
          className="h-11 rounded-md border border-slate-300 px-3 text-sm text-slate-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
          name="description"
          placeholder="Descripción opcional"
        />
        <button
          className="inline-flex h-11 items-center justify-center gap-2 rounded-md bg-emerald-700 px-4 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          disabled={isSubmitting}
          type="submit"
        >
          <UserPlus size={16} />
          Crear grupo
        </button>
      </form> : null}

      {message ? <p className="mt-3 text-sm font-medium text-red-700">{message}</p> : null}

      <div className="mt-5 grid gap-4">
        {groups.map((group) => (
          <article className="rounded-md border border-slate-200 p-4" key={group.id}>
            <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(360px,0.45fr)]">
              <div>
                <h3 className="font-semibold text-slate-950">{group.name}</h3>
                {group.description ? <p className="mt-1 text-sm text-slate-500">{group.description}</p> : null}
                <div className="mt-4 grid gap-3 md:grid-cols-2">
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-500">Usuarios</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {group.memberships.map(({ user }) => (
                        <span
                          className="inline-flex items-center gap-1 rounded-full bg-slate-100 py-1 pl-2 pr-1 text-xs font-semibold text-slate-700"
                          key={user.id}
                        >
                          {user.name}
                          <button
                            className="inline-flex h-5 w-5 items-center justify-center rounded-full text-slate-500 hover:bg-red-100 hover:text-red-700"
                            disabled={isSubmitting}
                            onClick={() =>
                              setPendingRemoval({
                                groupId: group.id,
                                groupName: group.name,
                                userId: user.id,
                                userName: user.name,
                              })
                            }
                            title={`Eliminar ${user.name} del grupo`}
                            type="button"
                          >
                            <UserMinus size={12} />
                          </button>
                        </span>
                      ))}
                      {group.memberships.length === 0 ? <span className="text-sm text-slate-500">Sin usuarios</span> : null}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase text-slate-500">Programas asignados</p>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {group.assignedCourses.map(({ course }) => (
                        <span className="max-w-full rounded-full bg-emerald-50 px-2 py-1 text-xs font-semibold leading-5 text-emerald-800" key={course.id}>
                          {course.title}
                        </span>
                      ))}
                      {group.assignedCourses.length === 0 ? <span className="text-sm text-slate-500">Sin programas</span> : null}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid min-w-0 content-start gap-4">
                <form className="grid gap-2" onSubmit={(event) => addMember(event, group.id)}>
                  <label className="text-xs font-semibold uppercase text-slate-500" htmlFor={`user-${group.id}`}>
                    Agregar usuario
                  </label>
                  <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-2">
                    <select
                      className="h-10 min-w-0 w-full rounded-md border border-slate-300 px-2 text-sm text-slate-950 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                      id={`user-${group.id}`}
                      name="userId"
                      required
                    >
                      <option value="">Seleccionar</option>
                      {users.map((user) => (
                        <option key={user.id} value={user.id}>
                          {user.name} · {user.role}
                        </option>
                      ))}
                    </select>
                    <button className="inline-flex h-10 w-12 items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50" type="submit">
                      <UserPlus size={16} />
                    </button>
                  </div>
                </form>

                <form className="grid gap-2" onSubmit={(event) => assignCourse(event, group.id)}>
                  <label className="text-xs font-semibold uppercase text-slate-500" htmlFor={`course-${group.id}`}>
                    Asignar programa
                  </label>
                  <div className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] gap-2">
                    <select
                      className="h-10 min-w-0 w-full rounded-md border border-slate-300 px-2 text-sm text-slate-950 outline-none focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100"
                      id={`course-${group.id}`}
                      name="courseId"
                      required
                    >
                      <option value="">Seleccionar</option>
                      {courses.map((course) => (
                        <option key={course.id} value={course.id}>
                          {course.title} · {course.duration}
                        </option>
                      ))}
                    </select>
                    <button className="inline-flex h-10 w-12 items-center justify-center rounded-md border border-slate-300 text-slate-700 hover:bg-slate-50" type="submit">
                      <BookOpenCheck size={16} />
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </article>
        ))}
        {groups.length === 0 ? (
          <div className="rounded-md border border-dashed border-slate-300 p-6 text-sm text-slate-500">
            Aún no hay grupos. Crea uno para comenzar a asignar estudiantes y cursos.
          </div>
        ) : null}
      </div>

      {pendingRemoval ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 px-4">
          <div className="w-full max-w-md rounded-md border border-slate-200 bg-white p-5 shadow-xl">
            <h3 className="text-lg font-semibold text-slate-950">Eliminar estudiante del grupo</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Vas a eliminar a <span className="font-semibold text-slate-950">{pendingRemoval.userName}</span> de{" "}
              <span className="font-semibold text-slate-950">{pendingRemoval.groupName}</span>. El estudiante dejará de ver los cursos
              asignados únicamente por este grupo.
            </p>
            <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
              <button
                className="inline-flex h-10 items-center justify-center rounded-md border border-slate-300 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                disabled={isSubmitting}
                onClick={() => setPendingRemoval(null)}
                type="button"
              >
                Cancelar
              </button>
              <button
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-red-700 px-4 text-sm font-semibold text-white hover:bg-red-800 disabled:cursor-not-allowed disabled:bg-slate-400"
                disabled={isSubmitting}
                onClick={() => removeMember(pendingRemoval.groupId, pendingRemoval.userId)}
                type="button"
              >
                <UserMinus size={16} />
                {isSubmitting ? "Eliminando..." : "Eliminar"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
