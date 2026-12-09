// Unit tests for AI welfare assistant service: grounding, cache, OPSEC block, and faults.

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ServiceFault } from '../../../src/lib/app-error.js';

const mockProduceText = vi.fn();

vi.mock('../../../src/lib/gemini.js', () => ({
  produceText: mockProduceText,
}));

describe('answerWelfareQuery', () => {
  beforeEach(async () => {
    vi.clearAllMocks();
    const { flushGuideCache } = await import('../../../src/features/assistant/service.js');
    flushGuideCache();
  });

  it('returns grounded answer with deterministic HTTPS citations and caches per locale/beneficiary', async () => {
    mockProduceText.mockResolvedValueOnce('Relevant Scheme: PMSS Scholarship.');
    const { answerWelfareQuery } = await import('../../../src/features/assistant/service.js');

    const first = await answerWelfareQuery({
      question: 'PMSS scholarship documents',
      language: 'en',
      beneficiary: 'dependent_child',
    });
    expect(first.cached).toBe(false);
    expect(first.answer).toBe('Relevant Scheme: PMSS Scholarship.');
    expect(first.citations.length).toBeGreaterThan(0);
    expect(first.citations.every((c) => c.url.startsWith('https://'))).toBe(true);
    expect(first.disclaimer).toContain('informational civilian family welfare guidance');

    const second = await answerWelfareQuery({
      question: 'PMSS scholarship documents',
      language: 'en',
      beneficiary: 'dependent_child',
    });
    expect(second.cached).toBe(true);
    expect(mockProduceText).toHaveBeenCalledTimes(1);

    mockProduceText.mockResolvedValueOnce('हिन्दी उत्तर');
    const hindi = await answerWelfareQuery({
      question: 'PMSS scholarship documents',
      language: 'hi',
      beneficiary: 'dependent_child',
    });
    expect(hindi.cached).toBe(false);
    expect(mockProduceText).toHaveBeenCalledTimes(2);
  });

  it('blocks OPSEC queries with 400 OPSEC_BLOCKED without invoking Gemini', async () => {
    const { answerWelfareQuery } = await import('../../../src/features/assistant/service.js');

    await expect(
      answerWelfareQuery({
        question: 'Share deployment schedule and base coordinates',
        language: 'en',
      }),
    ).rejects.toMatchObject({
      statusCode: 400,
      code: 'OPSEC_BLOCKED',
    });
    expect(mockProduceText).not.toHaveBeenCalled();
  });

  it('propagates 502 GEMINI_UNAVAILABLE when Gemini fails', async () => {
    mockProduceText.mockRejectedValueOnce(ServiceFault.geminiUnavailable('Unavailable'));
    const { answerWelfareQuery } = await import('../../../src/features/assistant/service.js');

    await expect(
      answerWelfareQuery({
        question: 'ECHS polyclinic referral process',
        language: 'en',
      }),
    ).rejects.toMatchObject({
      statusCode: 502,
      code: 'GEMINI_UNAVAILABLE',
    });
  });
});
