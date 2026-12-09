// Strict Zod validation schema for AI welfare assistant queries.

import { z } from 'zod';
import { MAX_QUESTION_LENGTH } from '../../config/constants.js';
import { beneficiaryGroupSchema } from '../welfare/schemas.js';

/** Zod schema for supported languages across UI and Gemini responses. */
export const supportedLanguageSchema = z.enum(['en', 'hi', 'ta', 'te', 'mr']);

/** Zod schema for POST /api/assistant/ask payload. */
export const guideQuerySchema = z
  .object({
    question: z
      .string()
      .trim()
      .min(1, 'Please enter a civilian welfare question.')
      .max(
        MAX_QUESTION_LENGTH,
        `Question must be at most ${String(MAX_QUESTION_LENGTH)} characters.`,
      ),
    language: supportedLanguageSchema.default('en'),
    beneficiary: beneficiaryGroupSchema.optional(),
  })
  .strict();
