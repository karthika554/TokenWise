# Metrics plan

Track a small funnel and a small set of trust metrics. Do not add analytics until privacy disclosure and consent are clear.

## Activation
- Landing page sessions.
- Workload creation rate: sessions adding at least one workload / sessions.
- Analysis view rate: sessions with results / sessions.
- Median workload count per analysis.

## Sharing and lead quality
- Report creation rate.
- Share-link open rate (only if measured without invasive tracking).
- Lead form completion rate.
- Qualified review requests and call conversion.

## Product trust and outcomes
- Percentage of recommendations accepted after a customer evaluation.
- Difference between estimated and observed bill reduction for opt-in pilots.
- Price catalogue freshness: days since each source was reviewed.
- Invalid AI intake schema rate and manual fallback rate.

## Guardrails
- AI intake calls and estimated/provider-reported cost per day; hard cap below $5/day.
- Rate-limit rejections and abuse reports.
- Report/lead deletion requests and completion time.
- Mobile Lighthouse performance, accessibility and best-practice scores.

The MVP currently logs no third-party analytics. Instrumentation should be added only after defining retention, consent, and a privacy notice. Avoid collecting raw prompts, customer secrets or unnecessary identifiers.
