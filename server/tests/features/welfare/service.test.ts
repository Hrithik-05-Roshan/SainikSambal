// Unit tests for welfare catalog service functions and curated HTTPS source links.

import { describe, expect, it } from 'vitest';
import { ALL_RESOURCES, ALL_SCHEMES } from '../../../src/features/welfare/catalog.js';
import {
  assessFamilyEligibility,
  listWelfareResources,
  listWelfareSchemes,
} from '../../../src/features/welfare/service.js';

describe('welfare service', () => {
  it('lists all curated schemes and filters by category, beneficiary, and keyword', () => {
    const all = listWelfareSchemes({});
    expect(all.total).toBe(ALL_SCHEMES.length);
    expect(all.total).toBeGreaterThanOrEqual(12);

    const edu = listWelfareSchemes({ category: 'education' });
    expect(edu.schemes.every((s) => s.category === 'education')).toBe(true);

    const veerNari = listWelfareSchemes({ beneficiary: 'veer_nari' });
    expect(veerNari.schemes.every((s) => s.beneficiaries.includes('veer_nari'))).toBe(true);

    const pmss = listWelfareSchemes({ q: 'Prime Minister' });
    expect(pmss.schemes.some((s) => s.id === 'pmss-scholarship')).toBe(true);
  });

  it('returns empty results safely when no scheme or resource matches keyword', () => {
    expect(listWelfareSchemes({ q: 'nonexistent-keyword-xyz' })).toEqual({ schemes: [], total: 0 });
    expect(listWelfareResources({ q: 'nonexistent-keyword-xyz' })).toEqual({
      resources: [],
      total: 0,
    });
  });

  it('filters resources by category and keyword', () => {
    const all = listWelfareResources({});
    expect(all.total).toBe(ALL_RESOURCES.length);

    const health = listWelfareResources({ category: 'healthcare' });
    expect(health.resources.every((r) => r.category === 'healthcare')).toBe(true);

    const sparsh = listWelfareResources({ q: 'SPARSH' });
    expect(sparsh.resources.some((r) => r.id === 'res-sparsh-ppo-guide')).toBe(true);
  });

  it('evaluates family eligibility and returns ISO timestamp plus consolidated documents', () => {
    const assessment = assessFamilyEligibility({
      beneficiary: 'veer_nari',
      educationStage: 'undergraduate',
      incomeBracket: 'below_threshold',
      needsMedicalSupport: true,
    });
    expect(Number.isNaN(Date.parse(assessment.evaluatedAt))).toBe(false);
    expect(assessment.results.length).toBe(ALL_SCHEMES.length);
    expect(assessment.consolidatedDocuments.length).toBeGreaterThan(0);
  });

  it('guarantees every curated scheme and resource uses a valid HTTPS URL', () => {
    for (const scheme of ALL_SCHEMES) {
      expect(new URL(scheme.sourceUrl).protocol).toBe('https:');
    }
    for (const resource of ALL_RESOURCES) {
      expect(new URL(resource.sourceUrl).protocol).toBe('https:');
    }
  });
});
