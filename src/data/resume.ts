/** 문구 안의 {{metric-id}}는 metrics.ts의 표시값으로 채운다. */
export const summary = [
  '네트워크와 서버 가상화 경험을 바탕으로 AWS, Kubernetes, Terraform, GitOps를 활용해 서비스 인프라를 구축하고, 배포 및 장애 복구 과정을 검증해 온 신입 클라우드·인프라 엔지니어입니다.',
  'AWS EKS 기반 팀 프로젝트에서 Terraform, Helm, Argo CD로 공통 인프라와 배포 환경을 구성하고, 컨테이너 이미지 경량화와 GitOps 롤백을 검증했습니다. 최근 AI LMS에서는 RDS Multi-AZ, GitHub OIDC 인증, 통합 관측 환경을 다루고 노드·데이터베이스 장애와 시점 복원을 팀과 함께 검증했습니다. K3s 기반 서비스에서는 배포 자동화, 모니터링 및 Pod·데이터 복구를 실습했습니다.',
  '개인 RAG 플랫폼을 개발하며 인증·인가, 검색 품질, 부하 테스트, 백업·복구에 이르기까지 운영 관점의 검증을 수행했습니다. 재현 가능한 인프라와 근거에 기반한 문제 해결을 중요하게 생각합니다.',
];

export const competencies = [
  'AWS/EKS, RDS Multi-AZ 기반 클라우드 인프라와 IAM',
  'Kubernetes/EKS·K3s 컨테이너 운영 및 네트워크',
  'Terraform·Ansible 인프라 코드 및 자동화',
  'GitHub Actions·Helm·Argo CD·Flux CD 배포 운영',
  'Prometheus·Grafana·Tempo·CloudWatch 기반 관측과 복구',
  'RAG·OpenSearch·PostgreSQL·Keycloak 및 LiteLLM·Bedrock 기반 AI 서비스 운영 설계',
];

export const experience: { projectId: string; tech: string; bullets: string[] }[] = [
  {
    projectId: 'ai-lms',
    tech: 'AWS EKS, Terraform, RDS, Helm, Argo CD, GitHub Actions, IRSA, OIDC, LiteLLM, Prometheus, Grafana',
    bullets: [
      'Helm·Argo CD 기반 AWS EKS 배포 구성, RDS Multi-AZ와 Web AZ 분산 구성.',
      'GitHub OIDC 신뢰 조건 수정, Frontend/Backend release {{ai-lms-oidc-release-success}} 최신 실행 성공 및 ECR·values 갱신 확인.',
      'LiteLLM·Bedrock, S3·SQS·Lambda 비동기 임베딩 인프라와 통합 관측·알림 환경 구성.',
      '팀 장애·복구 {{ai-lms-test-count}} 범주 검증(일부 하위 미실행), API Pod Ready {{ai-lms-pod-ready}}, 노드 영향 {{ai-lms-node-impact}}, RDS API 영향 {{ai-lms-rds-impact}}.',
      '별도 RDS PITR {{ai-lms-pitr}}, 3개 테이블 건수 비교 및 운영 비용·단일 장애점 분석.',
    ],
  },
  {
    projectId: 'foglio',
    tech: 'AWS EKS, Terraform, IAM, ECR, Argo CD, Docker',
    bullets: [
      '공통 IAM·ECR·EKS·Pod Identity Terraform 담당, 팀 전체 AWS 리소스 {{foglio-apply-count}} Apply 및 재실행 변경 없음 확인.',
      'Web·AI 압축 이미지 {{foglio-web-image-reduction}}·{{foglio-ai-image-reduction}} 감소, Trivy Critical {{foglio-trivy-critical}}(각 이미지) 및 실행 상태 확인.',
      'digest 기반 GitOps 롤백 Web {{foglio-web-rollback}}·AI {{foglio-ai-rollback}}(Sync→Ready) 검증, SQLite PVC 유지.',
      'AI 설정 오류와 Git 상태 불일치 실험으로 로그 분석 및 선언 상태 복귀 절차 확인.',
    ],
  },
  {
    projectId: 'eka',
    tech: 'FastAPI, Keycloak, PostgreSQL, OpenSearch, Celery, Docker',
    bullets: [
      '문서 ACL 및 RBAC를 분리한 RAG 플랫폼 설계·구현, 검색 품질 Validation 60건×3회 Recall {{eka-recall}} 기록.',
      '동시 1·3·5·10 사용자 부하 실험으로 embedding CPU 병목 후보 분석. 10명 p95 {{eka-load-p95}}, 개선 재측정 미수행.',
      '격리 MOCK 환경에서 암호화 백업·복구 검증, RTO {{eka-rto}} 및 전후 smoke {{eka-smoke}} PASS(검색 복구 제외).',
      '복구 스크립트 결함 2건 수정 및 회귀 테스트 추가. 비공개 저장소 증적은 별도 제공.',
    ],
  },
  {
    projectId: 'momfit',
    tech: 'K3s, Flux CD, GitHub Actions, Traefik, Prometheus, Grafana',
    bullets: [
      'Gabia 기반 K3s {{momfit-nodes}} 클러스터 및 앱·DB 운영 환경 구성.',
      'GitHub Actions와 Flux CD를 연결하여 Frontend·Backend 이미지 갱신 자동화.',
      '단일 replica Pod 복구 Backend {{momfit-backend-recovery}}·Chatbot {{momfit-chatbot-recovery}} 관측(503 구간 존재), DB {{momfit-mysql-restore}} 및 Qdrant {{momfit-qdrant-restore}} 별도 복원 검증.',
    ],
  },
  {
    projectId: 'network',
    tech: 'VMware ESXi, VDS, DRS, HA, Ansible',
    bullets: [
      'VMware ESXi 2대, VDS, DRS, HA 구성 및 Ansible 기반 SSH 네트워크 복구·구성 백업 자동화.',
      '교육 실습에서 수동 {{network-manual}} 대비 자동화 {{network-auto}} 관측(원시 로그 보완 필요).',
    ],
  },
];
