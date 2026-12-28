---
root: true
targets: ["claudecode", "codexcli"]
---
# AGENTS.md — Sangjun Lee Engineering Portfolio

> Rulesync의 원본은 .rulesync/rules/overview.md. AGENTS.md와 CLAUDE.md는 같은 공통 규칙의 배포본이다. 변경은 원본에서 하고 재생성한다.

## Mission and authoritative specifications
- 목표: junk1901.github.io에 신입 Cloud/Infrastructure/DevOps Engineer 포트폴리오를 정적 배포한다.
- 콘텐츠 21개: 주요 11개(프로젝트 상세 5 포함) + TS 상세 10개. 404는 별도 기능 페이지.
- 세 기획서를 사용자 제공 로컬 위치에서 읽는다: Lee_Sangjun_Portfolio_Content_Plan_v1.0.md, Lee_Sangjun_Portfolio_UI_Design_Spec_v1.0.md, Lee_Sangjun_Portfolio_Technical_Architecture_v1.0.md. 콘텐츠는 첫째, 시각 결정은 둘째, 기술 선택은 셋째를 기준으로 한다. 충돌은 질문/결정 기록으로 해결. 기획서 전체를 공개 repo에 커밋하지 않는다.
- 사용자와 주요 보고는 한국어, 코드/식별자 영문, 커밋 메시지 설명 가능하게 작성. 사용자의 최신 결정이 우선.

## Hard requirements
- Astro SSG + strict TypeScript + Tailwind CSS 4 (Vite plugin) + CSS variables/scoped CSS + MDX/Content Collections/Zod. npm lockfile과 호환 Node LTS 고정.
- Vanilla TS/native HTML 인터랙션, Pagefind build-time search, 정적 HTML/CSS/SVG charts, 사전 렌더링 Mermaid, Lucide, Shiki, 자체 호스팅 승인 폰트. React runtime, Next SSR, backend/API/DB/auth, Docker/K8s, 대형 chart runtime은 추가 승인 없이는 도입하지 않는다.
- static output, root base /, trailing slash, canonical https://junk1901.github.io; 각 상세는 getStaticPaths로 정적 생성; direct URL/reload 동작.
- B안 + C 데이터 시각화, dark default/light 선택 유지, Home B split, About A Profile Editorial, 1280px container/880px doc/64px header, 반응형 TOC. 프로필 사진 없는 경우 텍스트 레이아웃; 임의 인물 이미지 금지.
- 3개 기획서에 없는 홍보 문구·실적·평가·기술·자격·날짜·이미지·검증 로그 생성 금지. Home/Resume/Detail에 공통 metric ID 사용. 데이터 표와 차트는 공통 데이터에서 파생.
- SeSAC 2026.09 시작. Foglio 43개 팀 전체 리소스, 이미지 82.1/82.9%, rollback 10/15초는 Sync→Ready. EKA 79초 MOCK 검색 제외, 실제 RPO/SLA 아님. 10명 p95 68.86초 개선 미검증. MomFit 503 구간 있음. AWS/Network는 실습 기록 기반, 정확한 raw logs 미확보. EKA private evidence는 공개 허가된 익명화 자료만.
- 사용자가 제공하지 않은 사진, PDF, 실제 원본 증적은 가짜 제작 금지; 누락 표시/기능 숨김. 연락처 공개 확인 전 게시 금지.

## Serena workflow
1. 새 세션마다 cwd/repo/worktree/Git status 확인. Serena MCP 연결·프로젝트 root 확인. single-project context에서 이미 root가 지정되면 activate_project를 강제하지 않음; 전역 컨텍스트이면 활성화 도구로 현재 root 지정.
2. Serena의 현재 사용 가능 도구와 프로젝트 설정을 확인. 첫 인덱싱/onboarding 필요 시 도구 안내에 따라 수행; 초기 저장소에 코드가 없다면 scaffold 후 실행. 기존 memory가 있으면 관련 내용만, 최신 파일과 대조.
3. 프로젝트 조사: 디렉터리와 entry points 확인, symbol overview/find_symbol/find_referencing_symbols 또는 현 버전의 동등 도구로 영향 파악. Astro/TS 언어 지원 확인. MDX, CSS, YAML, 정적 파일, 새 파일/빌드 작업은 기본 파일 도구·rg·shell로 처리해도 됨.
4. 변경 전 참조/호출 관계를 확인하고 작은 diff로 편집. 필요한 경우 Serena의 심볼 편집 사용. 수정 후 참조·컴파일·테스트·git diff로 검증. Serena는 테스트 대체 아님.
5. MCP 미연결, LSP 미지원, 인덱싱 실패는 한 차례 확인 후 기본 도구로 작업, 실제 사용 여부 보고. 글로벌 설정 변경, 설치 강행, 비밀/개인정보 memory 기록 금지.
6. .serena 로컬 메모리/캐시 및 머신별 설정은 공개 repo에 기본 미포함. 공유 문서가 필요하면 검토한 안전한 docs만 사용.

## Rulesync workflow
- canonical source: .rulesync/rules/overview.md, config rulesync.jsonc. targets claudecode + codexcli, features rules만. MCP/hook/permissions/global 동기화하지 않는다.
- 기존 규칙이 있으면 병합 전 읽고 백업/차이를 보고. 이미 준비된 파일에 rulesync init 재실행 금지. 기존 AGENTS/CLAUDE를 덮어쓰지 말고 충돌 해결.
- 설치된 버전 확인, 실제 config/CLI help 확인, generate --dry-run 지원 시 먼저 검사, generate 실행 후 diff와 root 파일을 검사. 지원 시 generate --check로 drift 확인. 직접 AGENTS.md/CLAUDE.md 수정·재import 반복 금지.
- 생성파일과 원본은 커밋으로 보존하되 기존 ignore 규칙 확인. 자동 gitignore 명령으로 AGENTS.md를 무의식적으로 제외하지 않는다. 머신별 rulesync.local.jsonc는 비공개.

## Implementation rules
- 작업 시작: git status, 기존 파일/규칙과 세 문서 읽고 진행 상황 갱신. 변경 범위, 의존성, 테스트 계획 수립. 다른 에이전트 수정 보존.
- src/components 기능별 폴더; src/layouts Base/Page/Document/ProjectDetail/CaseDetail. src/content/projects 5 MDX, troubleshooting 10 MDX. src/data metrics/measurements/evidence/profile/education/skills/resume. src/lib 순수 로직, src/scripts 브라우저, 루트 scripts Node/CI. public은 공개 안전 자산만.
- Zod schema + 참조 validator: slug/id 중복, metric/evidence/related ref, 필수 단위/조건, 21개 경로/내부 링크/PDF 존재 검증. semantic heading, focus-visible, skip link, reduced motion, 키보드/터치, 대체 텍스트 및 실제 데이터 표. 320/390/768/1024/1280/1440 확인; 가로 overflow는 코드/표 내부만.
- 클라이언트 기능은 실제 구현: 선택/필터 URL 복구, search dialog, theme persistence, 모바일 메뉴, TOC, 복사, diagram viewer. 검색은 Astro build 후 Pagefind index, 한/영 혼합 검색. JS 없어도 콘텐츠/링크 읽기.
- 최소 의존성, 명시적 types, no any 남용, 공통 컴포넌트 및 토큰 재사용, 본문과 데이터 분리. 실제 프로젝트 맥락을 보존. 접근 가능한 HTML 우선.
- 라이선스 및 폰트/이미지 출처 확인. 의존성 설치와 Node/Actions 버전은 공식 호환성 확인, lockfile 반영. npm ci. command 성공/실패를 실제 로그로 확인.

## Security and Git
- 비공개 기획서 원본·로그·서버/계정 상세·비밀·PAT·AWS ARN/IP·개인정보·.env·머신별 설정을 커밋하지 않는다. 공개 repo의 Git history와 dist 모두 공개로 가정. 공개 증적만 승인·가림 처리. 민감 원문을 테스트 fixture에 복사 금지.
- 보안 검사에서 값 자체를 출력하지 않음. 의심 파일은 격리/보고. 임시 로그/스크린샷/테스트 결과/캐시/dist/node_modules는 기본 제외.
- 사용자 파일 삭제, force push/reset --hard, 기존 repo 초기화, 브랜치 전환, 원격 push/public 배포, 도메인 변경, 계정 설정은 명시 승인 없이는 금지. 커밋은 요청/승인 범위에서만. 다른 에이전트와 동일 파일 동시 작성 금지.
- CI PR은 read-only, 배포 job만 pages:write/id-token:write. 공식 Pages actions, build/test 실패 시 배포 금지. 승인 전 원격 워크플로우 trigger하지 않음.

## Definition of done and handoff
- 실행: npm ci, format:check, astro check, validate:content, Vitest, build(Pagefind 포함), validate:build, Playwright E2E 및 axe, preview 실제 브라우저 검수. 아직 없는 스크립트는 먼저 구현. 환경 제한은 결과에 명시. Lighthouse 모바일 목표 performance>=90, accessibility>=95는 실측 후 기록.
- 21개 HTML+404, route/links/canonical/sitemap, 다크/라이트 상태, 실제 데이터와 조건, 검색/필터/키보드, PDF 표시 조건, 보안 검사.
- 단계별 보고: 완료 범위, 변경 파일, 실제 명령·결과, 실패/미검증, 남은 작업, 다음 단계. 성공하지 않은 테스트를 PASS로 표시 금지. 구현 Claude Code, 리뷰 Codex는 별도 작업 공간/순차 진행. 리뷰 지적 확인 후 재검증.
