// Express application factory wiring security headers, CORS, API routes, and SPA serving.

import fs from 'node:fs';
import path from 'node:path';
import compression from 'compression';
import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import { JSON_BODY_LIMIT, STATIC_ASSET_MAX_AGE_MS } from './config/constants.js';
import { config } from './config/env.js';
import { assistantRouter } from './features/assistant/routes.js';
import { welfareRouter } from './features/welfare/routes.js';
import { globalErrorHandler, missingRouteHandler } from './middleware/error-handler.js';
import { generalThrottle } from './middleware/rate-limit.js';

function resolveClientDistDir(): string | null {
  if (process.env.VERCEL === '1') {
    return null;
  }
  const candidates = [
    path.resolve(process.cwd(), 'client/dist'),
    path.resolve(process.cwd(), '../client/dist'),
  ];
  return candidates.find((dir) => fs.existsSync(dir)) ?? null;
}

const PERMISSIONS_POLICY_VALUE =
  'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()';

function buildCorsOptions(): cors.CorsOptions {
  return {
    origin(origin, callback) {
      if (!origin || config.allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(null, false);
    },
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type'],
    maxAge: 600,
  };
}

function buildHelmetOptions(): Parameters<typeof helmet>[0] {
  return {
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'"],
        styleSrcAttr: ["'unsafe-inline'"],
        imgSrc: ["'self'", 'data:'],
        connectSrc: ["'self'"],
        baseUri: ["'none'"],
        formAction: ["'self'"],
        objectSrc: ["'none'"],
        frameAncestors: ["'none'"],
      },
    },
    referrerPolicy: { policy: 'no-referrer' },
    crossOriginOpenerPolicy: { policy: 'same-origin' },
    crossOriginResourcePolicy: { policy: 'same-origin' },
  };
}

function attachFrontendFallback(app: Express): void {
  const clientDistDir = resolveClientDistDir();
  if (!clientDistDir) {
    return;
  }
  app.use(
    express.static(clientDistDir, {
      index: false,
      maxAge: STATIC_ASSET_MAX_AGE_MS,
      immutable: true,
    }),
  );
  app.get('/{*splat}', (req, res, next) => {
    if (req.path.startsWith('/api')) {
      next();
      return;
    }
    res.setHeader('Cache-Control', 'no-cache');
    res.sendFile(path.join(clientDistDir, 'index.html'));
  });
}

/**
 * Constructs and configures the Express application instance.
 * @returns Configured Express app ready for HTTP binding or Supertest verification.
 */
export function createServer(): Express {
  const app = express();

  app.set('trust proxy', 1);
  app.disable('x-powered-by');

  app.use(helmet(buildHelmetOptions()));
  app.use((_req, res, next) => {
    res.setHeader('Permissions-Policy', PERMISSIONS_POLICY_VALUE);
    next();
  });

  app.use(cors(buildCorsOptions()));
  app.use(compression());
  app.use(express.json({ limit: JSON_BODY_LIMIT }));

  app.use('/api', (_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', version: '1.0.0' });
  });

  app.use('/api', generalThrottle);
  app.use('/api/welfare', welfareRouter);
  app.use('/api/assistant', assistantRouter);

  attachFrontendFallback(app);

  app.use(missingRouteHandler);
  app.use(globalErrorHandler);

  return app;
}
