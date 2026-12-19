# Model tier methodology

The catalogue uses three coarse capability tiers, not a universal benchmark ranking:

- **Tier 3 — Frontier:** highest-capability general-purpose models in each provider's current lineup. Suitable when the workload owner selects “Must stay frontier”.
- **Tier 2 — Mid-tier:** balanced capability/cost models for common production tasks. Eligible for “Good enough” and “Cheapest that works”.
- **Tier 1 — Small:** low-cost/small models for simple extraction, classification, summarisation and constrained chat. Eligible only when the user allows the cheapest model that works.

The tiers are deliberately conservative product assumptions, not a claim that models are equivalent. Before production use, validate task-specific quality with internal evals. Reference sources: provider model pages and model cards: https://platform.openai.com/docs/models ; https://docs.anthropic.com/en/docs/about-claude/models/overview ; https://ai.google.dev/gemini-api/docs/models ; https://docs.mistral.ai/getting-started/models/ ; https://api-docs.deepseek.com/ ; https://console.groq.com/docs/models . External benchmark context: https://lmarena.ai/ and https://artificialanalysis.ai/ . Benchmarks vary by task, prompt, version and date; do not treat a single leaderboard as a guarantee.

Routing constraint in the MVP: only models at or above the user-selected numeric tier floor are eligible. The cheapest eligible model is shown as the recommendation, with up to two alternatives. This is a transparent heuristic; it is not an automated quality guarantee.
