// Hook unit tests for useSchemes filtering, document toggling, and error state.

import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useSchemes } from '../../../src/features/schemes/useSchemes.ts';
import * as api from '../../../src/lib/api.ts';
import { ServiceError } from '../../../src/lib/api.ts';

describe('useSchemes', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('toggles checked documents locally and handles fetch errors cleanly', async () => {
    vi.spyOn(api, 'fetchSchemes').mockRejectedValueOnce(
      new ServiceError(500, 'INTERNAL', 'Unable to load schemes'),
    );

    const { result } = renderHook(() => useSchemes());
    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    expect(result.current.errorMessage).toBe('Unable to load schemes');

    act(() => {
      result.current.toggleDocument('PPO Copy');
    });
    expect(result.current.checkedDocs.has('PPO Copy')).toBe(true);

    act(() => {
      result.current.toggleDocument('PPO Copy');
    });
    expect(result.current.checkedDocs.has('PPO Copy')).toBe(false);
  });
});
