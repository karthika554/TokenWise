# Pricing sources

**Snapshot date: 19 December 2026. Currency: USD per 1 million tokens.** These are starter snapshot values for an educational estimator, not a quote. Verify each provider page before using the result for a purchasing decision. Context length, region, modalities, reasoning tokens, cache writes, and contract terms can change rates.

| Provider | Official source | Notes |
|---|---|---|
| OpenAI | https://developers.openai.com/api/docs/pricing | GPT-6.3 Astra, GPT-6.1 Sol, GPT-6 Luna snapshot values; standard short-context text rates. |
| Anthropic | https://platform.claude.com/docs/en/about-claude/pricing | Claude Fable 5.2, Sonnet 5.5, Haiku 5.5; check context tier and cache rules. |
| Google Gemini | https://ai.google.dev/gemini-api/docs/pricing | Gemini 4 Carbon, 3.8 Flash and 3.1 Flash-Lite. Some published prices are time-limited; recheck effective date. |
| Mistral | https://docs.mistral.ai/getting-started/models/ | Large 4, Mistral 5 Flash and Ministral 3 3B. |
| DeepSeek | https://api-docs.deepseek.com/quick_start/pricing | V4 Pro, V4.1 Flash and DeepSeek Chat. Peak/off-peak differences may apply. |
| Groq | https://console.groq.com/docs/models | Hosted open-weight GPT OSS and Llama. Check whether model is production/preview and current rate limits. |

The code's `src/data/models.ts` is the single editable catalogue. Every row stores the official pricing/model URL. Price inputs are per million input/output tokens. The app estimates caching using provider cached-input rates where known and otherwise a conservative 10% of standard input as an explicit approximation. Batch discount is assumed at 50% only where the provider offers a compatible batch program; this is a simplifying assumption and should be checked model-by-model. Do not interpret the catalogue as guaranteed live pricing.
