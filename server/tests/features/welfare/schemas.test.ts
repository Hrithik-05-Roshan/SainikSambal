// Unit tests for welfare Zod request validation schemas.

import { describe, expect, it } from 'vitest';
import {
  eligibilityInputSchema,
  resourceFilterQuerySchema,
  schemeFilterQuerySchema,
} from '../../../src/features/welfare/schemas.js';

describe('welfare schemas', () => {
  it('parses valid scheme filter queries and trims keyword text', () => {
    const parsed = schemeFilterQuerySchema.parse({
      category: 'education',
      beneficiary: 'dependent_child',
      q: '  scholarship  ',
    });
    expect(parsed).toEqual({
      category: 'education',
      beneficiary: 'dependent_child',
      q: 'scholarship',
    });
  });

  it('rejects unknown keys and invalid categories on schemeFilterQuerySchema', () => {
    expect(() => schemeFilterQuerySchema.parse({ extra: 'bad' })).toThrow();
    expect(() => schemeFilterQuerySchema.parse({ category: 'classified' })).toThrow();
  });

  it('parses valid resource filter queries and rejects overly long q', () => {
    expect(resourceFilterQuerySchema.parse({ category: 'healthcare', q: 'echs' })).toEqual({
      category: 'healthcare',
      q: 'echs',
    });
    expect(() => resourceFilterQuerySchema.parse({ q: 'a'.repeat(101) })).toThrow();
  });

  it('validates strict eligibilityInputSchema payloads', () => {
    const valid = eligibilityInputSchema.parse({
      beneficiary: 'veer_nari',
      educationStage: 'undergraduate',
      incomeBracket: 'below_threshold',
      needsMedicalSupport: true,
    });
    expect(valid.beneficiary).toBe('veer_nari');

    expect(() =>
      eligibilityInputSchema.parse({
        beneficiary: 'veer_nari',
        educationStage: 'undergraduate',
        incomeBracket: 'below_threshold',
        needsMedicalSupport: true,
        serviceNumber: '12345',
      }),
    ).toThrow();
  });
});
