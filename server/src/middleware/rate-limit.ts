// Layered IP rate-limiting middleware for general API and AI endpoints.

import rateLimit from 'express-rate-limit';
import {
  AI_RATE_LIMIT,
  AI_RATE_WINDOW_MS,
  GENERAL_RATE_LIMIT,
  GENERAL_RATE_WINDOW_MS,
} from '../config/constants.js';

function createThrottle(windowMs: number, limit: number, message: string) {
  return rateLimit({
    windowMs,
    limit,
    standardHeaders: 'draft-8',
    legacyHeaders: false,
    message: {
      error: {
        code: 'RATE_LIMITED',
        message,
      },
    },
  });
}

/** General rate limiter applied across all /api routes. */
export const generalThrottle = createThrottle(
  GENERAL_RATE_WINDOW_MS,
  GENERAL_RATE_LIMIT,
  'Too many requests. Please wait a few minutes and try again.',
);

/** Stricter rate limiter protecting Gemini AI inference routes. */
export const aiEndpointThrottle = createThrottle(
  AI_RATE_WINDOW_MS,
  AI_RATE_LIMIT,
  'Too many AI guide requests. Please wait a minute before asking another question.',
);
