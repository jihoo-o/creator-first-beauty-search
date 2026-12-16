# English Query Engine

## Purpose

The English engine handles global beauty language such as `clean girl makeup`, `no-makeup makeup`, and `dewy natural base` without translating away the creator vocabulary that makes the query useful.

## Routing

```text
English query
  → preserve the original phrase
  → discover recent global creator signals
  → extract products, shades, finishes, and usage language
  → normalize product names and Korean retail aliases
  → verify candidates on Olive Young Korea
  → return global evidence plus Korea-specific purchase status
```

## Query expansion

For an English query, search the original phrase first, then expand only when needed:

```text
clean girl makeup
clean girl aesthetic makeup
no makeup makeup
clean makeup routine
dewy natural base
skin-like makeup base
```

The original English phrase remains the canonical query. Expanded phrases are discovery variants, not separate user intents.

## Source priority

1. Recent creator videos and short-form posts with visible product use
2. Creator captions, descriptions, product lists, and pinned comments
3. Community comparisons and repeated product mentions
4. Editorial trend explainers and brand pages
5. Retail pages for final verification only

For makeup queries, prefer recent content and record publication date, view count, creator, platform, and whether the content is sponsored.

## Product normalization

Map global product names to Korean retail candidates only after extraction:

```json
{
  "original_query": "clean girl makeup",
  "creator_language": ["skin-like base", "soft flush", "clear gloss"],
  "extracted_products": [
    {
      "original_name": "creator product name",
      "brand": "brand",
      "shade": "shade or null",
      "retail_aliases_kr": ["한국 판매명 후보"],
      "evidence_grade": "creator_use"
    }
  ],
  "oliveyoung_verification": []
}
```

Do not infer a Korean product from a visual resemblance alone. If an exact Olive Young match is unavailable, return `same_line`, `similar_alternative`, or `unverified` with the missing evidence stated explicitly.

## Output contract

English-query responses must include:

1. One-line interpretation of the global trend
2. Recent creator and community signals
3. Extracted products and shades
4. Olive Young Korea verification: product, price, stock, review count, and URL
5. Ranked recommendations with separate evidence and purchase-confidence scores
6. Missing or contradictory evidence
7. Collection time and source URLs

The engine may answer in Korean when the user speaks Korean, but it must preserve original English trend terms and source titles.
