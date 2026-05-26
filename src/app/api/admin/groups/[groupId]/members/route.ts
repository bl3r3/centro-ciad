import { NextResponse } from "next/server";
import { z } from "zod";

import { canManageContent, getCurrentSession } from "@/lib/auth";
import { getManagedGroupFilter } from "@/lib/course-access";
import { prisma } from "@/lib/prisma";

const membershipSchema = z.object({
  userId: z.string().min(1),
});

type RouteContext = {
  params: Promise<{ groupId: string }>;
};

export async function POST(request: Request, context: RouteContext) {
  const session = await getCurrentSession();

  if (!canManageContent(session?.user.role)) {
    return NextResponse.json({ error: "No autorizado." }, { status: 403 });
  }

  const [{ groupId }, parsed] = await Promise.all([context.params, membershipSchema.safeParseAsync(await request.json())]);

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  const groupFilter = await getManagedGroupFilter(session!.user.id, session!.user.role);
  const [group, user] = await Promise.all([
    prisma.userGroup.findFirst({ where: { AND: [{ id: groupId }, groupFilter] } }),
    prisma.user.findFirst({ where: { id: parsed.data.userId, role: "STUDENT" } }),
  ]);

  if (!group || !user) {
    return NextResponse.json({ error: "Grupo o usuario no encontrado." }, { status: 404 });
  }

  const membership = await prisma.groupMembership.upsert({
    where: {
      groupId_userId: {
        groupId,
        userId: parsed.data.userId,
      },
    },
    update: {},
    create: {
      groupId,
      userId: parsed.data.userId,
    },
  });

  return NextResponse.json(membership, { status: 201 });
}

export async function DELETE(request: Request, context: RouteContext) {
  const session = await getCurrentSession();

  if (!canManageContent(session?.user.role)) {
    return NextResponse.json({ error: "No autorizado." }, { status: 403 });
  }

  const [{ groupId }, parsed] = await Promise.all([context.params, membershipSchema.safeParseAsync(await request.json())]);

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  const groupFilter = await getManagedGroupFilter(session!.user.id, session!.user.role);
  const group = await prisma.userGroup.findFirst({
    where: { AND: [{ id: groupId }, groupFilter] },
    select: { id: true },
  });

  if (!group) {
    return NextResponse.json({ error: "Grupo no encontrado." }, { status: 404 });
  }

  await prisma.groupMembership.deleteMany({
    where: {
      groupId,
      userId: parsed.data.userId,
    },
  });

  return NextResponse.json({ ok: true });
}
