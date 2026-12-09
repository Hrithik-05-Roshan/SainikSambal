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

/** Shared structured logger instance. */
export const appLog = pino({
  level: config.LOG_LEVEL,
  messageKey: 'message',
  formatters: {
    level(label) {
      return { severity: PINO_TO_CLOUD_SEVERITY[label] ?? 'INFO' };
    },
  },
});
