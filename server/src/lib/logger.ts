// Structured Pino logger formatted for Google Cloud Logging severity levels.

import pino from 'pino';
import { config } from '../config/env.js';

const PINO_TO_CLOUD_SEVERITY: Record<string, string> = {
  trace: 'DEBUG',
  debug: 'DEBUG',
  info: 'INFO',
  warn: 'WARNING',
  error: 'ERROR',
  fatal: 'CRITICAL',
};

/** Shared structured logger instance with credential and header redaction. */
export const appLog = pino({
  level: config.LOG_LEVEL,
  messageKey: 'message',
  redact: {
    paths: [
      'req.headers.authorization',
      'req.headers.cookie',
      '*.apiKey',
      '*.GEMINI_API_KEY',
      'err.config.headers',
      'err.request',
    ],
    censor: '[REDACTED]',
  },
  formatters: {
    level(label) {
      return { severity: PINO_TO_CLOUD_SEVERITY[label] ?? 'INFO' };
    },
  },
});
