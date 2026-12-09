// Unit tests for structured JSON logger severity mapping, redaction, and level filtering.

import { afterEach, describe, expect, it, vi } from 'vitest';
import { config } from '../../src/config/env.js';
import { appLog } from '../../src/lib/logger.js';

describe('appLog', () => {
  afterEach(() => {
    vi.restoreAllMocks();
    config.LOG_LEVEL = 'error';
  });

  it('writes Cloud Logging severity JSON and redacts sensitive fields', () => {
    config.LOG_LEVEL = 'info';
    const stdoutSpy = vi.spyOn(process.stdout, 'write').mockImplementation(() => true);
    const stderrSpy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);

    appLog.info('Server started');
    appLog.warn(
      {
        authorization: 'Bearer secret',
        nested: { apiKey: 'key-123', safe: 'ok' },
        items: ['a', { cookie: 'abc' }],
        err: new Error('Boom'),
      },
      'Warn message',
    );
    appLog.error({ code: 'INTERNAL' }, 'Error message');

    expect(stdoutSpy).toHaveBeenCalledTimes(2);
    expect(stderrSpy).toHaveBeenCalledTimes(1);

    const warnLine = String(stdoutSpy.mock.calls[1]?.[0] ?? '');
    const parsed = JSON.parse(warnLine) as Record<string, unknown>;
    expect(parsed.severity).toBe('WARNING');
    expect(parsed.authorization).toBe('[REDACTED]');
    expect(parsed.nested).toEqual({ apiKey: '[REDACTED]', safe: 'ok' });
    expect(parsed.items).toEqual(['a', { cookie: '[REDACTED]' }]);
    expect(parsed.err).toEqual({ name: 'Error', message: 'Boom' });
    expect(parsed.message).toBe('Warn message');
  });

  it('filters messages below configured LOG_LEVEL and truncates deep objects', () => {
    config.LOG_LEVEL = 'error';
    const stdoutSpy = vi.spyOn(process.stdout, 'write').mockImplementation(() => true);
    const stderrSpy = vi.spyOn(process.stderr, 'write').mockImplementation(() => true);

    appLog.info('Suppressed info');
    appLog.warn('Suppressed warn');
    expect(stdoutSpy).not.toHaveBeenCalled();

    const deep = { a: { b: { c: { d: { e: { f: 'too-deep' } } } } } };
    appLog.error(deep, 'Deep error');
    expect(stderrSpy).toHaveBeenCalledTimes(1);
    expect(String(stderrSpy.mock.calls[0]?.[0] ?? '')).toContain('[Truncated]');
  });
});
