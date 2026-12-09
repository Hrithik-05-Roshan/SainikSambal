// Shared TypeScript contracts mirroring server REST payloads.

/** Supported UI and AI assistant language codes. */
export type SupportedLanguage = 'en' | 'hi' | 'ta' | 'te' | 'mr';

/** Non-identifying civilian beneficiary categories. */
export type BeneficiaryGroup =
  'serving_family' | 'veteran_family' | 'veer_nari' | 'dependent_child';

/** Welfare categories across schemes. */
export type WelfareCategory =
  'education' | 'healthcare' | 'financial' | 'housing' | 'documentation' | 'wellbeing';

/** Resource hub categories. */
export type ResourceCategory = 'healthcare' | 'education' | 'documentation' | 'wellbeing';

/** Education stage options for eligibility evaluation. */
export type EducationStage = 'none' | 'school' | 'undergraduate' | 'postgraduate_professional';

/** Family annual income bracket options. */
export type IncomeBracket = 'below_threshold' | 'middle' | 'any';

/** Eligibility status classification. */
export type EligibilityStatus = 'eligible' | 'conditional' | 'not_eligible';

/** Verified HTTPS citation metadata returned by the assistant API. */
export interface CitationItem {
  id: string;
  title: string;
  authority: string;
  url: string;
}

/** Response from POST /api/assistant/ask. */
export interface GuideResponse {
  answer: string;
  language: SupportedLanguage;
  cached: boolean;
  citations: CitationItem[];
  matchedSchemes: { id: string; title: string }[];
  disclaimer: string;
}

/** Curated welfare scheme record from GET /api/welfare/schemes. */
export interface WelfareScheme {
  id: string;
  title: string;
  category: WelfareCategory;
  beneficiaries: BeneficiaryGroup[];
  authority: string;
  summary: string;
  requiredDocuments: string[];
  applicationSteps: string[];
  sourceTitle: string;
  sourceUrl: string;
}

/** Curated resource hub item from GET /api/welfare/resources. */
export interface WelfareResource {
  id: string;
  title: string;
  category: ResourceCategory;
  summary: string;
  accessSteps: string[];
  requiredDocuments: string[];
  helplineOrPortal: string;
  sourceTitle: string;
  sourceUrl: string;
}

/** Non-identifying civilian profile submitted to POST /api/welfare/eligibility. */
export interface EligibilityRequest {
  beneficiary: BeneficiaryGroup;
  educationStage: EducationStage;
  incomeBracket: IncomeBracket;
  needsMedicalSupport: boolean;
}

/** Deterministic eligibility evaluation result for one scheme. */
export interface EligibilityResult {
  schemeId: string;
  title: string;
  category: WelfareCategory;
  authority: string;
  status: EligibilityStatus;
  reasons: string[];
  requiredDocuments: string[];
  applicationSteps: string[];
  sourceTitle: string;
  sourceUrl: string;
}

/** Response from POST /api/welfare/eligibility. */
export interface EligibilityResponse {
  evaluatedAt: string;
  results: EligibilityResult[];
  consolidatedDocuments: string[];
}
