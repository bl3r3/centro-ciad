CREATE TABLE "TeacherCourseAssignment" (
    "id" TEXT NOT NULL,
    "teacherId" TEXT NOT NULL,
    "courseId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "TeacherCourseAssignment_pkey" PRIMARY KEY ("id")
);

CREATE UNIQUE INDEX "TeacherCourseAssignment_teacherId_courseId_key" ON "TeacherCourseAssignment"("teacherId", "courseId");

ALTER TABLE "TeacherCourseAssignment"
ADD CONSTRAINT "TeacherCourseAssignment_teacherId_fkey"
FOREIGN KEY ("teacherId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "TeacherCourseAssignment"
ADD CONSTRAINT "TeacherCourseAssignment_courseId_fkey"
FOREIGN KEY ("courseId") REFERENCES "Course"("id") ON DELETE CASCADE ON UPDATE CASCADE;
