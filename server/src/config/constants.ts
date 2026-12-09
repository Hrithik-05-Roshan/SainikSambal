// Central tunable constants for server limits, caching, and AI configuration.

/** Default HTTP server port when PORT is not provided. */
export const DEFAULT_PORT = 8080;

/** Default Gemini model used for grounded welfare guidance. */
export const DEFAULT_GEMINI_MODEL = 'gemini-2.5-flash';

/** Maximum JSON request body size accepted by Express. */
export const JSON_BODY_LIMIT = '100kb';

/** Maximum character length for AI assistant user questions. */
export const MAX_QUESTION_LENGTH = 500;

/** Maximum character length for catalog search queries. */
export const MAX_SEARCH_QUERY_LENGTH = 100;

/** Maximum output tokens requested from Gemini. */
export const GEMINI_MAX_OUTPUT_TOKENS = 1024;

/** Timeout in milliseconds for upstream Gemini API calls. */
export const GEMINI_TIMEOUT_MS = 30_000;

/** TTL duration in milliseconds for cached AI welfare responses (5 minutes). */
export const GUIDE_CACHE_DURATION_MS = 5 * 60_000;

/** Maximum number of entries retained in the bounded AI response cache. */
export const MAX_CACHED_ITEMS = 500;

/** Maximum number of grounded welfare records injected into a Gemini prompt. */
export const MAX_GROUNDING_RECORDS = 5;

/** General API rate-limit window in milliseconds (15 minutes). */
export const GENERAL_RATE_WINDOW_MS = 15 * 60_000;

/** General API requests allowed per IP per window. */
export const GENERAL_RATE_LIMIT = 300;

/** AI assistant rate-limit window in milliseconds (60 seconds). */
export const AI_RATE_WINDOW_MS = 60_000;

/** AI assistant requests allowed per IP per window. */
export const AI_RATE_LIMIT = 15;

/** Static asset cache duration in milliseconds (365 days). */
export const STATIC_ASSET_MAX_AGE_MS = 365 * 24 * 60 * 60_000;

/** Official safety disclaimer included on every AI welfare response. */
export const WELFARE_DISCLAIMER =
  'Sainik Sambal provides informational civilian family welfare guidance only. It does not replace official defense authorities, Kendriya Sainik Board, Zila Sainik Boards, or provide legal, financial, or medical advice.';
