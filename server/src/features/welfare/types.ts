// Domain types for curated welfare schemes, resources, eligibility, and citations.

/** Supported welfare categories across schemes and resources. */
export type WelfareCategory =
  'education' | 'healthcare' | 'financial' | 'housing' | 'documentation' | 'wellbeing';

/** Resource directory categories. */
export type ResourceCategory = 'healthcare' | 'education' | 'documentation' | 'wellbeing';

/** Non-identifying civilian beneficiary categories. */
export type BeneficiaryGroup =
  'serving_family' | 'veteran_family' | 'veer_nari' | 'dependent_child';

/** Education stage options used in deterministic eligibility evaluation. */
export type EducationStage = 'none' | 'school' | 'undergraduate' | 'postgraduate_professional';

/** Family annual income bracket options for threshold-linked schemes. */
export type IncomeBracket = 'below_threshold' | 'middle' | 'any';

/** Deterministic eligibility rule metadata attached to a welfare scheme. */
export interface EligibilityRules {
  beneficiaries: BeneficiaryGroup[];
  educationStages?: EducationStage[];
  requiresIncomeThreshold?: boolean;
  requiresMedicalNeed?: boolean;
  notes: string[];
}

/** Curated civilian military-family welfare scheme record. */
export interface WelfareScheme {
  id: string;
  title: string;
  category: WelfareCategory;
  beneficiaries: BeneficiaryGroup[];
  authority: string;
  summary: string;
  eligibilityRules: EligibilityRules;
  requiredDocuments: string[];
  applicationSteps: string[];
  sourceTitle: string;
  sourceUrl: string;
}

/** Curated healthcare, education, or documentation resource item. */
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

/** Non-identifying civilian input profile for deterministic eligibility evaluation. */
export interface EligibilityInput {
  beneficiary: BeneficiaryGroup;
  educationStage: EducationStage;
  incomeBracket: IncomeBracket;
  needsMedicalSupport: boolean;
}

/** Eligibility status outcome returned per scheme. */
export type EligibilityStatus = 'eligible' | 'conditional' | 'not_eligible';

/** Deterministic eligibility evaluation result for one welfare scheme. */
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

/** Verified citation item attached deterministically to AI responses. */
export interface CitationItem {
  id: string;
  title: string;
  authority: string;
  url: string;
}
