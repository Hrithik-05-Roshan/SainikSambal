// Zero-dependency structured JSON logger formatted for Cloud Logging and Vercel logs.

import { config } from '../config/env.js';

type LogLevel = 'fatal' | 'error' | 'warn' | 'info' | 'debug' | 'trace' | 'silent';

const LEVEL_RANK: Record<LogLevel, number> = {
  trace: 10,
  debug: 20,
  info: 30,
  warn: 40,
  error: 50,
  fatal: 60,
  silent: 100,
};

const LEVEL_TO_CLOUD_SEVERITY: Record<Exclude<LogLevel, 'silent'>, string> = {
  trace: 'DEBUG',
  debug: 'DEBUG',
  info: 'INFO',
  warn: 'WARNING',
  error: 'ERROR',
  fatal: 'CRITICAL',
};

const REDACTED_KEYS = new Set([
  'authorization',
  'cookie',
  'apikey',
  'gemini_api_key',
  'headers',
  'request',
]);

function sanitizeValue(value: unknown, depth = 0): unknown {
  if (depth > 4) {
    return '[Truncated]';
  }
  if (value instanceof Error) {
    return { name: value.name, message: value.message };
  }
  if (Array.isArray(value)) {
    return value.map((item) => sanitizeValue(item, depth + 1));
  }
  if (typeof value === 'object' && value !== null) {
    const out: Record<string, unknown> = {};
    for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
      out[key] = REDACTED_KEYS.has(key.toLowerCase())
        ? '[REDACTED]'
        : sanitizeValue(entry, depth + 1);
    }
    return out;
  }
  return value;
}

function writeRecord(
  level: Exclude<LogLevel, 'silent'>,
  contextOrMsg: Record<string, unknown> | string,
  maybeMsg?: string,
): void {
  const configuredRank = LEVEL_RANK[config.LOG_LEVEL];
  if (LEVEL_RANK[level] < configuredRank) {
    return;
  }

  const context =
    typeof contextOrMsg === 'string'
      ? {}
      : (sanitizeValue(contextOrMsg) as Record<string, unknown>);
  const message = typeof contextOrMsg === 'string' ? contextOrMsg : (maybeMsg ?? '');

  const record = {
    severity: LEVEL_TO_CLOUD_SEVERITY[level],
    time: Date.now(),
    ...context,
    message,
  };

  const line = `${JSON.stringify(record)}\n`;
  if (LEVEL_RANK[level] >= LEVEL_RANK.error) {
    process.stderr.write(line);
  } else {
    process.stdout.write(line);
  }
}

/** Shared structured logger instance with credential redaction and zero worker threads. */
export const appLog = {
  info(contextOrMsg: Record<string, unknown> | string, maybeMsg?: string): void {
    writeRecord('info', contextOrMsg, maybeMsg);
  },
  warn(contextOrMsg: Record<string, unknown> | string, maybeMsg?: string): void {
    writeRecord('warn', contextOrMsg, maybeMsg);
  },
  error(contextOrMsg: Record<string, unknown> | string, maybeMsg?: string): void {
    writeRecord('error', contextOrMsg, maybeMsg);
  },
};
