export type SkillLevel = 'Project' | 'Lab';

export interface SkillGroup {
  id: string;
  title: string;
  context: string;
  project: string[];
  lab: string[];
  links: { label: string; href: string }[];
}

const link = {
  aiLms: { label: 'AI LMS', href: '/projects/ai-lms/' },
  foglio: { label: 'Foglio', href: '/projects/foglio/' },
  eka: { label: 'Enterprise Knowledge AI', href: '/projects/eka/' },
  momfit: { label: 'MomFit', href: '/projects/momfit/' },
  network: { label: 'Network & Virtualization', href: '/projects/network/' },
};

export const levels = [
  { name: 'Project', body: '실제 프로젝트에서 사용한 기술' },
  { name: 'Lab', body: '교육과 실습 환경에서 다룬 기술' },
  { name: 'Learning', body: '학습하거나 검토하고 있는 분야' },
];

export const skillGroups: SkillGroup[] = [
  {
    id: 'cloud',
    title: 'Cloud Infrastructure',
    context:
      'Foglio에서 AWS EKS Auto Mode 공통 인프라를 구성했고, AI LMS에서는 EKS Managed Node Group 기반 환경, RDS Multi-AZ, AWS 서비스 연동과 장애 검증을 다뤘습니다. VPC 전체 초기 담당 범위는 팀 기여와 구분합니다.',
    project: [
      'AWS EKS Auto Mode',
      'EKS Managed Node Group',
      'RDS Multi-AZ',
      'EC2',
      'ALB',
      'ASG',
      'ECR',
      'IAM',
      'S3',
    ],
    lab: [],
    links: [link.aiLms, link.foglio],
  },
  {
    id: 'containers',
    title: 'Containers & Orchestration',
    context:
      'EKS와 K3s에 서비스를 배치하고 복구 동작을 확인했습니다. AI LMS에서는 Helm 차트, AZ 분산, PDB, Pod 및 Node 장애 복구를 검증했습니다. EKA는 Docker Compose로 구성했습니다.',
    project: [
      'Docker',
      'Kubernetes',
      'K3s',
      'Deployment',
      'StatefulSet',
      'Service',
      'Ingress',
      'PVC',
      'NodePool',
      'Helm',
      'Topology Spread',
      'PDB',
      'Docker Compose',
    ],
    lab: [],
    links: [link.aiLms, link.foglio, link.momfit, link.eka],
  },
  {
    id: 'networking',
    title: 'Networking',
    context:
      '팀 실습에서 본사와 지사 네트워크를 다뤘고, 프로젝트에서 서비스 라우팅을 구성했습니다. AI LMS에서는 2 AZ의 VPC·서브넷, ALB 진입 경로와 Route 53 Alias, 단일 NAT 및 S3 접근 경로를 다뤘습니다. 네트워크 전체 설계의 개인 담당은 증적 범위와 구분합니다.',
    project: ['VPC', 'Subnet', 'ALB', 'Route 53', 'NAT Gateway', 'S3 Gateway Endpoint'],
    lab: ['TCP/IP', 'VLAN', 'OSPF', 'BGP', 'HSRP', 'ZBF', 'DNS', '라우팅', '방화벽'],
    links: [link.aiLms, link.network, link.momfit, link.foglio],
  },
  {
    id: 'systems',
    title: 'Systems & Virtualization',
    context:
      'Ubuntu 서버로 K3s 클러스터를 구성했고, 교육 실습에서 VMware 가상화 환경을 만들었습니다.',
    project: ['Linux', 'Ubuntu'],
    lab: ['VMware ESXi', 'vCenter', 'VDS', 'DRS', 'HA', 'pnetLAB'],
    links: [link.network, link.momfit],
  },
  {
    id: 'iac',
    title: 'Infrastructure as Code',
    context:
      'Terraform으로 AWS 공통 인프라를 관리했고, AI LMS에서는 IAM·배포 연동 및 RDS 구성의 변경 plan과 재현 가능한 작업 기록을 다뤘습니다. 교육 실습에서 Ansible로 장비 설정을 복구했습니다.',
    project: ['Terraform', 'S3 remote state', 'lockfile', 'plan/apply 검증'],
    lab: ['Ansible'],
    links: [link.aiLms, link.foglio, link.network],
  },
  {
    id: 'cicd',
    title: 'CI/CD & GitOps',
    context:
      'Argo CD로 배포와 롤백을 검증하고, Flux CD로 일부 서비스의 이미지 갱신을 자동화했습니다. AI LMS에서는 Actions와 ECR, Helm values를 연결하고 OIDC 인증 및 자동 Sync·Self-Heal을 검증했습니다.',
    project: [
      'GitHub Actions',
      'Argo CD',
      'Flux CD',
      'Helm',
      'Kustomize',
      'GHCR',
      'ECR',
      'OIDC',
      'immutable SHA tag',
      'Auto Sync',
      'Self-Heal',
      'digest pinning',
    ],
    lab: [],
    links: [link.aiLms, link.foglio, link.momfit, link.eka],
  },
  {
    id: 'observability',
    title: 'Observability & Reliability',
    context:
      '지표와 로그로 상태를 확인하고 복구 리허설을 수행했습니다. AI LMS에서는 메트릭·트레이싱·로그·알림을 구성하고 노드·DB 장애 시 사용자 요청과 복구 시간을 비교했습니다. MomFit의 k6는 실행 기록만 있습니다.',
    project: [
      'Prometheus',
      'Grafana',
      'Alertmanager',
      'OpenTelemetry',
      'Tempo',
      'Fluent Bit',
      'CloudWatch',
      'SNS',
      'n8n/Slack 알림',
      'k6',
      '로그 분석',
      '복구 리허설',
      'RDS Failover/PITR',
    ],
    lab: [],
    links: [link.aiLms, link.momfit, link.foglio, link.eka],
  },
  {
    id: 'security',
    title: 'Security & IAM',
    context:
      '클라우드 권한과 애플리케이션 문서 권한을 각각 다른 프로젝트에서 구성했습니다. AI LMS에서는 GitHub OIDC 신뢰 조건 및 IRSA, Secrets Manager와 External Secrets, SSM DB 접근을 다뤘습니다.',
    project: [
      'IAM 최소 권한',
      'EKS Pod Identity',
      'GitHub OIDC',
      'IRSA',
      'Secrets Manager',
      'External Secrets',
      'SSM',
      'RBAC',
      'Keycloak OIDC',
      '문서 ACL',
      'Secrets',
      'Trivy',
    ],
    lab: [],
    links: [link.aiLms, link.foglio, link.eka, link.momfit],
  },
  {
    id: 'programming',
    title: 'Programming & Data',
    context:
      '인프라와 함께 API와 데이터 저장소를 구성하며 애플리케이션 의존성을 다뤘습니다. AI LMS에서는 PostgreSQL/pgvector 환경, DB 권한·마이그레이션 및 상태 복구를 다뤘습니다.',
    project: [
      'Python',
      'FastAPI',
      'TypeScript',
      'React/Next.js',
      'PostgreSQL',
      'RDS PostgreSQL',
      'pgvector',
      'SQLite',
      'MySQL',
      'Redis',
      'Alembic',
    ],
    lab: [],
    links: [link.aiLms, link.eka, link.foglio, link.momfit],
  },
  {
    id: 'ai',
    title: 'AI Platform',
    context:
      'EKA에서 검색 파이프라인을 만들고 평가했습니다. Foglio에서는 Bedrock 연동을 설정했고, AI LMS에서는 LiteLLM·Bedrock 호출 경로와 S3·SQS·Lambda 기반 비동기 임베딩, DLQ 실패 격리 인프라를 다뤘습니다.',
    project: [
      'RAG',
      'OpenSearch',
      'BM25',
      '임베딩',
      'Hybrid RRF',
      'Reranker',
      'Celery',
      'LiteLLM',
      'Amazon Bedrock 연동',
      'OpenAI Embedding 연동',
      'S3/SQS/Lambda',
      'DLQ',
      'HITL 상태 저장',
    ],
    lab: [],
    links: [link.aiLms, link.eka, link.foglio],
  },
];

export const learning = [
  'Cloud Platform Engineering',
  'SRE',
  'Infrastructure Security',
  'AI Platform Engineering',
];

export type Coverage = 'direct' | 'partial' | 'none';
const [d, p, n] = ['direct', 'partial', 'none'] as const;

export const matrixColumns = [
  { label: 'AI LMS', href: link.aiLms.href },
  { label: 'Foglio', href: link.foglio.href },
  { label: 'EKA', href: link.eka.href },
  { label: 'MomFit', href: link.momfit.href },
  { label: 'Network', href: link.network.href },
];

export const matrix: { skill: string; cells: Coverage[] }[] = [
  { skill: 'Cloud', cells: [d, d, n, p, n] },
  { skill: 'Container/Orchestration', cells: [d, d, d, d, n] },
  { skill: 'Network', cells: [p, p, p, d, d] },
  { skill: 'Systems/Virtualization', cells: [p, p, p, d, d] },
  { skill: 'IaC/Automation', cells: [d, d, p, p, d] },
  { skill: 'CI/CD/GitOps', cells: [d, d, p, d, n] },
  { skill: 'Observability/Recovery', cells: [d, d, d, d, p] },
  { skill: 'Security', cells: [d, d, d, p, p] },
  { skill: 'App/Data', cells: [p, d, d, p, n] },
  { skill: 'AI Platform', cells: [d, p, d, p, n] },
];
