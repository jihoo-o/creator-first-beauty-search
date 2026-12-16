# Firecrawl submission package

## One-line description

Creator-first beauty search skill that uses Firecrawl to trace global and Korean beauty keywords from creator language to real products, then verifies Olive Young availability, reviews, and evidence before ranking recommendations.

## What the repo demonstrates

- `SKILL.md`: reusable agent instructions and evidence rules
- `prompts/copy-paste-prompt.md`: one-message onboarding for GPT/Claude/Codex users
- `docs/ENGINE.md`: Firecrawl → extraction → Olive Young verification → ranking architecture
- `data/seed-test-cases.json`: strict test-case shape for evidence-backed results
- `app/server.mjs`: local live Firecrawl search adapter
- `app/index.html`: local search-flow prototype and history UI

## Local run

```bash
FIRECRAWL_API_KEY=fc-... node app/server.mjs
```

Open `http://127.0.0.1:4173` and search any keyword. The server never falls back to hardcoded results when the Firecrawl key is missing.

## Suggested first demo

Use `clean girl makeup` as the first query. Search global creator signals first, extract products and wording, then show which candidates can be verified on Olive Young Korea.

## Submission note

The public repository is the reproducible artifact. A reviewer should be able to read the architecture, copy the prompt, run the local adapter, and inspect the three example queries without receiving credentials.
