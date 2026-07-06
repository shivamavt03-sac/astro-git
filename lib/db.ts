import { PrismaClient } from '@prisma/client';

/**
 * Prisma singleton. The client is created lazily so the whole site keeps
 * working with zero infrastructure — pages check `isDbConfigured` (or just
 * try/catch) and fall back to seed content when no database is attached.
 */
export const isDbConfigured = Boolean(process.env.DATABASE_URL);

const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };

export function db(): PrismaClient {
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient();
  }
  return globalForPrisma.prisma;
}
