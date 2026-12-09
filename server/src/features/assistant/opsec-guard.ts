// Deterministic OPSEC and sensitive-PII screening before AI processing or logging.

/** Result of screening user text against operational-security and PII rules. */
export type SafetyScreenResult = { safe: true } | { safe: false; reason: string };

interface GuardRule {
  pattern: RegExp;
  reason: string;
}

const OPSEC_RULES: readonly GuardRule[] = [
  {
    pattern:
      /\b(?:deployment\s+(?:schedule|date|dates|location|locations|plan|orders?)|troop\s+movements?|convoy\s+routes?|unit\s+locations?|base\s+coordinates?|posting\s+coordinates?|airfield\s+status|secret\s+missions?|classified\s+(?:info|information|location|operation))\b/i,
    reason: 'operational_or_deployment_query',
  },
  {
    pattern: /\b\d{1,2}\.\d{3,}\s*[°]?\s*[ns]?\s*,\s*\d{1,3}\.\d{3,}\s*[°]?\s*[ew]?\b/i,
    reason: 'geographic_coordinates_detected',
  },
  {
    pattern: /\b\d{4}[\s-]?\d{4}[\s-]?\d{4}\b/,
    reason: 'aadhaar_like_identifier_detected',
  },
  {
    pattern:
      /\b(?:service|army|navy|air\s*force|regimental)\s*(?:no|number|id)\s*[:#-]?\s*[a-z0-9-]{5,}\b/i,
    reason: 'service_identifier_detected',
  },
];

/**
 * Screens user input deterministically for OPSEC hazards or sensitive identifiers.
 * @param text Trimmed user query string.
 * @returns Safety decision without mutating or storing raw input.
 */
export function screenQuerySafety(text: string): SafetyScreenResult {
  for (const rule of OPSEC_RULES) {
    if (rule.pattern.test(text)) {
      return { safe: false, reason: rule.reason };
    }
  }
  return { safe: true };
}
