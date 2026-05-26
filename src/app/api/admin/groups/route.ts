import { NextResponse } from "next/server";
import { z } from "zod";

import { getCurrentSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const groupSchema = z.object({
  name: z.string().min(2).max(80),
  description: z.string().max(240).optional(),
});

export async function POST(request: Request) {
  const session = await getCurrentSession();

  if (session?.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Solo el administrador puede crear grupos." }, { status: 403 });
  }

  const parsed = groupSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  const group = await prisma.userGroup.create({
    data: {
      name: parsed.data.name.trim(),
      description: parsed.data.description?.trim() ?? "",
    },
  });

  return NextResponse.json(group, { status: 201 });
}
