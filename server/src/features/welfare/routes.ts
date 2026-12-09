// Express router for welfare schemes, resources, and deterministic eligibility endpoints.

import { Router } from 'express';
import { enforceBodySchema, enforceQuerySchema } from '../../middleware/validate.js';
import {
  eligibilityInputSchema,
  resourceFilterQuerySchema,
  schemeFilterQuerySchema,
  type ResourceFilterQuery,
  type SchemeFilterQuery,
} from './schemas.js';
import { assessFamilyEligibility, listWelfareResources, listWelfareSchemes } from './service.js';
import type { EligibilityInput } from './types.js';

/** Express router mounted at /api/welfare. */
export const welfareRouter = Router();

welfareRouter.get('/schemes', enforceQuerySchema(schemeFilterQuerySchema), (_req, res) => {
  const { query } = res.locals as { query: SchemeFilterQuery };
  res.json(listWelfareSchemes(query));
});

welfareRouter.get('/resources', enforceQuerySchema(resourceFilterQuerySchema), (_req, res) => {
  const { query } = res.locals as { query: ResourceFilterQuery };
  res.json(listWelfareResources(query));
});

welfareRouter.post('/eligibility', enforceBodySchema(eligibilityInputSchema), (req, res) => {
  const body = req.body as EligibilityInput;
  res.json(assessFamilyEligibility(body));
});
