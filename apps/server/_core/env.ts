const viteEnv = (import.meta as { env?: Record<string, string | undefined> }).env ?? {};
const DEV_BETTER_AUTH_SECRET = "dev-only-better-auth-secret-change-before-production";
const FALLBACK_BETTER_AUTH_SECRET = "developer-portfolio-fallback-secret-change-in-production";

function readEnv(...values: Array<string | undefined>) {
  return values.find((value) => value !== undefined && value.trim() !== "");
}

const nodeEnv = process.env.NODE_ENV ?? "development";
const cliPort = readCliPort(process.argv);
const betterAuthSecret =
  readEnv(process.env.BETTER_AUTH_SECRET) ?? (nodeEnv === "production" ? FALLBACK_BETTER_AUTH_SECRET : DEV_BETTER_AUTH_SECRET);
const allowedOrigins = readEnv(process.env.ALLOWED_ORIGINS) ?? "http://localhost:3100";

export const env = {
  NODE_ENV: nodeEnv,
  PORT: Number(cliPort ?? process.env.PORT ?? 9901),
  ALLOWED_ORIGINS: allowedOrigins
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean),
  BETTER_AUTH_URL: readEnv(process.env.BETTER_AUTH_URL) ?? "http://localhost:3100/api/auth",
  BETTER_AUTH_SECRET: betterAuthSecret,
  PUBLIC_BACKEND_URL: readEnv(process.env.PUBLIC_BACKEND_URL) ?? "",
  DATABASE_URL: readEnv(process.env.DATABASE_URL) ?? "",
  DATABASE_AUTH_TOKEN: readEnv(process.env.DATABASE_AUTH_TOKEN) ?? "",
  GATEWAY_BASE_URL: readEnv(process.env.GATEWAY_BASE_URL) ?? "",
  GATEWAY_API_TOKEN: readEnv(process.env.GATEWAY_API_TOKEN) ?? "",
  GOOGLE_CLIENT_ID:
    readEnv(process.env.GOOGLE_CLIENT_ID, process.env.VITE_GOOGLE_CLIENT_ID, viteEnv.VITE_GOOGLE_CLIENT_ID) ?? "",
  GOOGLE_CLIENT_SECRET: readEnv(process.env.GOOGLE_CLIENT_SECRET) ?? ""
};

function readCliPort(argv: string[]) {
  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if ((arg === "-p" || arg === "--port") && argv[index + 1]) {
      return argv[index + 1];
    }

    if (arg.startsWith("--port=")) {
      return arg.slice("--port=".length);
    }
  }

  return undefined;
}
