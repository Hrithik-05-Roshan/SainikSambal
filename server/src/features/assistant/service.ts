// AI welfare assistant orchestration: OPSEC screening, TTL cache, retrieval, and Gemini.

import {
  GUIDE_CACHE_DURATION_MS,
  MAX_CACHED_ITEMS,
  MAX_GROUNDING_RECORDS,
  WELFARE_DISCLAIMER,
} from '../../config/constants.js';
import { ServiceFault } from '../../lib/app-error.js';
import { produceText } from '../../lib/gemini.js';
import { appLog } from '../../lib/logger.js';
import { ExpiringStore } from '../../lib/ttl-cache.js';
import { buildVerifiedCitations, rankRelevantWelfareItems } from '../welfare/retrieval.js';
import { screenQuerySafety } from './opsec-guard.js';
import { composeWelfarePrompt } from './prompts.js';
import type { GuideQueryInput, GuideResponse } from './types.js';

const guideCache = new ExpiringStore<GuideResponse>(GUIDE_CACHE_DURATION_MS, MAX_CACHED_ITEMS);

function buildCacheKey(input: GuideQueryInput): string {
  const role = input.beneficiary ?? 'all';
  return `${input.language}:${role}:${input.question.toLowerCase()}`;
}

/** Clears the in-memory AI welfare guide cache (primarily for testing). */
export function flushGuideCache(): void {
  guideCache.clear();
}

/**
 * Answers a civilian military-family welfare question using grounded Gemini inference.
 * @param input Validated query input.
 * @returns Grounded answer with deterministic official citations and disclaimer.
 */
export async function answerWelfareQuery(input: GuideQueryInput): Promise<GuideResponse> {
  const safety = screenQuerySafety(input.question);
  if (!safety.safe) {
    // Never log the raw blocked query text to avoid persisting sensitive data.
    appLog.warn({ code: 'OPSEC_BLOCKED', reason: safety.reason }, 'Blocked non-civilian query');
    throw ServiceFault.opsecBlocked(
      'Sainik Sambal only supports civilian family welfare queries. Please do not enter deployment details, unit locations, operational schedules, or personal service/Aadhaar numbers.',
    );
  }

  const cacheKey = buildCacheKey(input);
  const cached = guideCache.get(cacheKey);
  if (cached) {
    return { ...cached, cached: true };
  }

  const matches = rankRelevantWelfareItems(
    input.question,
    input.beneficiary,
    MAX_GROUNDING_RECORDS,
  );
  const citations = buildVerifiedCitations(matches);
  const matchedSchemes = matches.map((item) => ({ id: item.id, title: item.title }));
  const prompt = composeWelfarePrompt(input.question, input.language, input.beneficiary, matches);
  const answer = await produceText(prompt);

  const response: GuideResponse = {
    answer,
    language: input.language,
    cached: false,
    citations,
    matchedSchemes,
    disclaimer: WELFARE_DISCLAIMER,
  };

  guideCache.set(cacheKey, response);
  return response;
}
