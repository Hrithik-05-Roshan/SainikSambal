// Pure deterministic eligibility evaluation and document checklist consolidation.

import type {
  EligibilityInput,
  EligibilityResult,
  EligibilityStatus,
  WelfareScheme,
} from './types.js';

const STATUS_RANK: Record<EligibilityStatus, number> = {
  eligible: 0,
  conditional: 1,
  not_eligible: 2,
};

interface ConstraintAssessment {
  blockedReason?: string;
  conditionalReasons: string[];
  matchedReasons: string[];
}

function assessEducationConstraint(
  scheme: WelfareScheme,
  profile: EligibilityInput,
): ConstraintAssessment {
  const allowedStages = scheme.eligibilityRules.educationStages;
  if (!allowedStages) {
    return { conditionalReasons: [], matchedReasons: [] };
  }
  if (allowedStages.includes(profile.educationStage)) {
    return {
      conditionalReasons: [],
      matchedReasons: [`Matches education stage (${profile.educationStage.replace('_', ' ')}).`],
    };
  }
  return {
    blockedReason: `Requires education stage: ${allowedStages.join(', ')}.`,
    conditionalReasons: [],
    matchedReasons: [],
  };
}

function assessIncomeAndMedical(
  scheme: WelfareScheme,
  profile: EligibilityInput,
): ConstraintAssessment {
  const conditionalReasons: string[] = [];
  const matchedReasons: string[] = [];

  if (scheme.eligibilityRules.requiresIncomeThreshold) {
    if (profile.incomeBracket === 'below_threshold') {
      matchedReasons.push('Meets civilian income threshold criteria.');
    } else {
      conditionalReasons.push(
        'Requires official income or non-pensioner verification by Zila Sainik Board.',
      );
    }
  }

  if (scheme.eligibilityRules.requiresMedicalNeed) {
    if (profile.needsMedicalSupport) {
      matchedReasons.push('Aligned with indicated medical support need.');
    } else {
      conditionalReasons.push(
        'Applies when seeking medical treatment, ECHS care, or mobility support.',
      );
    }
  }

  return { conditionalReasons, matchedReasons };
}

function buildResult(
  scheme: WelfareScheme,
  status: EligibilityStatus,
  reasons: string[],
): EligibilityResult {
  return {
    schemeId: scheme.id,
    title: scheme.title,
    category: scheme.category,
    authority: scheme.authority,
    status,
    reasons,
    requiredDocuments: [...scheme.requiredDocuments],
    applicationSteps: [...scheme.applicationSteps],
    sourceTitle: scheme.sourceTitle,
    sourceUrl: scheme.sourceUrl,
  };
}

/**
 * Evaluates deterministic eligibility for a single welfare scheme.
 * @param scheme Curated welfare scheme.
 * @param profile Non-identifying civilian family profile.
 * @returns Deterministic eligibility outcome with reasons and documents.
 */
export function evaluateSchemeEligibility(
  scheme: WelfareScheme,
  profile: EligibilityInput,
): EligibilityResult {
  if (!scheme.eligibilityRules.beneficiaries.includes(profile.beneficiary)) {
    return buildResult(scheme, 'not_eligible', [
      `Targeted to: ${scheme.eligibilityRules.beneficiaries.join(', ')}.`,
    ]);
  }

  const stageCheck = assessEducationConstraint(scheme, profile);
  if (stageCheck.blockedReason) {
    return buildResult(scheme, 'not_eligible', [stageCheck.blockedReason]);
  }

  const extraCheck = assessIncomeAndMedical(scheme, profile);
  const reasons = [
    'Beneficiary category matches scheme scope.',
    ...stageCheck.matchedReasons,
    ...extraCheck.matchedReasons,
    ...extraCheck.conditionalReasons,
    ...scheme.eligibilityRules.notes,
  ];

  const status: EligibilityStatus =
    extraCheck.conditionalReasons.length > 0 ? 'conditional' : 'eligible';
  return buildResult(scheme, status, reasons);
}

/**
 * Evaluates all curated schemes and sorts results: eligible, conditional, then not_eligible.
 * @param schemes Curated schemes collection.
 * @param profile Non-identifying civilian family profile.
 */
export function evaluateAllSchemes(
  schemes: readonly WelfareScheme[],
  profile: EligibilityInput,
): EligibilityResult[] {
  return schemes
    .map((scheme) => evaluateSchemeEligibility(scheme, profile))
    .sort((a, b) => STATUS_RANK[a.status] - STATUS_RANK[b.status]);
}

/**
 * Consolidates and deduplicates required documents across eligible and conditional schemes.
 * @param results Evaluated eligibility results.
 * @returns Deduplicated ordered list of document names.
 */
export function consolidateDocuments(results: readonly EligibilityResult[]): string[] {
  const seen = new Set<string>();
  const consolidated: string[] = [];

  for (const item of results) {
    if (item.status === 'not_eligible') {
      continue;
    }
    for (const doc of item.requiredDocuments) {
      if (!seen.has(doc)) {
        seen.add(doc);
        consolidated.push(doc);
      }
    }
  }

  return consolidated;
}
