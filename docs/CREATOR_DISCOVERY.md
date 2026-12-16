# Creator Discovery Protocol

## 목적

키워드의 의미를 상품 검색에서 추정하지 않고, 인스타그램·유튜브의 실제 메이크업 콘텐츠에서 역추적한다. 올리브영은 후보를 발견하는 곳이 아니라 후보의 판매·재고·후기 상태를 확인하는 후단이다.

## 소스 우선순위

1. YouTube 메이크업 튜토리얼·GRWM·제품 사용 영상의 설명, 타임라인, 자막
2. Instagram 릴스·피드의 캡션, 제품 태그, 크리에이터 본문
3. 커뮤니티·블로그의 실제 사용 후기
4. 브랜드/편집 매체의 키워드 설명은 의미 보강용으로만 사용

브랜드가 만든 “추천 제품” 목록이나 광고 카피만으로 후보를 만들지 않는다. 크리에이터가 실제 룩에 사용했는지와 제품 목록에 명시됐는지를 구분한다.

## 검색 템플릿

```text
site:youtube.com "{keyword}" 메이크업
site:youtube.com "{keyword}" 사용 제품
site:youtube.com "{keyword}" GRWM
site:instagram.com "{keyword}" 제품
"{keyword}" 튜토리얼 화장품
"{keyword}" 발색
```

대체재 키워드:

```text
"{brand/product}" 저렴이
"{brand/product}" 대체
"{brand/product}" 비슷한 발색
"{brand/product}" 닮은꼴
"{brand/product}" 느낌
```

## 증거 등급

- `A_direct_use`: 영상 설명/자막/타임라인에 크리에이터 사용 제품과 쉐이드가 명시됨
- `B_creator_context`: 크리에이터가 직접 사용했지만 제품명은 캡션/댓글/태그에서만 확인됨
- `C_community_reference`: 다른 사용자가 해당 크리에이터의 제품으로 언급함
- `D_marketing_only`: 브랜드·편집 매체의 추천 목록만 확인됨. 후보 점수에 제한적으로 반영

## 결과 레코드

```json
{
  "keyword": "멀멀 메이크업",
  "creator": "지우비 JIU B",
  "platform": "youtube",
  "content_url": "https://www.youtube.com/watch?v=d0hkkxj2UXs",
  "wording": "멀멀한 뉴트럴톤 메이크업",
  "products": [
    {
      "brand": "릴리바이레드",
      "product": "무드잇",
      "shade": "03 뉴트럴잇",
      "evidence": "video description and transcript",
      "evidence_grade": "A_direct_use"
    }
  ],
  "oliveyoung": {
    "match_type": "unverified",
    "availability": "unverified"
  }
}
```

## 추천 출력

사용자가 “이 키워드가 뭐예요?”라고 묻지 않고 “인플루언서들이 쓴 제품을 보고 싶다”고 하면 다음 순서로 답한다.

1. 크리에이터별 콘텐츠 링크
2. 영상/게시물에 명시된 사용 제품과 쉐이드
3. 크리에이터가 사용한 맥락과 워딩
4. 올리브영에서 확인되는 후보만 별도 표시
5. 정확 상품이 없거나 품절이면 그 상태를 명시하고 비슷한 라인을 섞지 않음
