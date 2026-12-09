// Server process entry point with Vercel export and graceful SIGTERM/SIGINT shutdown.

import type { Express } from 'express';
import { createServer } from './app.js';
import { config } from './config/env.js';
import { appLog } from './lib/logger.js';

const app: Express = createServer();

if (!process.env.VERCEL) {
  const server = app.listen(config.PORT, () => {
    appLog.info({ port: config.PORT, env: config.NODE_ENV }, 'Sainik Sambal server listening');
  });

  const shutdown = (signal: string): void => {
    appLog.info({ signal }, 'Shutdown signal received, closing HTTP server');
    server.close((err) => {
      if (err) {
        appLog.error({ err }, 'Error closing HTTP server');
        process.exit(1);
      }
      process.exit(0);
    });
  };

  process.on('SIGTERM', () => {
    shutdown('SIGTERM');
  });
  process.on('SIGINT', () => {
    shutdown('SIGINT');
  });
}

export default app;
