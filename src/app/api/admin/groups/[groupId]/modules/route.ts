import { NextResponse } from "next/server";
import { z } from "zod";

import { canManageContent, getCurrentSession } from "@/lib/auth";
import { getManagedGroupFilter, getManagedModuleFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";

const assignmentSchema = z.object({
  moduleId: z.string().min(1),
});

type RouteContext = {
  params: Promise<{ groupId: string }>;
};

export async function POST(request: Request, context: RouteContext) {
  const session = await getCurrentSession();

  if (!canManageContent(session?.user.role)) {
    return NextResponse.json({ error: "No autorizado." }, { status: 403 });
  }

  const [{ groupId }, parsed] = await Promise.all([context.params, assignmentSchema.safeParseAsync(await request.json())]);

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  const [groupFilter, moduleFilter] = await Promise.all([
    getManagedGroupFilter(session!.user.id, session!.user.role),
    getManagedModuleFilter(session!.user.id, session!.user.role),
  ]);
  const [group, module] = await Promise.all([
    prisma.userGroup.findFirst({ where: { AND: [{ id: groupId }, groupFilter] } }),
    prisma.module.findFirst({ where: { AND: [{ id: parsed.data.moduleId }, moduleFilter] } }),
  ]);

  if (!group || !module) {
    return NextResponse.json({ error: "Grupo o módulo no encontrado." }, { status: 404 });
  }

  const assignment = await prisma.groupModuleAssignment.upsert({
    where: {
      groupId_moduleId: {
        groupId,
        moduleId: parsed.data.moduleId,
      },
    },
    update: {},
    create: {
      groupId,
      moduleId: parsed.data.moduleId,
    },
  });

  return NextResponse.json(assignment, { status: 201 });
}
