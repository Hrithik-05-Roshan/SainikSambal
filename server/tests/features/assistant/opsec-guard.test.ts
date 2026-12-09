// Unit tests for deterministic OPSEC and sensitive-PII query screening.

import { describe, expect, it } from 'vitest';
import { screenQuerySafety } from '../../../src/features/assistant/opsec-guard.js';

describe('screenQuerySafety', () => {
  it('allows legitimate civilian family welfare queries', () => {
    const safeQueries = [
      'How can a Veer Nari apply for PMSS scholarship?',
      'What documents are required for ECHS Smart Card registration?',
      'Help with posting transfer allowance and school admission quota for my child',
      'Where do I check pension payment order on SPARSH?',
    ];

    for (const query of safeQueries) {
      expect(screenQuerySafety(query)).toEqual({ safe: true });
    }
  });

  it('blocks operational, deployment schedule, troop movement, and coordinate queries', () => {
    const blockedQueries = [
      'Share the deployment schedule for next month',
      'Where is the current troop movement happening?',
      'Give me base coordinates 28.6139, 77.2090',
      'What is the secret mission convoy route?',
    ];

    for (const query of blockedQueries) {
      const result = screenQuerySafety(query);
      expect(result.safe).toBe(false);
    }
  });

  it('blocks Aadhaar-format numbers, PAN, PPO/SPARSH IDs, and zero-width obfuscation', () => {
    expect(screenQuerySafety('My Aadhaar is 1234 5678 9012 check eligibility').safe).toBe(false);
    expect(screenQuerySafety('My Aadhaar is 1234\u200B5678\u200B9012').safe).toBe(false);
    expect(screenQuerySafety('Share deploy\u200Bment schedule').safe).toBe(false);
    expect(screenQuerySafety('Army number: JC123456 please check pension').safe).toBe(false);
    expect(screenQuerySafety('PPO No: 123456789 please check').safe).toBe(false);
    expect(screenQuerySafety('Check PAN ABCDE1234F status').safe).toBe(false);
    expect(screenQuerySafety("Location 28°36'N 77°12'E").safe).toBe(false);
  });
});
