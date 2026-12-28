# 아키텍처

서버와 데이터베이스가 없는 정적 사이트입니다. 모든 페이지는 빌드할 때 HTML로 만들어지고, 브라우저 스크립트는 테마, 메뉴, 검색, 필터, 목차, 복사, 구조도 보기에만 씁니다. JavaScript가 없어도 본문과 링크는 읽을 수 있습니다.

## 구조

| 위치                    | 역할                                                        |
| ----------------------- | ----------------------------------------------------------- |
| `src/pages`             | 경로. 프로젝트 5개와 사례 10개는 `[slug].astro`가 만든다    |
| `src/content`           | 프로젝트와 사례 본문(MDX). 스키마는 `src/content.config.ts` |
| `src/data/measurements` | 측정 원자료                                                 |
| `src/data/metrics.ts`   | 화면에 나오는 모든 지표. 원자료에서 계산한다                |
| `src/data/evidence.ts`  | 근거 자료와 공개 상태                                       |
| `src/components/mdx.ts` | MDX 본문에서 쓸 수 있는 컴포넌트 목록                       |
| `src/lib`               | DOM에 의존하지 않는 순수 로직                               |
| `src/scripts`           | 브라우저 스크립트                                           |
| `scripts`               | 콘텐츠·빌드 검사와 구조도 렌더링                            |

## 데이터 흐름

`measurements` → `metrics` → 카드, 본문, 차트, 이력서

같은 값을 두 곳에 쓰지 않습니다. 본문과 frontmatter는 `{{metric-id}}` 또는 `<M id="metric-id" />`로 지표를 참조하고, 없는 ID를 쓰면 빌드가 실패합니다.

## 경로 목록

`src/lib/routes.ts`가 25개 콘텐츠 경로의 기준입니다. 콘텐츠 검사, 빌드 검사, E2E가 같은 목록을 씁니다.

## 검색

전체 색인은 `astro build` 뒤에 Pagefind가 만듭니다. 한국어 부분 일치는 `search-index.json`의 제목·기술·요약으로 보완합니다.

## 구조도

Mermaid 원본(`src/assets/diagram-sources`)을 미리 다크·라이트 SVG로 렌더링해 `public/diagrams`에 둡니다. 방문자는 Mermaid를 내려받지 않습니다. 원본을 고친 뒤에는 `npm run render:diagrams`를 실행합니다.
