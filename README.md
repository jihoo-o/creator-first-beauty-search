# Creator-First Beauty Search

A Firecrawl-powered agent skill that traces beauty language from creators and communities to real products, then verifies availability, reviews, and evidence on Olive Young Korea.

## Why this exists

Beauty trends often begin as informal phrases rather than product names: `clean girl makeup`, `토끼혀립`, `샤넬 저렴이`, or `피부표현`. This project starts with the language people actually use, discovers creator and community signals, extracts products, and only then checks whether the candidates can be purchased on Olive Young.

## Pipeline

```text
user query
  → intent and language detection
  → Firecrawl creator/community discovery
  → wording, creator, product, and shade extraction
  → evidence grading and freshness ranking
  → Olive Young product, price, stock, and review verification
  → ranked recommendations with source URLs
```

The engine supports both Korean and English queries. English trend terms are preserved during discovery and mapped to Korean product searches only during the retail verification stage.

## Repository map

- [SKILL.md](SKILL.md): reusable agent instructions, evidence rules, ranking, and safety boundaries
- [docs/ENGLISH_ENGINE.md](docs/ENGLISH_ENGINE.md): English-query routing and global-to-Korea verification
- [docs/ENGINE.md](docs/ENGINE.md): self-augmenting evidence pipeline
- [docs/CREATOR_DISCOVERY.md](docs/CREATOR_DISCOVERY.md): creator and community discovery rules
- [docs/QUERY_PLAYBOOK.md](docs/QUERY_PLAYBOOK.md): query-specific execution patterns
- [docs/SUBMISSION.md](docs/SUBMISSION.md): Firecrawl submission package
- [prompts/copy-paste-prompt.md](prompts/copy-paste-prompt.md): Korean copy-paste starter prompt
- [prompts/copy-paste-prompt.en.md](prompts/copy-paste-prompt.en.md): English copy-paste starter prompt
- [data/seed-test-cases.json](data/seed-test-cases.json): strict evidence-backed test-case schema
- [app/server.mjs](app/server.mjs): local live Firecrawl search adapter
- [app/index.html](app/index.html): local flow prototype and search history UI

## Quick start

The local adapter keeps the Firecrawl API key on the server and never exposes it in the browser.

```bash
FIRECRAWL_API_KEY=fc-... node app/server.mjs
```

Open `http://127.0.0.1:4173` and enter any Korean or English beauty query. If the key is missing, the app shows a connection error instead of falling back to hardcoded search results.

## Example queries

- `clean girl makeup`
- `natural skin-like base for combination skin`
- `토끼혀립`
- `샤넬 저렴이`
- `피부표현`

## Evidence model

The engine keeps these relationships separate:

- `exact_match`: the referenced product and option are verified
- `same_line`: the product line is verified but the exact option is not
- `similar_alternative`: a creator or community directly describes the color, texture, or finish as similar
- `no_match`: a relevant candidate exists but could not be verified on Olive Young

Every recommendation should include source URLs, collection time, evidence grade, stock state, and the reason it ranked where it did.

## Safety and honesty

The engine does not turn search snippets into product facts, does not treat an Olive Young keyword miss as proof that a product is unavailable, and does not make medical claims about skin conditions. Sponsored content and uncertain product identification are labeled separately.
