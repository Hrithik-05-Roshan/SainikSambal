// Hook unit tests for useResources category filtering and state management.

import { act, renderHook, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useResources } from '../../../src/features/resources/useResources.ts';
import * as api from '../../../src/lib/api.ts';

describe('useResources', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('re-fetches resources when activeCategory changes', async () => {
    const spy = vi.spyOn(api, 'fetchResources').mockResolvedValue({ resources: [], total: 0 });
    const { result } = renderHook(() => useResources());

    await waitFor(() => {
      expect(result.current.isLoading).toBe(false);
    });
    expect(spy).toHaveBeenCalledWith(undefined);

    act(() => {
      result.current.setActiveCategory('education');
    });

    await waitFor(() => {
      expect(spy).toHaveBeenLastCalledWith({ category: 'education' });
    });
  });
});
