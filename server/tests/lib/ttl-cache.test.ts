// Unit tests for bounded FIFO ExpiringStore TTL cache.

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ExpiringStore } from '../../src/lib/ttl-cache.js';

describe('ExpiringStore', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-01T00:00:00Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('returns cached value before TTL expires and undefined after expiry', () => {
    const cache = new ExpiringStore<string>(5_000, 10);
    cache.set('k1', 'value-1');
    expect(cache.get('k1')).toBe('value-1');

    vi.advanceTimersByTime(4_999);
    expect(cache.get('k1')).toBe('value-1');

    vi.advanceTimersByTime(1);
    expect(cache.get('k1')).toBeUndefined();
  });

  it('returns undefined for missing keys and clears entries', () => {
    const cache = new ExpiringStore<number>(5_000, 10);
    expect(cache.get('missing')).toBeUndefined();
    cache.set('a', 1);
    cache.clear();
    expect(cache.get('a')).toBeUndefined();
  });

  it('evicts the oldest entry using FIFO when maxEntries is reached', () => {
    const cache = new ExpiringStore<string>(10_000, 2);
    cache.set('first', '1');
    cache.set('second', '2');
    cache.set('third', '3');

    expect(cache.get('first')).toBeUndefined();
    expect(cache.get('second')).toBe('2');
    expect(cache.get('third')).toBe('3');
  });

  it('refreshes existing keys without evicting unrelated entries', () => {
    const cache = new ExpiringStore<string>(10_000, 2);
    cache.set('a', '1');
    cache.set('b', '2');
    cache.set('a', '1-updated');

    expect(cache.get('a')).toBe('1-updated');
    expect(cache.get('b')).toBe('2');
  });
});
