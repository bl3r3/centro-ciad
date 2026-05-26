import { randomBytes } from "crypto";

import { NextResponse } from "next/server";
import { z } from "zod";

import { getCurrentSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const invitationSchema = z.object({
  role: z.enum(["TEACHER", "STUDENT"]).default("STUDENT"),
  expiresAt: z.string().datetime().optional(),
});

export async function POST(request: Request) {
  const session = await getCurrentSession();

  if (session?.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Solo el administrador puede crear invitaciones." }, { status: 403 });
  }

  const parsed = invitationSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  const invitation = await prisma.invitation.create({
    data: {
      code: randomBytes(4).toString("hex").toUpperCase(),
      role: parsed.data.role,
      expiresAt: parsed.data.expiresAt ? new Date(parsed.data.expiresAt) : null,
      createdById: session.user.id,
    },
  });

  return NextResponse.json(invitation, { status: 201 });
}
