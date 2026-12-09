# Architecture Decision Records (ADRs)

## ADR-001: Unified Express + SPA Container Deployment

- **Decision:** Serve the compiled Vite React SPA (`client/dist`) directly from the Express 5 server (`server/dist`) on port `8080` in production (`Dockerfile`), while keeping `client` and `server` decoupled via `/api/*` in development.
- **Rationale:** Eliminates cross-origin cookie/CORS complexity in production, ensures single-container portability (Cloud Run / Docker), and enforces consistent Helmet CSP headers across both API and HTML responses.

## ADR-002: Curated Typed Welfare Catalog Over External Database

- **Decision:** Store verified welfare schemes, scholarships, healthcare resources, and document procedures in version-controlled TypeScript modules (`server/src/features/welfare/data/*.ts`) with `Map`-indexed O(1) lookups.
- **Rationale:** Civilian defense welfare schemes are authoritative reference data rather than user-generated state. Eliminating an external database removes cold-start latency, infrastructure failure modes, and server-side PII storage risk while keeping every `https://` official portal URL unit-tested.

## ADR-003: Environment Variable Injection & Fail-Fast Validation

- **Decision:** Validate all runtime environment variables via Zod (`parseConfig()` in `server/src/config/env.ts`) at startup.
- **Rationale:** Missing `GEMINI_API_KEY` or invalid ports fail immediately at process boot rather than surfacing obscure runtime failures during user traffic.

## ADR-004: Bounded FIFO In-Memory TTL Cache (`ExpiringStore`)

- **Decision:** Cache AI welfare responses in memory (`MAX_CACHED_ITEMS = 500`, `GUIDE_CACHE_DURATION_MS = 5 * 60_000`) keyed by `language:beneficiary:normalizedQuestion`.
- **Rationale:** Quick-action chips and repeated common family questions resolve instantaneously with zero redundant Gemini token cost, bounded strictly in memory via FIFO eviction.

## ADR-005: Dual-Layer Multilingual Support (`en`, `hi`, `ta`, `te`, `mr`)

- **Decision:** Combine a lightweight typed UI copy dictionary (`client/src/lib/i18n.ts`) for navigation, headings, CTAs, and disclaimers with explicit target-language instructions in Gemini prompts (`server/src/features/assistant/prompts.ts`).
- **Rationale:** Ensures `<html lang>`, shell chrome, safety notices, and AI responses all adapt immediately when a family selects their preferred language.

## ADR-006: Deterministic OPSEC Guardrail & Deterministic Citations

- **Decision:** Screen queries deterministically in `opsec-guard.ts` before AI invocation, and attach verified `CitationItem[]` directly from deterministic retrieval (`retrieval.ts`) instead of letting Gemini output URLs.
- **Rationale:** Prevents accidental processing/logging of deployment, coordinate, or ID data and guarantees 100% authentic `https://` official portal links with zero hallucinated URLs.
