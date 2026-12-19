# TokenWise — AI Cost Optimizer

TokenWise helps teams estimate monthly LLM API spend and model potential savings from quality-aware routing, prompt caching, batch processing and committed capacity.

## Features

- Six providers: OpenAI, Anthropic, Google Gemini, Mistral, DeepSeek and Groq-hosted open-weight models.
- Add and remove workload lines; local browser persistence.
- Deterministic cost engine with sequential levers and no double-counting.
- Three model options per workload and a savings breakdown.
- Optional server-side AI intake with validated JSON and manual fallback.
- Backend endpoints for lead capture and public shareable reports.
- Unit tests and GitHub Actions CI.

## Run locally (Windows PowerShell)

1. Install Node.js LTS (Node 20 or 22 recommended).
2. Extract this ZIP and open the `tokenwise` folder in VS Code.
3. In the terminal, run `npm.cmd install`.
4. Copy `.env.example` to `.env`. Leave API keys blank to use manual mode.
5. Run `npm.cmd run dev`.
6. Open the Vite URL printed in the terminal (usually http://localhost:5173). The API runs on http://localhost:8787.
7. Run tests with `npm.cmd test` and production build with `npm.cmd run build`.

If port 5173 is already in use, stop the earlier Vite terminal with Ctrl+C. Do not start multiple Vite servers for the same folder.

## Optional AI intake

Add an OpenAI API key to `.env` as `OPENAI_API_KEY`. The server uses `OPENAI_MODEL` (default `gpt-6-luna`). Verify the model is available to your account; if not, set it to an available low-cost JSON-capable model. Never put the key in `src/` or commit `.env`. Without a key, manual entry remains fully functional.

## Backend storage and email

Leads and reports are saved to `server/data/*.json` locally. Optional Resend confirmation email requires `RESEND_API_KEY` and a verified sender in `LEAD_FROM_EMAIL`. For a real deployment, migrate JSON persistence to Supabase/Postgres and configure a durable rate limiter.

## Deployment outline

Build with `npm run build`, then start the Express server with `npm run server`. When a `dist/` folder exists, Express serves the frontend and API from the same origin, which simplifies a single Node-host deployment. Configure environment variables and persistent storage on the server, then test the public report in an incognito window. Do not claim production persistence from ephemeral server storage.

## Important assumptions

Pricing and tier data are snapshots, not live quotes. The 20% committed-capacity discount and 50% batch discount are assumptions where noted. Read `PRICING_SOURCES.md`, `MODEL_TIERS.md` and `ARCHITECTURE.md` before interpreting results.
