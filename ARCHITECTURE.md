# Architecture

- **Frontend:** React + TypeScript + Vite. `src/App.tsx` owns the user workflow and browser-persisted draft workload list.
- **Catalogue:** `src/data/models.ts` stores the dated price snapshot and official source URL per model.
- **Cost engine:** `src/utils/costEngine.ts` is pure deterministic logic. It calculates current spend, routes to the cheapest model above the quality floor, then applies caching, batch and assumed committed-capacity savings sequentially to avoid double counting.
- **Backend:** Express API in `server/index.ts`. It validates payloads with Zod, rate-limits API requests, stores leads/reports in JSON files for local demonstration, and optionally sends confirmation mail through Resend.
- **AI intake:** server-side OpenAI-compatible chat completion call. Manual entry works without an API key. Daily call count and estimated per-call budget guard are stored locally; configure `LLM_DAILY_SPEND_CAP_USD` at or below $5.
- **Reports:** public UUID report endpoint strips lead details because lead data is stored separately. Reports currently persist in a local JSON file; public reports expose only workload and analysis fields. A generated SVG endpoint supplies a dynamic social preview; use a managed database before production deployment.

## Production hardening still required

Use Postgres/Supabase or another managed database, persistent disk or object storage, durable distributed rate limiting, a real IP-aware abuse strategy, verified sender domain for email, report expiry/deletion, consent/privacy notice, model-specific batch/cache terms, and a server-side provider price refresh/review process. The JSON store is a runnable take-home MVP, not a multi-instance production database.
