// Service layer for welfare scheme discovery, resource hub queries, and eligibility.

import { ALL_RESOURCES, ALL_SCHEMES } from './catalog.js';
import { consolidateDocuments, evaluateAllSchemes } from './eligibility.js';
import type { ResourceFilterQuery, SchemeFilterQuery } from './schemas.js';
import type {
  EligibilityInput,
  EligibilityResult,
  WelfareResource,
  WelfareScheme,
} from './types.js';

function matchesSearchText(text: string, query?: string): boolean {
  if (!query || query.length === 0) {
    return true;
  }
  return text.toLowerCase().includes(query.toLowerCase());
}

/**
 * Filters curated welfare schemes by category, beneficiary group, and keyword.
 * @param filter Validated filter parameters.
 */
export function listWelfareSchemes(filter: SchemeFilterQuery): {
  schemes: WelfareScheme[];
  total: number;
} {
  const schemes = ALL_SCHEMES.filter((scheme) => {
    if (filter.category && scheme.category !== filter.category) {
      return false;
    }
    if (filter.beneficiary && !scheme.beneficiaries.includes(filter.beneficiary)) {
      return false;
    }
    const searchable = `${scheme.title} ${scheme.summary} ${scheme.authority} ${scheme.requiredDocuments.join(' ')}`;
    return matchesSearchText(searchable, filter.q);
  });

  return { schemes, total: schemes.length };
}

/**
 * Filters curated healthcare, education, and documentation resources.
 * @param filter Validated filter parameters.
 */
export function listWelfareResources(filter: ResourceFilterQuery): {
  resources: WelfareResource[];
  total: number;
} {
  const resources = ALL_RESOURCES.filter((resource) => {
    if (filter.category && resource.category !== filter.category) {
      return false;
    }
    const searchable = `${resource.title} ${resource.summary} ${resource.helplineOrPortal} ${resource.requiredDocuments.join(' ')}`;
    return matchesSearchText(searchable, filter.q);
  });

  return { resources, total: resources.length };
}

/**
 * Runs deterministic eligibility evaluation and consolidates required documents.
 * @param profile Non-identifying civilian profile.
 */
export function assessFamilyEligibility(profile: EligibilityInput): {
  evaluatedAt: string;
  results: EligibilityResult[];
  consolidatedDocuments: string[];
} {
  const results = evaluateAllSchemes(ALL_SCHEMES, profile);
  const consolidatedDocuments = consolidateDocuments(results);

  return {
    evaluatedAt: new Date().toISOString(),
    results,
    consolidatedDocuments,
  };
}
