// Shared Gemini (@google/genai) text generation client with timeout and single retry.

import { GoogleGenAI } from '@google/genai';
import { GEMINI_MAX_OUTPUT_TOKENS, GEMINI_TIMEOUT_MS } from '../config/constants.js';
import { config } from '../config/env.js';
import { ServiceFault } from './app-error.js';
import { appLog } from './logger.js';

let client: GoogleGenAI | undefined;

function getGeminiClient(): GoogleGenAI {
  client ??= new GoogleGenAI({ apiKey: config.GEMINI_API_KEY });
  return client;
}

async function callModelOnce(prompt: string): Promise<string> {
  const ai = getGeminiClient();
  const response = await ai.models.generateContent({
    model: config.GEMINI_MODEL,
    contents: prompt,
    config: {
      maxOutputTokens: GEMINI_MAX_OUTPUT_TOKENS,
      thinkingConfig: { thinkingBudget: 0 },
      abortSignal: AbortSignal.timeout(GEMINI_TIMEOUT_MS),
    },
  });
  const text = response.text?.trim() ?? '';
  if (text.length === 0) {
    throw new Error('Empty response text from Gemini');
  }
  return text;
}

/**
 * Generates grounded welfare guidance text via Gemini with one automatic retry.
 * @param prompt Complete system-framed prompt.
 * @returns Trimmed non-empty plain-text response.
 */
export async function produceText(prompt: string): Promise<string> {
  if (config.GEMINI_API_KEY.trim().length === 0) {
    appLog.warn('GEMINI_API_KEY is not configured; returning degraded 502 fallback');
    throw ServiceFault.geminiUnavailable(
      'The AI welfare guide is temporarily unavailable. Please review the verified scheme links below.',
    );
  }

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    try {
      return await callModelOnce(prompt);
    } catch (error) {
      appLog.warn({ attempt, err: error }, 'Gemini request attempt failed');
      if (attempt === 2) {
        throw ServiceFault.geminiUnavailable(
          'The AI welfare guide is temporarily unavailable. Please review the verified scheme links below.',
        );
      }
    }
  }
  throw ServiceFault.geminiUnavailable('The AI welfare guide is temporarily unavailable.');
}
