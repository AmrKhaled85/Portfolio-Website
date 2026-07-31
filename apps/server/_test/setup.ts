import { vi } from "vitest";

vi.mock("@libsql/client/web", async () => {
  return await import("@libsql/client");
});

const TEST_DB_URL = ":memory:";

process.env.DATABASE_URL ??= TEST_DB_URL;
process.env.DATABASE_AUTH_TOKEN ??= "test-token";
process.env.BETTER_AUTH_SECRET ??= "test-better-auth-secret-32-chars-or-more-fixed";
process.env.BETTER_AUTH_URL ??= "http://localhost:3001/api/auth";
process.env.ALLOWED_ORIGINS ??= "http://localhost:3000";
