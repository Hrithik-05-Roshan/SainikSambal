// Unit tests for fail-fast Zod environment configuration parsing.

import { describe, expect, it } from 'vitest';
import { parseConfig } from '../../src/config/env.js';

describe('parseConfig', () => {
  it('applies defaults when optional variables are omitted', () => {
    const cfg = parseConfig({ GEMINI_API_KEY: 'secret-key' });
    expect(cfg.NODE_ENV).toBe('development');
    expect(cfg.PORT).toBe(8080);
    expect(cfg.GEMINI_MODEL).toBe('gemini-2.5-flash');
    expect(cfg.LOG_LEVEL).toBe('info');
    expect(cfg.allowedOrigins).toEqual(['http://localhost:5173', 'http://localhost:8080']);
  });

  it('coerces numeric PORT and parses comma-separated ALLOWED_ORIGINS', () => {
    const cfg = parseConfig({
      NODE_ENV: 'production',
      PORT: '9090',
      GEMINI_API_KEY: 'abc',
      ALLOWED_ORIGINS: 'https://sainiksambal.in, https://www.sainiksambal.in ',
      LOG_LEVEL: 'warn',
    });
    expect(cfg.PORT).toBe(9090);
    expect(cfg.NODE_ENV).toBe('production');
    expect(cfg.allowedOrigins).toEqual(['https://sainiksambal.in', 'https://www.sainiksambal.in']);
  });

  it('defaults GEMINI_API_KEY to empty string when missing or blank so welfare routes stay available', () => {
    expect(parseConfig({}).GEMINI_API_KEY).toBe('');
    expect(parseConfig({ GEMINI_API_KEY: '   ' }).GEMINI_API_KEY).toBe('');
  });

  it('throws on invalid PORT or LOG_LEVEL', () => {
    expect(() => parseConfig({ GEMINI_API_KEY: 'k', PORT: '0' })).toThrow();
    expect(() => parseConfig({ GEMINI_API_KEY: 'k', PORT: '70000' })).toThrow();
    expect(() => parseConfig({ GEMINI_API_KEY: 'k', LOG_LEVEL: 'verbose' })).toThrow();
  });
});
