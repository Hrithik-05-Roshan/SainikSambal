# Sainik Sambal — AI-Powered Support for Military Families

Sainik Sambal is a calm, high-contrast, multilingual civilian welfare platform for families of serving armed forces personnel, veterans (Ex-Servicemen / ESM), Veer Naris, and dependent students. It unifies curated government welfare schemes, deterministic eligibility checks, interactive document readiness checklists, healthcare/mental well-being resources, and grounded Gemini contextual guidance under strict operational-security (OPSEC) boundaries.

## Problem Statement & Solution Alignment

| ID     | Requirement                        | Solution Delivery                                                                                                                                           | Route / Module                               |
| ------ | ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **R1** | AI Contextual Welfare Assistance   | Grounded Gemini (`gemini-2.5-flash`) Q&A with top-5 curated record context and official HTTPS citations                                                     | `/assistant` (`POST /api/assistant/ask`)     |
| **R2** | Welfare Scheme Discovery           | Searchable and filterable catalog across education, healthcare, financial, housing, documentation, and well-being                                           | `/schemes` (`GET /api/welfare/schemes`)      |
| **R3** | Deterministic Eligibility Guidance | Pure rule engine evaluating non-identifying civilian profile inputs (`eligible`, `conditional`, `not_eligible`)                                             | `/schemes` (`POST /api/welfare/eligibility`) |
| **R4** | Educational Support                | Dedicated scholarship and quota guides (PMSS, KSB Education Grant, NSP, KV/Defence Pool concessions)                                                        | `/schemes` & `/resources`                    |
| **R5** | Healthcare & Well-Being            | ECHS polyclinic/referral guides, 24/7 Tele-MANAS (14416) counselling, and disability/mobility aid grants                                                    | `/resources` (`GET /api/welfare/resources`)  |
| **R6** | Document & Process Guidance        | Step-by-step application stages and local browser-only interactive Document Readiness Checklist                                                             | `/schemes` (`DocumentChecklist.tsx`)         |
| **R7** | Multilingual Support               | 5-language UI chrome (`en`, `hi`, `ta`, `te`, `mr`) + localized Gemini phrasing & `<html lang>` sync                                                        | Global shell & `/assistant`                  |
| **R8** | Centralized Verified Links         | Deterministic `https://`-only official portal citations (`ksb.gov.in`, `echs.gov.in`, `desw.gov.in`, `scholarships.gov.in`, `sparsh.defencepension.gov.in`) | All pages                                    |
| **R9** | OPSEC & Non-Advisory Guardrails    | Pre-AI deterministic screening blocking deployment, unit-location, coordinate, and service/Aadhaar ID inputs + persistent disclaimers                       | `opsec-guard.ts` & Global Footer             |

## Capabilities

- **12 Curated Welfare Schemes & 6 Resource Guides:** Verified records across financial assistance, scholarships, ECHS healthcare, housing, mental well-being, and documentation.
- **Deterministic Eligibility & Document Consolidation:** Evaluates civilian beneficiary category, education stage, income bracket, and medical support needs without storing PII.
- **OPSEC-First AI Orchestration:** Screens inputs before cache/Gemini calls, omits blocked queries from logs, caches grounded answers in a bounded FIFO TTL cache (`ExpiringStore`), and degrades cleanly to verified scheme links on upstream AI outages.

## Directory Organization

```text
sainik-sambal/
├── .github/workflows/ci.yml
├── docs/
│   ├── accessibility-results.md
│   ├── architecture.md
│   ├── decisions.md
│   └── traceability-matrix.md
├── scripts/preflight.sh
├── server/src/
│   ├── app.ts, index.ts
│   ├── config/ (constants.ts, env.ts)
│   ├── lib/ (app-error.ts, gemini.ts, logger.ts, ttl-cache.ts)
│   ├── middleware/ (error-handler.ts, rate-limit.ts, validate.ts)
│   └── features/
│       ├── welfare/ (catalog.ts, eligibility.ts, retrieval.ts, routes.ts, schemas.ts, service.ts, data/*.ts)
│       └── assistant/ (opsec-guard.ts, prompts.ts, routes.ts, schemas.ts, service.ts)
└── client/src/
    ├── App.tsx, main.tsx, styles.css
    ├── components/ (AppLayout.tsx, ErrorBoundary.tsx, StatusMessage.tsx)
    ├── lib/ (api.ts, api-types.ts, contrast.ts, i18n.ts)
    └── features/ (home/, assistant/, schemes/, resources/)
```

## API Endpoints

| Method & Path                   | Purpose                                                              | Validation / Security                                                           |
| ------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------- |
| `GET /api/health`               | Readiness probe returning `{ status: "ok", version: "1.0.0" }`       | Ahead of rate limit                                                             |
| `GET /api/welfare/schemes`      | Filter schemes by `category`, `beneficiary`, and keyword `q`         | `generalThrottle`, `.strict()` Zod query                                        |
| `GET /api/welfare/resources`    | Filter healthcare/education/document resources by `category` and `q` | `generalThrottle`, `.strict()` Zod query                                        |
| `POST /api/welfare/eligibility` | Deterministic eligibility evaluation & document consolidation        | `generalThrottle`, `.strict()` Zod body                                         |
| `POST /api/assistant/ask`       | Multilingual grounded AI welfare response + verified citations       | `aiEndpointThrottle`, `.strict()` Zod body, `opsec-guard` (`400 OPSEC_BLOCKED`) |

## Engineering Environment

- **Runtime:** Node.js `>=22` (ESM `"type": "module"`)
- **Backend:** Express 5, TypeScript 5.8 (strict), Zod 4, `@google/genai`, Helmet 8, CORS, `express-rate-limit` 8, Compression, Pino 9
- **Frontend:** React 19, React Router DOM 7, Vite 7
- **Testing & Quality:** Vitest 3.2 (`@vitest/coverage-v8`), Supertest 7, Testing Library, `axe-core` 4.10, ESLint 9 (`--max-warnings=0`), Prettier 3.6

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Configure environment variables:** Copy `.env.example` to `.env` and set a valid `GEMINI_API_KEY`.
3. **Run development servers:**
   ```bash
   npm run dev:server
   npm run dev:client
   ```
4. **Run full verification suite:**
   ```bash
   npm run format:check
   npm run lint
   npm run typecheck
   npm run test:coverage
   npm run build
   ```

## Testing Verification

All tests ran after final code edits with V8 coverage thresholds (`>= 90%` across lines, branches, functions, statements) enforced:

- **Server (`server/`):** **12 test files, 52 passed (52)** — `98.72%` statements, `94.19%` branches, `100%` functions, `98.72%` lines.
- **Client (`client/`):** **11 test files, 24 passed (24)** — `99.02%` statements, `93.33%` branches, `100%` functions, `99.02%` lines.

## Security

See [SECURITY.md](file:///c:/Users/Administrator/OneDrive/Desktop/SainikSambal/SECURITY.md) for the complete threat model, OPSEC screening rules, Helmet CSP configuration, tiered rate limiting, and zero-PII storage posture. `npm audit --omit=dev --audit-level=high` reports `0` high/critical vulnerabilities.

## Performance

- **Client Production Build (`vite build`):** Route-level `React.lazy()` code splitting produces `index` (`232.85 kB` / `72.73 kB` gzip), `react-vendor` (`50.39 kB` / `17.79 kB` gzip), `SchemesPage` (`8.73 kB` / `3.07 kB` gzip), `AssistantPage` (`5.29 kB` / `2.03 kB` gzip), and `ResourcesPage` (`2.50 kB` / `1.09 kB` gzip).
- **Server Caching & Latency:** Bounded FIFO `ExpiringStore` (`500` items, `5m` TTL), `thinkingConfig: { thinkingBudget: 0 }`, `30s` timeout, and gzip compression.

## Accessibility

Automated `axe-core` audits report **0 violations** across all 4 routes (`/`, `/assistant`, `/schemes`, `/resources`), and programmatic WCAG contrast checks confirm all 9 `:root` token foreground/background pairs meet `>= 4.5:1` (including `--color-busy: #8f5200` at `6.22:1` against `#ffffff`). See [accessibility-results.md](file:///c:/Users/Administrator/OneDrive/Desktop/SainikSambal/docs/accessibility-results.md).

## Google Cloud / Gemini Integration

Configured for single-container deployment via [Dockerfile](file:///c:/Users/Administrator/OneDrive/Desktop/SainikSambal/Dockerfile) on port `8080`, formatting Pino logs with Cloud Logging `severity` fields and reading `GEMINI_API_KEY` from runtime environment/Secret Manager.

## Known Limitations

- Live AI responses on `/assistant` require a valid `GEMINI_API_KEY` at runtime; when unavailable, the API returns sanitized `502 GEMINI_UNAVAILABLE` and the client surfaces verified matching schemes from `/api/welfare/schemes`.
- Accessibility checks are automated via `axe-core` in JSDOM; manual testing with screen readers across Indic scripts is recommended prior to public launch.

## License

[MIT](file:///c:/Users/Administrator/OneDrive/Desktop/SainikSambal/LICENSE)
