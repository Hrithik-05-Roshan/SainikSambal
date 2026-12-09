// Unified read-only catalog exports and O(1) lookup maps for welfare data.

import { DOCUMENTATION_SCHEMES, EDUCATION_AND_DOC_RESOURCES } from './data/documents.js';
import { EDUCATION_SCHEMES } from './data/education.js';
import { HEALTHCARE_RESOURCES, HEALTHCARE_SCHEMES } from './data/healthcare.js';
import { CORE_WELFARE_SCHEMES } from './data/schemes.js';
import type { WelfareResource, WelfareScheme } from './types.js';

/** Complete curated list of verified military-family welfare schemes. */
export const ALL_SCHEMES: readonly WelfareScheme[] = [
  ...CORE_WELFARE_SCHEMES,
  ...EDUCATION_SCHEMES,
  ...HEALTHCARE_SCHEMES,
  ...DOCUMENTATION_SCHEMES,
];

/** Complete curated list of healthcare, education, and documentation resources. */
export const ALL_RESOURCES: readonly WelfareResource[] = [
  ...HEALTHCARE_RESOURCES,
  ...EDUCATION_AND_DOC_RESOURCES,
];

/** Pre-indexed O(1) lookup map of schemes by scheme ID. */
export const SCHEME_BY_ID: ReadonlyMap<string, WelfareScheme> = new Map(
  ALL_SCHEMES.map((scheme) => [scheme.id, scheme]),
);
