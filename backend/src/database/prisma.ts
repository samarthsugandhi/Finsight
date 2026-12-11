import { PrismaClient } from "@prisma/client";
import { env } from "@/config/env";

/**
 * Prisma Client Singleton
 * -----------------------
 * Creates and exports a single shared PrismaClient instance.
 *
 * Benefits:
 * - Prevents multiple connections in development (hot reload)
 * - Central place to configure logging
 * - Used across all services for database access
 *
 * Database: MySQL (local) / TiDB Cloud (production)
 */

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

export const prisma =
  globalForPrisma.prisma ??
  new PrismaClient({
    log: env.NODE_ENV === "development" ? ["warn", "error"] : ["error"],
  });

// Prevent multiple instances during hot-reload in development
if (env.NODE_ENV !== "production") {
  globalForPrisma.prisma = prisma;
}