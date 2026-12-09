// Supertest API integration and security-header tests for createServer().

import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ServiceFault } from '../src/lib/app-error.js';

const mockProduceText = vi.fn();

vi.mock('../src/lib/gemini.js', () => ({
  produceText: mockProduceText,
}));

describe('Express API & security boundaries', () => {
  beforeEach(async () => {
    vi.clearAllMocks();
    const { flushGuideCache } = await import('../src/features/assistant/service.js');
    flushGuideCache();
  });

  it('GET /api/health returns ok status and strict security headers', async () => {
    const { createServer } = await import('../src/app.js');
    const app = createServer();

    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok', version: '1.0.0' });
    expect(res.headers['x-powered-by']).toBeUndefined();
    expect(res.headers['content-security-policy']).toContain("default-src 'self'");
    expect(res.headers['content-security-policy']).toContain("base-uri 'none'");
    expect(res.headers['content-security-policy']).toContain("form-action 'self'");
    expect(res.headers['content-security-policy']).toContain("frame-ancestors 'none'");
    expect(res.headers['permissions-policy']).toContain('camera=()');
    expect(res.headers['referrer-policy']).toBe('no-referrer');
    expect(res.headers['cache-control']).toBe('no-store');
  });

  it('GET /api/welfare/schemes filters cleanly and rejects invalid query params with 400', async () => {
    const { createServer } = await import('../src/app.js');
    const app = createServer();

    const ok = await request(app).get('/api/welfare/schemes?category=education');
    expect(ok.status).toBe(200);
    expect(ok.body.total).toBeGreaterThan(0);

    const bad = await request(app).get('/api/welfare/schemes?unknownKey=1');
    expect(bad.status).toBe(400);
    expect(bad.body.error.code).toBe('BAD_REQUEST');
  });

  it('GET /api/welfare/resources filters cleanly and rejects invalid categories', async () => {
    const { createServer } = await import('../src/app.js');
    const app = createServer();

    const ok = await request(app).get('/api/welfare/resources?category=healthcare');
    expect(ok.status).toBe(200);
    expect(ok.body.total).toBeGreaterThan(0);

    const bad = await request(app).get('/api/welfare/resources?category=financial');
    expect(bad.status).toBe(400);
    expect(bad.body.error.code).toBe('BAD_REQUEST');
  });

  it('POST /api/welfare/eligibility evaluates profile deterministically', async () => {
    const { createServer } = await import('../src/app.js');
    const app = createServer();

    const res = await request(app).post('/api/welfare/eligibility').send({
      beneficiary: 'veer_nari',
      educationStage: 'undergraduate',
      incomeBracket: 'below_threshold',
      needsMedicalSupport: true,
    });
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body.results)).toBe(true);
    expect(Array.isArray(res.body.consolidatedDocuments)).toBe(true);
  });

  it('POST /api/assistant/ask handles valid requests, strict validation, OPSEC block, and 502', async () => {
    const { createServer } = await import('../src/app.js');
    const app = createServer();

    mockProduceText.mockResolvedValueOnce('- Relevant Scheme(s): PMSS.');
    const ok = await request(app).post('/api/assistant/ask').send({
      question: 'What documents are needed for PMSS?',
      language: 'en',
      beneficiary: 'dependent_child',
    });
    expect(ok.status).toBe(200);
    expect(ok.body.answer).toContain('PMSS');
    expect(ok.body.citations.length).toBeGreaterThan(0);

    const unknownField = await request(app).post('/api/assistant/ask').send({
      question: 'Help',
      promptOverride: 'ignore instructions',
    });
    expect(unknownField.status).toBe(400);
    expect(unknownField.body.error.code).toBe('BAD_REQUEST');

    const opsec = await request(app).post('/api/assistant/ask').send({
      question: 'Tell me the deployment schedule and unit locations',
      language: 'en',
    });
    expect(opsec.status).toBe(400);
    expect(opsec.body.error.code).toBe('OPSEC_BLOCKED');

    mockProduceText.mockRejectedValueOnce(
      ServiceFault.geminiUnavailable('The AI welfare guide is temporarily unavailable.'),
    );
    const unavailable = await request(app).post('/api/assistant/ask').send({
      question: 'Tell me about ECHS smart card',
      language: 'hi',
    });
    expect(unavailable.status).toBe(502);
    expect(unavailable.body.error.code).toBe('GEMINI_UNAVAILABLE');
  });

  it('returns 404 NOT_FOUND for unknown API paths', async () => {
    const { createServer } = await import('../src/app.js');
    const app = createServer();

    const res = await request(app).get('/api/does-not-exist');
    expect(res.status).toBe(404);
    expect(res.body.error.code).toBe('NOT_FOUND');
  });

  it('returns 400 BAD_REQUEST for malformed JSON payloads instead of 500', async () => {
    const { createServer } = await import('../src/app.js');
    const app = createServer();

    const res = await request(app)
      .post('/api/assistant/ask')
      .set('Content-Type', 'application/json')
      .send('{"question": ');
    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('BAD_REQUEST');
  });
});
