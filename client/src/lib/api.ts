// Typed REST API client wrapper with uniform ServiceError mapping.

import type {
  BeneficiaryGroup,
  EligibilityRequest,
  EligibilityResponse,
  GuideResponse,
  ResourceCategory,
  SupportedLanguage,
  WelfareCategory,
  WelfareResource,
  WelfareScheme,
} from './api-types.ts';

/** Standardized client error encapsulating server fault code and status. */
export class ServiceError extends Error {
  /** HTTP status code returned by the API (or 0 on network failure). */
  public readonly status: number;

  /** Machine-readable API error code. */
  public readonly code: string;

  /**
   * Creates a typed ServiceError.
   * @param status HTTP status code.
   * @param code Machine-readable fault code.
   * @param message Human-readable error text.
   */
  public constructor(status: number, code: string, message: string) {
    super(message);
    this.name = 'ServiceError';
    this.status = status;
    this.code = code;
  }
}

interface ErrorEnvelope {
  error?: {
    code?: string;
    message?: string;
  };
}

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const headers = new Headers(init?.headers);
  if (!headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  let response: Response;
  try {
    response = await fetch(url, {
      ...init,
      headers,
    });
  } catch {
    throw new ServiceError(
      0,
      'NETWORK_ERROR',
      'Unable to reach the Sainik Sambal server. Check your connection and try again.',
    );
  }

  if (!response.ok) {
    let payload: ErrorEnvelope = {};
    try {
      payload = (await response.json()) as ErrorEnvelope;
    } catch {
      payload = {};
    }
    throw new ServiceError(
      response.status,
      payload.error?.code ?? 'REQUEST_FAILED',
      payload.error?.message ?? 'Request failed. Please try again.',
    );
  }

  return (await response.json()) as T;
}

/** Sends a question to the grounded AI welfare guide. */
export function queryWelfareGuide(params: {
  question: string;
  language: SupportedLanguage;
  beneficiary?: BeneficiaryGroup;
}): Promise<GuideResponse> {
  const body = params.beneficiary
    ? { question: params.question, language: params.language, beneficiary: params.beneficiary }
    : { question: params.question, language: params.language };

  return requestJson<GuideResponse>('/api/assistant/ask', {
    method: 'POST',
    body: JSON.stringify(body),
  });
}

/** Fetches curated welfare schemes matching optional filters. */
export function fetchSchemes(filters?: {
  category?: WelfareCategory;
  beneficiary?: BeneficiaryGroup;
  q?: string;
}): Promise<{ schemes: WelfareScheme[]; total: number }> {
  const search = new URLSearchParams();
  if (filters?.category) {
    search.set('category', filters.category);
  }
  if (filters?.beneficiary) {
    search.set('beneficiary', filters.beneficiary);
  }
  if (filters?.q && filters.q.trim().length > 0) {
    search.set('q', filters.q.trim());
  }
  const suffix = search.toString();
  return requestJson<{ schemes: WelfareScheme[]; total: number }>(
    suffix.length > 0 ? `/api/welfare/schemes?${suffix}` : '/api/welfare/schemes',
  );
}

/** Fetches curated healthcare, education, and documentation resources. */
export function fetchResources(filters?: {
  category?: ResourceCategory;
  q?: string;
}): Promise<{ resources: WelfareResource[]; total: number }> {
  const search = new URLSearchParams();
  if (filters?.category) {
    search.set('category', filters.category);
  }
  if (filters?.q && filters.q.trim().length > 0) {
    search.set('q', filters.q.trim());
  }
  const suffix = search.toString();
  return requestJson<{ resources: WelfareResource[]; total: number }>(
    suffix.length > 0 ? `/api/welfare/resources?${suffix}` : '/api/welfare/resources',
  );
}

/** Validates that an external citation/portal URL uses https:// before rendering. */
export function safeExternalUrl(rawUrl: string): string | null {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

/** Runs deterministic eligibility evaluation on the server. */
export function checkEligibility(profile: EligibilityRequest): Promise<EligibilityResponse> {
  return requestJson<EligibilityResponse>('/api/welfare/eligibility', {
    method: 'POST',
    body: JSON.stringify(profile),
  });
}
