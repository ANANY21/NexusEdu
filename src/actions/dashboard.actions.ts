"use server";

import { prisma } from "@/lib/db";
import { getSession } from "@/lib/auth";

export async function getDashboardStats() {
  const session = await getSession();
  if (!session) return { error: "Unauthorized" };

  try {
    const totalStudents = await prisma.user.count({ where: { role: "STUDENT" } });
    const totalTeachers = await prisma.user.count({ where: { role: "TEACHER" } });
    const activeSubjects = await prisma.subject.count();

    // Calculate Average Score
    const allMarks = await prisma.mark.findMany();
    const averageScore = allMarks.length > 0 
      ? allMarks.reduce((acc, m) => acc + m.score, 0) / allMarks.length 
      : 0;

    const passPercentage = allMarks.length > 0 
      ? (allMarks.filter((m) => m.score >= 50).length / allMarks.length) * 100 
      : 0;

    return {
      success: true,
      stats: {
        totalStudents,
        totalTeachers,
        activeSubjects,
        averageScore: averageScore.toFixed(1),
        passPercentage: passPercentage.toFixed(1),
      }
    };
  } catch (error) {
    return { error: "Failed to fetch stats" };
  }
}

export async function getStudentMarks() {
  const session = await getSession();
  if (!session || session.role !== "STUDENT") return { error: "Unauthorized" };

  try {
    const user = await prisma.user.findUnique({
      where: { id: session.userId },
      include: {
        marks: {
          include: { subject: true }
        }
      }
    });

    if (!user) return { error: "User not found" };

    const formattedMarks = user.marks.map((m) => ({
      subject: m.subject.name,
      score: m.score,
      term: m.term,
    }));

    const totalScore = user.marks.reduce((acc, m) => acc + m.score, 0);
    const averageScore = user.marks.length > 0 ? totalScore / user.marks.length : 0;

    return {
      success: true,
      data: {
        marks: formattedMarks,
        averageScore: averageScore.toFixed(1),
        rank: "3rd", // Mock rank for now
        attendance: "98%", // Mock attendance
      }
    };
  } catch (error) {
    return { error: "Failed to fetch marks" };
  }
}
