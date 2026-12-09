// Centralized Express 404 and global error response handlers.

import type { NextFunction, Request, Response } from 'express';
import { ServiceFault } from '../lib/app-error.js';
import { appLog } from '../lib/logger.js';

/**
 * Handles unmatched API or non-SPA routes by forwarding a 404 ServiceFault.
 */
export function missingRouteHandler(_req: Request, _res: Response, next: NextFunction): void {
  next(ServiceFault.notFound('The requested resource was not found.'));
}

interface ExpressBodyError {
  status?: number;
  type?: string;
}

function isBodyParseFault(err: unknown): err is ExpressBodyError {
  if (typeof err !== 'object' || err === null) {
    return false;
  }
  const candidate = err as ExpressBodyError;
  return candidate.type === 'entity.parse.failed' || candidate.type === 'entity.too.large';
}

/**
 * Formats all thrown errors into a uniform sanitized { error: { code, message } } envelope.
 */
export function globalErrorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  if (err instanceof ServiceFault) {
    res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
      },
    });
    return;
  }

  if (isBodyParseFault(err)) {
    const isTooLarge = err.type === 'entity.too.large';
    res.status(isTooLarge ? 413 : 400).json({
      error: {
        code: isTooLarge ? 'PAYLOAD_TOO_LARGE' : 'BAD_REQUEST',
        message: isTooLarge
          ? 'Request payload exceeds size limit.'
          : 'Malformed JSON request body.',
      },
    });
    return;
  }

  appLog.error({ err }, 'Unhandled internal server error');
  res.status(500).json({
    error: {
      code: 'INTERNAL',
      message: 'An unexpected server error occurred. Please try again later.',
    },
  });
}
