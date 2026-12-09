# Sainik Sambal System Architecture

## Layer Rules & Dependency Direction

1. **HTTP Boundary (`server/src/app.ts`, `server/src/middleware/`):** Applies `helmet`, `cors`, `compression`, `express.json(100kb)`, `generalThrottle`, and centralized `globalErrorHandler`. Only `globalErrorHandler` formats HTTP error envelopes (`{ error: { code, message } }`).
2. **Route Handlers (`server/src/features/*/routes.ts`):** Apply `enforceBodySchema` / `enforceQuerySchema` and `aiEndpointThrottle`, extract typed inputs, and delegate to service functions. Zero business logic inside routes.
3. **Pure Domain Layer (`eligibility.ts`, `retrieval.ts`, `opsec-guard.ts`, `prompts.ts`):** Stateless, I/O-free TypeScript functions tested directly without HTTP or AI mocks.
4. **Curated Data Layer (`server/src/features/welfare/data/*.ts`):** Strongly typed arrays of verified welfare schemes and resources, indexed via `catalog.ts`.
5. **Infrastructure (`server/src/lib/`):** `ServiceFault` error model, Pino logger (`severity` formatter), bounded FIFO `ExpiringStore`, and `@google/genai` `produceText` client (`thinkingBudget: 0`, `30s` timeout, 1 retry).
6. **Client SPA (`client/src/`):** Typed `fetch` wrapper (`lib/api.ts`), 5-locale UI dictionary (`lib/i18n.ts`), lazy-loaded feature pages (`/assistant`, `/schemes`, `/resources`), and local-only state hooks (`useAssistant`, `useSchemes`, `useResources`).

## AI Grounding & Resilient Fallback Data Flow

```mermaid
flowchart LR
  User["Military Family User"] -->|Query + Locale + Context| Client["React 19 SPA"]
  Client -->|POST /api/assistant/ask| API["Express 5 API"]
  API -->|1. OPSEC/PII Check| Guard["opsec-guard.ts"]
  Guard -->|Safe| Cache["ExpiringStore TTL Cache"]
  Cache -->|Miss| Retrieval["retrieval.ts (Top 5 Matches + HTTPS Citations)"]
  Retrieval -->|System-Framed Context| Gemini["Gemini 2.5 Flash (@google/genai)"]
  Gemini -->|502 Unavailable| Fallback["Client fetches /api/welfare/schemes Fallback"]
```
