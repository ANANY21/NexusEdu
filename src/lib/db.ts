import { MOCK_USERS, MOCK_SUBJECTS, MOCK_MARKS } from "./mock-data";

// Mock Prisma Client that works without @prisma/client
const createMockPrisma = () => {
  const handler: ProxyHandler<any> = {
    get(target, prop) {
      if (prop === "user") {
        return {
          findUnique: async ({ where }: any) => MOCK_USERS.find(u => u.email === where.email || u.id === where.id),
          findMany: async () => MOCK_USERS,
          create: async ({ data }: any) => ({ ...data, id: `user_${Math.random()}` }),
        };
      }
      if (prop === "subject") {
        return {
          findMany: async () => MOCK_SUBJECTS,
          findUnique: async ({ where }: any) => MOCK_SUBJECTS.find(s => s.id === where.id || s.code === where.code),
        };
      }
      if (prop === "mark") {
        return {
          findMany: async ({ where }: any) => {
            if (where?.studentId) return MOCK_MARKS.filter(m => m.studentId === where.studentId);
            return MOCK_MARKS;
          },
        };
      }
      // Add other models as needed
      return {
        findMany: async () => [],
        findUnique: async () => null,
        create: async ({ data }: any) => data,
      };
    }
  };
  return new Proxy({}, handler);
};

export const prisma = createMockPrisma() as any;
