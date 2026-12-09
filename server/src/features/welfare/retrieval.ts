// Pure deterministic keyword ranking and verified source citation extraction.

import { ALL_RESOURCES, ALL_SCHEMES } from './catalog.js';
import type { BeneficiaryGroup, CitationItem, WelfareResource, WelfareScheme } from './types.js';

const STOPWORDS = new Set([
  'the',
  'and',
  'for',
  'with',
  'what',
  'how',
  'are',
  'can',
  'who',
  'from',
  'that',
  'this',
  'about',
  'help',
  'scheme',
  'schemes',
]);

const NON_WORD_REGEX = /[^a-z0-9\s]+/g;
const WHITESPACE_REGEX = /\s+/;

/** Unified grounded welfare item passed to prompt construction and citations. */
export interface GroundedWelfareMatch {
  id: string;
  title: string;
  authority: string;
  category: string;
  summary: string;
  requiredDocuments: string[];
  steps: string[];
  sourceTitle: string;
  sourceUrl: string;
  score: number;
}

/**
 * Tokenizes a search or user query into normalized meaningful terms.
 * @param text Raw query string.
 */
export function tokenizeQuery(text: string): string[] {
  return text
    .toLowerCase()
    .replace(NON_WORD_REGEX, ' ')
    .split(WHITESPACE_REGEX)
    .filter((token) => token.length >= 2 && !STOPWORDS.has(token));
}

function scoreTextMatch(tokens: readonly string[], haystack: string, weight: number): number {
  const lower = haystack.toLowerCase();
  let score = 0;
  for (const token of tokens) {
    if (lower.includes(token)) {
      score += weight;
    }
  }
  return score;
}

function scoreScheme(
  scheme: WelfareScheme,
  tokens: readonly string[],
  beneficiary?: BeneficiaryGroup,
): GroundedWelfareMatch {
  let score = 0;
  score += scoreTextMatch(tokens, scheme.title, 4);
  score += scoreTextMatch(tokens, scheme.category, 3);
  score += scoreTextMatch(tokens, scheme.summary, 2);
  score += scoreTextMatch(tokens, scheme.requiredDocuments.join(' '), 1);
  score += scoreTextMatch(tokens, scheme.applicationSteps.join(' '), 1);
  if (beneficiary && scheme.beneficiaries.includes(beneficiary)) {
    score += 3;
  }

  return {
    id: scheme.id,
    title: scheme.title,
    authority: scheme.authority,
    category: scheme.category,
    summary: scheme.summary,
    requiredDocuments: [...scheme.requiredDocuments],
    steps: [...scheme.applicationSteps],
    sourceTitle: scheme.sourceTitle,
    sourceUrl: scheme.sourceUrl,
    score,
  };
}

function scoreResource(resource: WelfareResource, tokens: readonly string[]): GroundedWelfareMatch {
  let score = 0;
  score += scoreTextMatch(tokens, resource.title, 4);
  score += scoreTextMatch(tokens, resource.category, 3);
  score += scoreTextMatch(tokens, resource.summary, 2);
  score += scoreTextMatch(tokens, resource.requiredDocuments.join(' '), 1);
  score += scoreTextMatch(tokens, resource.accessSteps.join(' '), 1);

  return {
    id: resource.id,
    title: resource.title,
    authority: resource.sourceTitle,
    category: resource.category,
    summary: resource.summary,
    requiredDocuments: [...resource.requiredDocuments],
    steps: [...resource.accessSteps],
    sourceTitle: resource.sourceTitle,
    sourceUrl: resource.sourceUrl,
    score,
  };
}

/**
 * Ranks top relevant schemes and resources deterministically for prompt grounding.
 * @param query User question or search string.
 * @param beneficiary Optional beneficiary group boost.
 * @param limit Maximum items to return.
 */
export function rankRelevantWelfareItems(
  query: string,
  beneficiary?: BeneficiaryGroup,
  limit = 5,
): GroundedWelfareMatch[] {
  const tokens = tokenizeQuery(query);
  const scored: GroundedWelfareMatch[] = [
    ...ALL_SCHEMES.map((scheme) => scoreScheme(scheme, tokens, beneficiary)),
    ...ALL_RESOURCES.map((resource) => scoreResource(resource, tokens)),
  ];

  const positive = scored.filter((item) => item.score > 0);
  const pool = positive.length > 0 ? positive : scored;

  return pool.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, limit);
}

/**
 * Extracts deterministic verified HTTPS citations from ranked matches.
 * @param matches Ranked welfare matches.
 */
export function buildVerifiedCitations(matches: readonly GroundedWelfareMatch[]): CitationItem[] {
  const seenUrls = new Set<string>();
  const citations: CitationItem[] = [];

  for (const item of matches) {
    if (!item.sourceUrl.startsWith('https://') || seenUrls.has(item.sourceUrl)) {
      continue;
    }
    seenUrls.add(item.sourceUrl);
    citations.push({
      id: item.id,
      title: item.sourceTitle,
      authority: item.authority,
      url: item.sourceUrl,
    });
  }

  return citations;
}
