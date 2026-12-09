// Unit tests for Gemini text generation client with retry and fault mapping.

import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ServiceFault } from '../../src/lib/app-error.js';

const mockGenerateContent = vi.fn();

vi.mock('@google/genai', () => ({
  GoogleGenAI: vi.fn(() => ({
    models: {
      generateContent: mockGenerateContent,
    },
  })),
}));

describe('produceText', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns trimmed response text on success', async () => {
    mockGenerateContent.mockResolvedValueOnce({ text: '  Verified welfare guidance.  ' });
    const { produceText } = await import('../../src/lib/gemini.js');
    const result = await produceText('Test prompt');
    expect(result).toBe('Verified welfare guidance.');
    expect(mockGenerateContent).toHaveBeenCalledTimes(1);
  });

  it('retries once on transient failure and succeeds on second attempt', async () => {
    mockGenerateContent
      .mockRejectedValueOnce(new Error('Transient network error'))
      .mockResolvedValueOnce({ text: 'Recovered guidance.' });
    const { produceText } = await import('../../src/lib/gemini.js');
    const result = await produceText('Retry prompt');
    expect(result).toBe('Recovered guidance.');
    expect(mockGenerateContent).toHaveBeenCalledTimes(2);
  });

  it('throws sanitized 502 GEMINI_UNAVAILABLE after two consecutive failures', async () => {
    mockGenerateContent
      .mockRejectedValueOnce(new Error('Secret internal API quota stack'))
      .mockRejectedValueOnce(new Error('Upstream socket hang up'));
    const { produceText } = await import('../../src/lib/gemini.js');

    await expect(produceText('Failing prompt')).rejects.toMatchObject({
      statusCode: 502,
      code: 'GEMINI_UNAVAILABLE',
    });
    try {
      await produceText('Failing prompt');
    } catch (err) {
      expect(err).toBeInstanceOf(ServiceFault);
      expect((err as ServiceFault).message).not.toContain('quota');
    }
  });

  it('treats empty or whitespace-only Gemini output as 502 GEMINI_UNAVAILABLE', async () => {
    mockGenerateContent.mockResolvedValue({ text: '   ' });
    const { produceText } = await import('../../src/lib/gemini.js');

    await expect(produceText('Empty prompt')).rejects.toMatchObject({
      statusCode: 502,
      code: 'GEMINI_UNAVAILABLE',
    });
  });

  it('returns 502 GEMINI_UNAVAILABLE immediately when GEMINI_API_KEY is empty', async () => {
    const { config } = await import('../../src/config/env.js');
    const previousKey = config.GEMINI_API_KEY;
    config.GEMINI_API_KEY = '';
    try {
      const { produceText } = await import('../../src/lib/gemini.js');
      await expect(produceText('Test prompt')).rejects.toMatchObject({
        statusCode: 502,
        code: 'GEMINI_UNAVAILABLE',
      });
      expect(mockGenerateContent).not.toHaveBeenCalled();
    } finally {
      config.GEMINI_API_KEY = previousKey;
    }
  });
});
