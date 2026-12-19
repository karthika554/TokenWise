# Tests

Run `npm.cmd test`. The suite covers:

1. Per-million token arithmetic.
2. Empty workload behavior.
3. Optimized spend never exceeds current spend.
4. Savings levers sum to the total savings (no double counting).
5. Frontier quality floor prevents routing to lower tiers.
6. Cheapest-tier selection respects tier floor.
7. Zero cache share yields zero caching savings.
8. Zero batch share yields zero batch savings.
9. 100% cache/batch does not create negative spend.
10. AI intake schema accepts valid structured output and rejects invalid enums/ranges.

Manual QA checklist: test each provider dropdown; add two workloads; refresh to verify local persistence; remove one; test zero and large token values; create a report and open its URL in incognito; test AI intake with no key and with a valid key; test invalid email; verify mobile layout at 375px; run production build.
