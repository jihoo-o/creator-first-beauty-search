# Creator-First Self-Augmenting Engine

## 원칙

검색 결과를 곧바로 추천 데이터로 승격하지 않는다. Firecrawl로 수집한 원문 증거를 먼저 저장하고, 제품·크리에이터·올리브영 검증이 모두 분리된 상태에서만 테스트셋에 추가한다.

```text
query
  → Firecrawl web search
  → creator/content extraction
  → entity relaxation when exact match fails
  → evidence validation
  → Olive Young product/review/stock verification
  → accepted test case
  → query/evidence index augmentation
```

## 메이크업 freshness gate

메이크업 쿼리는 최근 30일 콘텐츠를 우선한다. Firecrawl Alexandria의 YouTube 검색에서 `upload_date=month`, `sort=view_count`, `gl=KR`, `hl=ko`를 사용하고, 결과에는 `published_text`, `view_count_text`, `video_id`를 함께 저장한다.

제품 목록이 없는 급상승 영상은 트렌드 신호로만 저장한다. 올리브영 최종 추천에는 최근성뿐 아니라 실제 제품·쉐이드와 사용 근거가 확인된 후보만 승격한다.

## 엄격한 승격 조건

테스트 케이스는 다음 조건을 만족해야 한다.

- `source_url`이 존재하고 접근 가능한 원문이어야 함
- SNS/영상 콘텐츠에서 실제 사용·비교 문장이 확인되어야 함
- 제품명과 쉐이드가 가능한 한 구체적으로 식별되어야 함
- 올리브영 검증 결과는 `exact`, `same_line`, `out_of_stock`, `unverified` 중 하나로 기록
- 광고/협찬 여부를 별도 필드로 기록
- `confidence`와 `evidence_grade`를 반드시 부여

## 테스트 케이스 스키마

```json
{
  "id": "fc-2026-001",
  "query": "올리브영 백화점 대체품",
  "normalized_queries": ["백화점 대체품 추천 올리브영", "샤넬 립앤치크 올리브영"],
  "source": {
    "platform": "youtube",
    "creator": "썸블리",
    "url": "https://www.youtube.com/watch?v=eq9rhB14kuk",
    "title": "백화점 대체품 추천 리뷰",
    "evidence_grade": "B_creator_context",
    "ad_status": "unknown"
  },
  "reference": {"brand": "샤넬", "category": "립앤치크"},
  "candidate": {"brand": "미확인", "product": "영상 본문 추출 대기"},
  "oliveyoung": {"match_type": "unverified", "availability": "unverified"},
  "status": "needs_product_extraction",
  "collected_at": "ISO-8601"
}
```

## 자가증강 방식

자가증강은 모델이 임의로 제품을 생성하는 방식이 아니다.

1. 새 쿼리와 완화 쿼리를 `query_index`에 저장
2. 원문에서 추출된 표현만 `wording_index`에 저장
3. 원문에 명시된 제품만 `candidate_index`에 저장
4. 올리브영 확인 필드를 채운 뒤에만 추천 랭킹에 포함
5. 사용자가 결과를 열람한 검색은 히스토리에 저장
6. 중복 URL·중복 제품·낮은 신뢰도 후보는 병합하거나 보류

## 구현 경계

현재 `app/index.html`은 로컬 데모 UI이며, 브라우저에 Firecrawl 키를 넣지 않는다. 실제 운영 연결 시 다음 서버 어댑터를 추가한다.

```text
POST /api/search
  body: { query }
  server: Firecrawl search/scrape + Alexandria Olive Young
  response: { query, cases, evidence, oliveyoung, as_of }

POST /api/cases/promote
  body: { case_id, reviewer_status }
  server: validate schema → append test-set
```
