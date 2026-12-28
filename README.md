# 이상준 포트폴리오

Cloud & Infrastructure Engineer 이상준의 포트폴리오 사이트입니다.

**사이트 바로가기: [junk1901.github.io](https://junk1901.github.io/)**

- [프로젝트](https://junk1901.github.io/projects/)
- [문제 해결 사례](https://junk1901.github.io/troubleshooting/)
- [이력서](https://junk1901.github.io/resume/)

Astro, TypeScript, Tailwind CSS 4, MDX로 만든 정적 사이트이며 GitHub Pages로 배포합니다.

## 실행

Node.js 버전은 `.nvmrc`를 따릅니다.

```bash
npm ci
npm run dev
```

검색은 빌드 결과로 색인을 만들기 때문에 `npm run build` 후 `npm run preview`에서 확인합니다.

## 검사

| 명령                       | 확인하는 것                                              |
| -------------------------- | -------------------------------------------------------- |
| `npm run validate:content` | ID 중복, 지표·증적·사례 참조, 경로 21개                  |
| `npm run format:check`     | 코드 서식                                                |
| `npm run check`            | Astro와 TypeScript 타입                                  |
| `npm test`                 | 지표 계산, 필터, 검색 로직                               |
| `npm run build`            | 정적 빌드와 Pagefind 색인                                |
| `npm run validate:build`   | 페이지, 메타데이터, 내부 링크와 앵커, 민감정보 패턴      |
| `npm run test:e2e`         | 전체 경로, 반응형, 접근성(axe), 검색, 필터, 테마, 키보드 |

E2E를 처음 실행할 때는 `npx playwright install chromium`이 필요합니다.

## 문서

- [아키텍처](docs/architecture.md)
- [콘텐츠 작성](docs/content-guide.md)
- [디자인 시스템](docs/design-system.md)
- [배포](docs/deployment.md)
- [구현 기록](docs/implementation-log.md)
