// Reusable Zod request body and query validation middleware.

import type { NextFunction, Request, RequestHandler, Response } from 'express';
import type { z } from 'zod';
import { ServiceFault } from '../lib/app-error.js';

function formatZodIssues(issues: { path: PropertyKey[]; message: string }[]): string {
  return issues
    .map((issue) => {
      const path = issue.path.length > 0 ? `${issue.path.map(String).join('.')}: ` : '';
      return `${path}${issue.message}`;
    })
    .join('; ');
}

/**
 * Validates req.body against a strict Zod schema and replaces req.body with parsed data.
 * @param schema Zod schema for request body.
 */
export function enforceBodySchema<T>(schema: z.ZodType<T>): RequestHandler {
  return (req: Request, _res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      next(ServiceFault.badRequest(formatZodIssues(result.error.issues)));
      return;
    }
    req.body = result.data;
    next();
  };
}

/**
 * Validates req.query against a strict Zod schema and stores parsed query in res.locals.query.
 * @param schema Zod schema for request query parameters.
 */
export function enforceQuerySchema<T>(schema: z.ZodType<T>): RequestHandler {
  return (req: Request, res: Response, next: NextFunction): void => {
    const result = schema.safeParse(req.query);
    if (!result.success) {
      next(ServiceFault.badRequest(formatZodIssues(result.error.issues)));
      return;
    }
    const locals = res.locals as { query?: unknown };
    locals.query = result.data;
    next();
  };
}
