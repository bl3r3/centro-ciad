import { prisma } from "@/lib/prisma";

export function isAdmin(role?: string) {
  return role === "ADMIN";
}

export async function getManagedCourseFilter(userId: string, role: string) {
  if (role === "ADMIN") {
    return {};
  }

  if (role === "TEACHER") {
    return { teacherAssignments: { some: { teacherId: userId } } };
  }

  return { id: { in: [] as string[] } };
}

export async function getManagedModuleFilter(userId: string, role: string) {
  const course = await getManagedCourseFilter(userId, role);
  return { course };
}

export async function getManagedGroupFilter(userId: string, role: string) {
  if (role === "ADMIN") {
    return {};
  }

  if (role === "TEACHER") {
    return {
      assignedCourses: {
        some: {
          course: { teacherAssignments: { some: { teacherId: userId } } },
        },
      },
    };
  }

  return { id: { in: [] as string[] } };
}

export async function getLearningCourseFilter(userId: string, role: string) {
  if (role === "ADMIN") {
    return {};
  }

  if (role === "TEACHER") {
    return { teacherAssignments: { some: { teacherId: userId } } };
  }

  const assignments = await prisma.groupCourseAssignment.findMany({
    where: {
      group: {
        memberships: {
          some: { userId },
        },
      },
    },
    select: { courseId: true },
  });
  const courseIds = [...new Set(assignments.map((assignment) => assignment.courseId))];

  return { id: { in: courseIds } };
}

export async function getLearningModuleFilter(userId: string, role: string) {
  if (role === "ADMIN") {
    return {};
  }

  if (role === "TEACHER") {
    return { course: { teacherAssignments: { some: { teacherId: userId } } } };
  }

  const [moduleAssignments, courseAssignments] = await Promise.all([
    prisma.groupModuleAssignment.findMany({
      where: {
        group: {
          memberships: {
            some: { userId },
          },
        },
      },
      select: { moduleId: true },
    }),
    prisma.groupCourseAssignment.findMany({
      where: {
        group: {
          memberships: {
            some: { userId },
          },
        },
      },
      select: { courseId: true },
    }),
  ]);
  const moduleIds = [...new Set(moduleAssignments.map((assignment) => assignment.moduleId))];
  const courseIds = [...new Set(courseAssignments.map((assignment) => assignment.courseId))];

  return {
    OR: [{ id: { in: moduleIds } }, { courseId: { in: courseIds } }],
  };
}
