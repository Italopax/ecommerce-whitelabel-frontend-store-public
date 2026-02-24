import type { Envs } from "@/models/types/env";

export function getEnv(): Envs {
  const debug = process.env.NEXT_PUBLIC_DEBUG === "true";

  const apiBaseUrl =
    process.env.NEXT_PUBLIC_API_BASE_URL?.trim();

  return {
    debug,
    api: { baseUrl: apiBaseUrl! },
  };
}

export const env = getEnv();
