# Beauty Keyword Product Finder

커뮤니티·SNS의 뷰티 표현을 해석하고, 올리브영에서 확인 가능한 구매 후보와 근거를 연결하는 에이전트 스펙/스킬 문서다.

## 문서

- [SKILL.md](SKILL.md): 쿼리 해석, 검색 라우팅, 점수화, 재고 fallback, 출력 계약
- [prompts/copy-paste-prompt.md](prompts/copy-paste-prompt.md): GPT·Claude·Codex에 붙여넣는 시작 프롬프트
- [docs/SUBMISSION.md](docs/SUBMISSION.md): Firecrawl 제출용 설명과 로컬 실행법
- [docs/QUERY_PLAYBOOK.md](docs/QUERY_PLAYBOOK.md): 실제 쿼리별 실행 패턴과 결과 매핑
- [docs/CREATOR_DISCOVERY.md](docs/CREATOR_DISCOVERY.md): SNS/유튜브/인스타그램 역추적 규칙과 증거 등급

## 핵심 원칙

1. 모호한 키워드의 의미는 커뮤니티·SNS에서 먼저 확인한다.
2. 상품·가격·재고는 올리브영 공식 상품 데이터로 별도 검증한다.
3. `exact_match`, `same_line`, `similar_alternative`, `no_match`를 섞지 않는다.
4. 커뮤니티에서 색감 또는 제형 유사성이 직접 언급된 대체 후보는 높은 점수를 준다.
5. 품절이면 후보를 삭제하지 않고, 정확한 옵션과 비슷한 라인을 명확히 구분한다.

## 라이브 Firecrawl 검색

검색창에 임의의 키워드를 입력하면 서버가 Firecrawl에 원문 검색과 `site:oliveyoung.co.kr` 검색을 각각 요청한다. API 키는 브라우저에 노출하지 않고 서버 환경변수로만 읽는다.

```bash
FIRECRAWL_API_KEY=fc-... node app/server.mjs
```

이후 `http://127.0.0.1:4173`을 열고 검색한다. 키가 설정되지 않으면 데모 결과로 대체하지 않고 연결 오류를 표시한다.
