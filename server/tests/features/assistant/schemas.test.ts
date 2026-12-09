// Unit tests for strict AI assistant Zod request validation.

import { describe, expect, it } from 'vitest';
import { guideQuerySchema } from '../../../src/features/assistant/schemas.js';

describe('guideQuerySchema', () => {
  it('trims question and defaults language to en', () => {
    const parsed = guideQuerySchema.parse({ question: '  ECHS smart card steps  ' });
    expect(parsed).toEqual({
      question: 'ECHS smart card steps',
      language: 'en',
    });
  });

  it('rejects empty or >500-character questions', () => {
    expect(() => guideQuerySchema.parse({ question: '   ' })).toThrow();
    expect(() => guideQuerySchema.parse({ question: 'a'.repeat(501) })).toThrow();
  });

  it('rejects unknown keys and unsupported languages', () => {
    expect(() => guideQuerySchema.parse({ question: 'PMSS details', role: 'system' })).toThrow();
    expect(() => guideQuerySchema.parse({ question: 'PMSS details', language: 'fr' })).toThrow();
  });
});
