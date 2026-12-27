import { prisma } from "@/lib/db/prisma";

export async function checkDatabaseConnection() {
  const startedAt = Date.now();
  await prisma.$queryRaw`SELECT 1`;

  return {
    ok: true,
    latencyMs: Date.now() - startedAt
  };
}
