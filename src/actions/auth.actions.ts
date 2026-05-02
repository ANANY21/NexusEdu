"use server";

import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db";
import { encrypt } from "@/lib/auth";

export async function login(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) return { error: "Email and password are required" };

  // In mock mode, we just check if the user exists in our mock data
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return { error: "Invalid credentials (Mock Mode: try student@example.com)" };

  // Bypassing real password check for mock mode convenience
  const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const session = await encrypt({ userId: user.id, role: user.role, name: user.name, expires });

  (await cookies()).set("session", session, { expires, httpOnly: true });
  return { success: true };
}

export async function register(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!name || !email || !password) return { error: "All fields are required" };

  const existingUser = await prisma.user.findUnique({ where: { email } });
  if (existingUser) return { error: "Email already exists" };

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: "STUDENT", // Default to student
    },
  });

  const expires = new Date(Date.now() + 24 * 60 * 60 * 1000);
  const session = await encrypt({ userId: user.id, role: user.role, name: user.name, expires });

  (await cookies()).set("session", session, { expires, httpOnly: true });
  return { success: true };
}

export async function logout() {
  (await cookies()).delete("session");
  return { success: true };
}
