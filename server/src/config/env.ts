// Fail-fast Zod environment configuration parser.

import { z } from 'zod';
import { DEFAULT_GEMINI_MODEL, DEFAULT_PORT } from './constants.js';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
  PORT: z.coerce.number().int().min(1).max(65535).default(DEFAULT_PORT),
  GEMINI_API_KEY: z.string().trim().min(1, 'GEMINI_API_KEY is required'),
  GEMINI_MODEL: z.string().trim().min(1).default(DEFAULT_GEMINI_MODEL),
  ALLOWED_ORIGINS: z.string().default('http://localhost:5173,http://localhost:8080'),
  LOG_LEVEL: z.enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent']).default('info'),
});

/** Validated runtime environment configuration. */
export type AppConfig = z.infer<typeof envSchema> & {
  allowedOrigins: string[];
};

/**
 * Parses and validates environment variables, failing fast on invalid values.
 * @param rawEnv Environment variable map (defaults to process.env).
 * @returns Validated AppConfig object.
 */
export function parseConfig(rawEnv: NodeJS.ProcessEnv = process.env): AppConfig {
  const parsed = envSchema.parse(rawEnv);
  const configuredOrigins = parsed.ALLOWED_ORIGINS.split(',')
    .map((origin) => origin.trim())
    .filter((origin) => origin.length > 0);
  const vercelOrigins = [rawEnv.VERCEL_URL, rawEnv.VERCEL_PROJECT_PRODUCTION_URL]
    .map((host) => host?.trim() ?? '')
    .filter((host) => host.length > 0)
    .map((host) => `https://${host}`);
  const allowedOrigins = [...new Set([...configuredOrigins, ...vercelOrigins])];
  return { ...parsed, allowedOrigins };
}

/** Singleton parsed configuration for the running server process. */
export const config: AppConfig = parseConfig();
