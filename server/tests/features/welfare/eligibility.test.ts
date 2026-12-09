// Unit tests for deterministic eligibility evaluation and document consolidation.

import { describe, expect, it } from 'vitest';
import { ALL_SCHEMES, SCHEME_BY_ID } from '../../../src/features/welfare/catalog.js';
import {
  consolidateDocuments,
  evaluateAllSchemes,
  evaluateSchemeEligibility,
} from '../../../src/features/welfare/eligibility.js';
import type { EligibilityInput } from '../../../src/features/welfare/types.js';

describe('deterministic eligibility engine', () => {
  it('marks PMSS as eligible for undergraduate dependent_child and not_eligible for school stage', () => {
    const pmss = SCHEME_BY_ID.get('pmss-scholarship')!;
    const eligibleProfile: EligibilityInput = {
      beneficiary: 'dependent_child',
      educationStage: 'undergraduate',
      incomeBracket: 'any',
      needsMedicalSupport: false,
    };
    const schoolProfile: EligibilityInput = {
      beneficiary: 'dependent_child',
      educationStage: 'school',
      incomeBracket: 'any',
      needsMedicalSupport: false,
    };

    expect(evaluateSchemeEligibility(pmss, eligibleProfile).status).toBe('eligible');
    expect(evaluateSchemeEligibility(pmss, schoolProfile).status).toBe('not_eligible');
  });

  it('marks Veer Nari pension support as eligible for veer_nari and not_eligible for serving_family', () => {
    const veerNariScheme = SCHEME_BY_ID.get('veer-nari-pension-family-support')!;

    expect(
      evaluateSchemeEligibility(veerNariScheme, {
        beneficiary: 'veer_nari',
        educationStage: 'none',
        incomeBracket: 'any',
        needsMedicalSupport: false,
      }).status,
    ).toBe('eligible');

    expect(
      evaluateSchemeEligibility(veerNariScheme, {
        beneficiary: 'serving_family',
        educationStage: 'none',
        incomeBracket: 'any',
        needsMedicalSupport: false,
      }).status,
    ).toBe('not_eligible');
  });

  it('marks income-threshold schemes conditional when incomeBracket is middle or any', () => {
    const penury = SCHEME_BY_ID.get('ksb-penury-grant')!;
    const conditionalResult = evaluateSchemeEligibility(penury, {
      beneficiary: 'veteran_family',
      educationStage: 'none',
      incomeBracket: 'middle',
      needsMedicalSupport: false,
    });
    const eligibleResult = evaluateSchemeEligibility(penury, {
      beneficiary: 'veteran_family',
      educationStage: 'none',
      incomeBracket: 'below_threshold',
      needsMedicalSupport: false,
    });

    expect(conditionalResult.status).toBe('conditional');
    expect(eligibleResult.status).toBe('eligible');
  });

  it('marks medical schemes conditional when needsMedicalSupport is false and eligible when true', () => {
    const echs = SCHEME_BY_ID.get('echs-comprehensive-healthcare')!;
    expect(
      evaluateSchemeEligibility(echs, {
        beneficiary: 'veteran_family',
        educationStage: 'none',
        incomeBracket: 'any',
        needsMedicalSupport: false,
      }).status,
    ).toBe('conditional');
    expect(
      evaluateSchemeEligibility(echs, {
        beneficiary: 'veteran_family',
        educationStage: 'none',
        incomeBracket: 'any',
        needsMedicalSupport: true,
      }).status,
    ).toBe('eligible');
  });

  it('sorts eligible -> conditional -> not_eligible and deduplicates consolidated documents', () => {
    const results = evaluateAllSchemes(ALL_SCHEMES, {
      beneficiary: 'veteran_family',
      educationStage: 'undergraduate',
      incomeBracket: 'below_threshold',
      needsMedicalSupport: true,
    });

    const ranks = results.map((r) => r.status);
    const firstConditional = ranks.indexOf('conditional');
    const firstNotEligible = ranks.indexOf('not_eligible');
    if (firstConditional !== -1 && firstNotEligible !== -1) {
      expect(firstConditional).toBeLessThan(firstNotEligible);
    }

    const docs = consolidateDocuments(results);
    expect(docs.length).toBeGreaterThan(0);
    expect(new Set(docs).size).toBe(docs.length);
  });
});
