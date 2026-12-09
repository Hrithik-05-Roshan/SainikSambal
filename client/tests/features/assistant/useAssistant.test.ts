// Hook unit tests for useAssistant state transitions and OPSEC error propagation.

import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useAssistant } from '../../../src/features/assistant/useAssistant.ts';
import * as api from '../../../src/lib/api.ts';
import { ServiceError } from '../../../src/lib/api.ts';

describe('useAssistant', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('appends user and assistant messages on success and clears error', async () => {
    vi.spyOn(api, 'queryWelfareGuide').mockResolvedValueOnce({
      answer: 'Grounded response.',
      language: 'hi',
      cached: true,
      citations: [],
      matchedSchemes: [],
      disclaimer: 'Disclaimer',
    });

    const { result } = renderHook(() => useAssistant('hi'));
    await act(async () => {
      await result.current.askQuestion('PMSS details');
    });

    expect(result.current.messages).toHaveLength(2);
    expect(result.current.errorMessage).toBeNull();
  });

  it('sets alert message without fallback schemes on OPSEC_BLOCKED 400 error', async () => {
    vi.spyOn(api, 'queryWelfareGuide').mockRejectedValueOnce(
      new ServiceError(400, 'OPSEC_BLOCKED', 'Civilian welfare only.'),
    );

    const { result } = renderHook(() => useAssistant('en'));
    await act(async () => {
      await result.current.askQuestion('deployment schedule');
    });

    expect(result.current.errorMessage).toBe('Civilian welfare only.');
    expect(result.current.fallbackSchemes).toEqual([]);
  });
});
