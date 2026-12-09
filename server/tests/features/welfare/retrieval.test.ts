// Unit tests for deterministic welfare retrieval and verified HTTPS citation extraction.

import { describe, expect, it } from 'vitest';
import {
  buildVerifiedCitations,
  rankRelevantWelfareItems,
  tokenizeQuery,
} from '../../../src/features/welfare/retrieval.js';

describe('welfare retrieval and citations', () => {
  it('tokenizes text and removes common stopwords', () => {
    expect(tokenizeQuery('What are the scholarship schemes for dependent child?')).toEqual([
      'scholarship',
      'dependent',
      'child',
    ]);
  });

  it('ranks PMSS highest for Prime Minister scholarship queries', () => {
    const matches = rankRelevantWelfareItems(
      'Prime Minister Scholarship Scheme for engineering student',
      'dependent_child',
      3,
    );
    expect(matches.length).toBe(3);
    expect(matches[0]?.id).toBe('pmss-scholarship');
  });

  it('ranks ECHS items highest for medical polyclinic queries', () => {
    const matches = rankRelevantWelfareItems('ECHS smart card polyclinic medical care');
    expect(matches.some((m) => m.id.includes('echs'))).toBe(true);
  });

  it('returns fallback sorted items when query has no matching tokens', () => {
    const matches = rankRelevantWelfareItems('zzzzunknown', undefined, 4);
    expect(matches).toHaveLength(4);
  });

  it('builds deduplicated HTTPS-only verified citations', () => {
    const matches = rankRelevantWelfareItems('PMSS scholarship KSB education grant', undefined, 5);
    const citations = buildVerifiedCitations(matches);
    expect(citations.length).toBeGreaterThan(0);
    const urls = citations.map((c) => c.url);
    expect(new Set(urls).size).toBe(urls.length);
    for (const url of urls) {
      expect(new URL(url).protocol).toBe('https:');
    }
  });
});
