"use server";

import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function getTeacherStudents() {
  const session = await getSession();
  if (!session || session.role !== "TEACHER") return { error: "Unauthorized" };

  try {
    // A simplified logic to fetch all students and their marks for the teacher's subjects.
    // In a real app, you'd filter by the subjects assigned to the specific teacher.
    const students = await prisma.user.findMany({
      where: { role: "STUDENT" },
      include: {
        marks: {
          include: { subject: true }
        }
      }
    });

    const data = students.flatMap(student => 
      student.marks.map(mark => ({
        id: student.id,
        name: student.name,
        class: student.className || "N/A",
        subject: mark.subject.name,
        marks: mark.score,
      }))
    );

    return { success: true, data };
  } catch (error) {
    return { error: "Failed to fetch students" };
  }
}
