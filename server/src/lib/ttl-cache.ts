// Bounded FIFO in-memory TTL cache for deterministic response caching.

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

/**
 * Bounded in-memory TTL store with FIFO eviction when maxEntries is exceeded.
 */
export class ExpiringStore<T> {
  private readonly store = new Map<string, CacheEntry<T>>();
  private readonly ttlMs: number;
  private readonly maxEntries: number;

  /**
   * Creates an ExpiringStore instance.
   * @param ttlMs Entry lifetime in milliseconds.
   * @param maxEntries Maximum retained entries before FIFO eviction.
   */
  public constructor(ttlMs: number, maxEntries: number) {
    this.ttlMs = ttlMs;
    this.maxEntries = maxEntries;
  }

  /**
   * Retrieves a non-expired cached value, or undefined if missing/expired.
   * @param key Cache key.
   */
  public get(key: string): T | undefined {
    const entry = this.store.get(key);
    if (!entry) {
      return undefined;
    }
    if (Date.now() >= entry.expiresAt) {
      this.store.delete(key);
      return undefined;
    }
    return entry.value;
  }

  /**
   * Stores a value under the specified key, evicting the oldest entry if full.
   * @param key Cache key.
   * @param value Cached payload.
   */
  public set(key: string, value: T): void {
    if (this.store.has(key)) {
      this.store.delete(key);
    } else if (this.store.size >= this.maxEntries) {
      const oldestKey = this.store.keys().next().value;
      if (oldestKey !== undefined) {
        this.store.delete(oldestKey);
      }
    }
    this.store.set(key, { value, expiresAt: Date.now() + this.ttlMs });
  }

  /** Clears all entries from the cache. */
  public clear(): void {
    this.store.clear();
  }
}
