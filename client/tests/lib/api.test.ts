// Unit tests for typed fetch API client and ServiceError error-envelope parsing.

import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  checkEligibility,
  fetchResources,
  fetchSchemes,
  queryWelfareGuide,
  ServiceError,
} from '../../src/lib/api.ts';

describe('client API wrapper', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('calls assistant, schemes, resources, and eligibility endpoints with expected URLs and payloads', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockImplementation(() =>
      Promise.resolve(
        new Response(JSON.stringify({ ok: true }), {
          status: 200,
          headers: { 'Content-Type': 'application/json' },
        }),
      ),
    );

    await queryWelfareGuide({ question: 'PMSS', language: 'hi', beneficiary: 'dependent_child' });
    expect(fetchSpy).toHaveBeenLastCalledWith(
      '/api/assistant/ask',
      expect.objectContaining({ method: 'POST' }),
    );

    await fetchSchemes({ category: 'education', beneficiary: 'veer_nari', q: 'pmss' });
    expect(fetchSpy).toHaveBeenLastCalledWith(
      '/api/welfare/schemes?category=education&beneficiary=veer_nari&q=pmss',
      expect.any(Object),
    );

    await fetchResources({ category: 'healthcare', q: 'echs' });
    expect(fetchSpy).toHaveBeenLastCalledWith(
      '/api/welfare/resources?category=healthcare&q=echs',
      expect.any(Object),
    );

    await checkEligibility({
      beneficiary: 'veteran_family',
      educationStage: 'none',
      incomeBracket: 'any',
      needsMedicalSupport: true,
    });
    expect(fetchSpy).toHaveBeenLastCalledWith(
      '/api/welfare/eligibility',
      expect.objectContaining({ method: 'POST' }),
    );
  });

  it('maps API error envelopes and network failures to ServiceError', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValueOnce(
      new Response(
        JSON.stringify({ error: { code: 'OPSEC_BLOCKED', message: 'Civilian welfare only' } }),
        { status: 400 },
      ),
    );

    await expect(queryWelfareGuide({ question: 'bad', language: 'en' })).rejects.toMatchObject({
      status: 400,
      code: 'OPSEC_BLOCKED',
      message: 'Civilian welfare only',
    });

    vi.spyOn(globalThis, 'fetch').mockRejectedValueOnce(new TypeError('Failed to fetch'));
    await expect(fetchSchemes()).rejects.toBeInstanceOf(ServiceError);
  });
});
