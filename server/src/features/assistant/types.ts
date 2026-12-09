// Types for the multilingual grounded AI welfare assistant feature.

import type { BeneficiaryGroup, CitationItem } from '../welfare/types.js';

/** Supported UI and AI response languages. */
export type SupportedLanguage = 'en' | 'hi' | 'ta' | 'te' | 'mr';

/** Request payload accepted by POST /api/assistant/ask. */
export interface GuideQueryInput {
  question: string;
  language: SupportedLanguage;
  beneficiary?: BeneficiaryGroup | undefined;
}

/** Grounded AI assistant response returned to clients. */
export interface GuideResponse {
  answer: string;
  language: SupportedLanguage;
  cached: boolean;
  citations: CitationItem[];
  matchedSchemes: { id: string; title: string }[];
  disclaimer: string;
}
