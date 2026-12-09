// Strict Zod request validation schemas for welfare discovery and eligibility routes.

import { z } from 'zod';
import { MAX_SEARCH_QUERY_LENGTH } from '../../config/constants.js';

/** Zod schema for supported welfare categories. */
export const welfareCategorySchema = z.enum([
  'education',
  'healthcare',
  'financial',
  'housing',
  'documentation',
  'wellbeing',
]);

/** Zod schema for resource hub categories. */
export const resourceCategorySchema = z.enum([
  'healthcare',
  'education',
  'documentation',
  'wellbeing',
]);

/** Zod schema for non-identifying beneficiary group options. */
export const beneficiaryGroupSchema = z.enum([
  'serving_family',
  'veteran_family',
  'veer_nari',
  'dependent_child',
]);

/** Zod schema for GET /api/welfare/schemes query parameters. */
export const schemeFilterQuerySchema = z
  .object({
    category: welfareCategorySchema.optional(),
    beneficiary: beneficiaryGroupSchema.optional(),
    q: z.string().trim().max(MAX_SEARCH_QUERY_LENGTH).optional(),
  })
  .strict();

/** Zod schema for GET /api/welfare/resources query parameters. */
export const resourceFilterQuerySchema = z
  .object({
    category: resourceCategorySchema.optional(),
    q: z.string().trim().max(MAX_SEARCH_QUERY_LENGTH).optional(),
  })
  .strict();

/** Zod schema for POST /api/welfare/eligibility request payload. */
export const eligibilityInputSchema = z
  .object({
    beneficiary: beneficiaryGroupSchema,
    educationStage: z.enum(['none', 'school', 'undergraduate', 'postgraduate_professional']),
    incomeBracket: z.enum(['below_threshold', 'middle', 'any']),
    needsMedicalSupport: z.boolean(),
  })
  .strict();

/** Parsed query type for scheme filters. */
export type SchemeFilterQuery = z.infer<typeof schemeFilterQuerySchema>;

/** Parsed query type for resource filters. */
export type ResourceFilterQuery = z.infer<typeof resourceFilterQuerySchema>;
