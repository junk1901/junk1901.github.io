# 이상준 | Cloud & Infrastructure Engineer

인프라를 구축하고, 검증하고, 개선한 과정을 기록한 포트폴리오입니다.

**[junk1901.github.io](https://junk1901.github.io/)** | [프로젝트](https://junk1901.github.io/projects/) | [문제 해결](https://junk1901.github.io/troubleshooting/) | [이력서](https://junk1901.github.io/resume/)

## 프로젝트

| 프로젝트                                                                 | 내용                                       | 주요 기술                        |
| ------------------------------------------------------------------------ | ------------------------------------------ | -------------------------------- |
| [AI LMS Infrastructure](https://junk1901.github.io/projects/ai-lms/)     | 장애 상황까지 검증한 AI 학습 플랫폼 인프라 | AWS EKS, Terraform, RDS, Argo CD |
| [Foglio](https://junk1901.github.io/projects/foglio/)                    | 재현 가능한 AWS 인프라와 GitOps 운영 환경  | AWS EKS, Terraform, Argo CD      |
| [Enterprise Knowledge AI](https://junk1901.github.io/projects/eka/)      | 보안과 운영 안정성을 고려한 AI 지식 플랫폼 | FastAPI, OpenSearch, Keycloak    |
| [MomFit](https://junk1901.github.io/projects/momfit/)                    | 직접 구축한 Kubernetes 서비스 운영 환경    | K3s, Flux CD, Prometheus         |
| [Network & Virtualization](https://junk1901.github.io/projects/network/) | 서버 가상화와 네트워크 복구 자동화 실습    | VMware ESXi, Ansible, Cisco      |

## 개발

Astro, TypeScript, Tailwind CSS 4, MDX로 만든 정적 사이트입니다. `main`에 병합하면 검사를 거쳐 GitHub Pages에 배포됩니다. Node.js 24 이상이 필요합니다.

```bash
npm ci
npm run dev      # 개발 서버
npm run build    # 정적 빌드와 검색 색인
npm run preview  # 빌드 결과 확인 (검색은 여기서만 동작)
```

<details>
<summary>검사 명령</summary>

| 명령                       | 확인하는 것                         |
| -------------------------- | ----------------------------------- |
| `npm run validate:content` | 지표, 근거, 사례 참조와 경로        |
| `npm run format:check`     | 코드 서식                           |
| `npm run check`            | Astro와 TypeScript 타입             |
| `npm test`                 | 지표 계산, 필터, 검색 로직          |
| `npm run validate:build`   | 빌드 후 링크, 메타데이터, 민감정보  |
| `npm run test:e2e`         | 빌드 후 전체 페이지, 반응형, 접근성 |

E2E를 처음 실행할 때는 `npx playwright install chromium`이 필요합니다.

</details>

문서: [아키텍처](docs/architecture.md), [콘텐츠 작성](docs/content-guide.md), [디자인 시스템](docs/design-system.md), [배포](docs/deployment.md), [구현 기록](docs/implementation-log.md)
