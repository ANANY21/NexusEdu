import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // Clean up
  await prisma.mark.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.user.deleteMany();

  // Create Subjects
  const math = await prisma.subject.create({ data: { name: "Mathematics", code: "MAT101" } });
  const science = await prisma.subject.create({ data: { name: "Science", code: "SCI101" } });
  const english = await prisma.subject.create({ data: { name: "English", code: "ENG101" } });

  // Create Admin
  const adminPassword = await bcrypt.hash("admin123", 10);
  await prisma.user.create({
    data: {
      name: "Admin User",
      email: "admin@nexusedu.com",
      password: adminPassword,
      role: "ADMIN",
    },
  });

  // Create Teacher
  const teacherPassword = await bcrypt.hash("teacher123", 10);
  await prisma.user.create({
    data: {
      name: "Mr. Smith",
      email: "smith@nexusedu.com",
      password: teacherPassword,
      role: "TEACHER",
    },
  });

  // Create Student
  const studentPassword = await bcrypt.hash("student123", 10);
  const student = await prisma.user.create({
    data: {
      name: "Alice Johnson",
      email: "alice@student.com",
      password: studentPassword,
      role: "STUDENT",
      className: "10-A",
      marks: {
        create: [
          { score: 95, term: "Term 1", subjectId: math.id },
          { score: 88, term: "Term 1", subjectId: science.id },
          { score: 92, term: "Term 1", subjectId: english.id },
        ],
      },
    },
  });

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
