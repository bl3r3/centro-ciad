import { NextResponse } from "next/server";
import { z } from "zod";

import { getCurrentSession } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { parseQuiz, parseTheory } from "@/lib/theory-content";

const courseSchema = z.object({
  title: z.string().min(3).max(120),
  description: z.string().min(10).max(500),
  duration: z.string().min(3).max(80),
  moduleTitle: z.string().min(3).max(140),
  moduleDescription: z.string().min(10).max(500),
  lessonTitle: z.string().min(3).max(140),
  lessonSummary: z.string().min(10).max(500),
});

export async function POST(request: Request) {
  const session = await getCurrentSession();

  if (session?.user.role !== "ADMIN") {
    return NextResponse.json({ error: "Solo el administrador puede crear programas." }, { status: 403 });
  }

  const parsed = courseSchema.safeParse(await request.json());

  if (!parsed.success) {
    return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
  }

  const data = parsed.data;
  const courseCount = await prisma.course.count();
  const baseSlug = toSlug(data.title);
  const slug = await uniqueCourseSlug(baseSlug);
  const moduleTopic = `${data.moduleTitle} ${data.moduleDescription}`;
  const lessonTopic = `${data.lessonTitle} ${data.lessonSummary} ${data.moduleTitle}`;
  const moduleTheory = parseTheory("{}", data.moduleDescription, moduleTopic);
  const moduleQuiz = parseQuiz("[]", moduleTopic);
  const lessonTheory = parseTheory("{}", data.lessonSummary, lessonTopic);
  const lessonQuiz = parseQuiz("[]", lessonTopic);

  const course = await prisma.course.create({
    data: {
      slug,
      title: data.title.trim(),
      description: data.description.trim(),
      duration: data.duration.trim(),
      audience: "Niños y adolescentes",
      order: courseCount,
      modules: {
        create: {
          title: data.moduleTitle.trim(),
          description: data.moduleDescription.trim(),
          theory: JSON.stringify(moduleTheory),
          quiz: JSON.stringify(moduleQuiz),
          order: 0,
          lessons: {
            create: {
              title: data.lessonTitle.trim(),
              summary: data.lessonSummary.trim(),
              guide: "{}",
              theory: JSON.stringify(lessonTheory),
              quiz: JSON.stringify(lessonQuiz),
              order: 0,
            },
          },
        },
      },
    },
  });

  return NextResponse.json(course, { status: 201 });
}

async function uniqueCourseSlug(baseSlug: string) {
  let slug = baseSlug || "programa";
  let suffix = 1;

  while (await prisma.course.findUnique({ where: { slug } })) {
    suffix += 1;
    slug = `${baseSlug}-${suffix}`;
  }

  return slug;
}

function toSlug(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
