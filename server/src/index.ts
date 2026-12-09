// Server process entry point with graceful SIGTERM and SIGINT shutdown handling.

import { createServer } from './app.js';
import { config } from './config/env.js';
import { appLog } from './lib/logger.js';

const app = createServer();
const server = app.listen(config.PORT, () => {
  appLog.info({ port: config.PORT, env: config.NODE_ENV }, 'Sainik Sambal server listening');
});

function shutdown(signal: string): void {
  appLog.info({ signal }, 'Shutdown signal received, closing HTTP server');
  server.close((err) => {
    if (err) {
      appLog.error({ err }, 'Error closing HTTP server');
      process.exit(1);
    }
    process.exit(0);
  });
}

process.on('SIGTERM', () => {
  shutdown('SIGTERM');
});
process.on('SIGINT', () => {
  shutdown('SIGINT');
});
