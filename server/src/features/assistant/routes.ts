// Express router for the AI welfare assistant endpoint.

import { Router } from 'express';
import { aiEndpointThrottle } from '../../middleware/rate-limit.js';
import { enforceBodySchema } from '../../middleware/validate.js';
import { guideQuerySchema } from './schemas.js';
import { answerWelfareQuery } from './service.js';
import type { GuideQueryInput } from './types.js';

/** Express router mounted at /api/assistant. */
export const assistantRouter = Router();

assistantRouter.post(
  '/ask',
  aiEndpointThrottle,
  enforceBodySchema(guideQuerySchema),
  async (req, res, next) => {
    try {
      const body = req.body as GuideQueryInput;
      const result = await answerWelfareQuery(body);
      res.json(result);
    } catch (error) {
      next(error);
    }
  },
);
