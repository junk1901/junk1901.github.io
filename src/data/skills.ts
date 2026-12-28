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
  foglio: { label: 'Foglio', href: '/projects/foglio/' },
  eka: { label: 'Enterprise Knowledge AI', href: '/projects/eka/' },
  momfit: { label: 'MomFit', href: '/projects/momfit/' },
  aws: { label: 'AWS Infrastructure', href: '/projects/aws-infrastructure/' },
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
      'Foglio의 공통 인프라를 AWS에 구성했고, 교육 실습에서 Multi-AZ 복구를 다뤘습니다. VPC는 구성을 이해하고 팀원과 협업한 범위입니다.',
    project: ['AWS EKS Auto Mode', 'ECR', 'IAM', 'S3'],
    lab: ['EC2', 'ALB', 'ASG', 'CloudWatch'],
    links: [link.foglio, link.aws],
  },
  {
    id: 'containers',
    title: 'Containers & Orchestration',
    context:
      'EKS와 K3s에 서비스를 배치하고 복구 동작을 확인했습니다. EKA는 Docker Compose로 구성했습니다.',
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
    ],
    lab: [],
    links: [link.foglio, link.momfit, link.eka],
  },
  {
    id: 'networking',
    title: 'Networking',
    context:
      '팀 실습에서 본사와 지사 네트워크를 다뤘고, 프로젝트에서 서비스 라우팅을 구성했습니다.',
    project: [],
    lab: ['TCP/IP', 'VLAN', 'OSPF', 'BGP', 'HSRP', 'ZBF', 'DNS', '라우팅', '방화벽'],
    links: [link.network, link.momfit, link.foglio],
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
      'Terraform으로 AWS 공통 인프라를 관리했고, 교육 실습에서 Ansible로 장비 설정을 복구했습니다.',
    project: ['Terraform', 'S3 remote state', 'lockfile', 'plan/apply 검증'],
    lab: ['Ansible'],
    links: [link.foglio, link.network],
  },
  {
    id: 'cicd',
    title: 'CI/CD & GitOps',
    context:
      'Argo CD로 배포와 롤백을 검증하고, Flux CD로 일부 서비스의 이미지 갱신을 자동화했습니다.',
    project: ['GitHub Actions', 'Argo CD', 'Flux CD', 'Kustomize', 'GHCR', 'ECR', 'digest pinning'],
    lab: [],
    links: [link.foglio, link.momfit, link.eka],
  },
  {
    id: 'observability',
    title: 'Observability & Reliability',
    context:
      '지표와 로그로 상태를 확인하고 복구 리허설을 수행했습니다. MomFit의 k6는 실행 기록만 있습니다.',
    project: ['Prometheus', 'Grafana', 'Alertmanager', 'k6', '로그 분석', '복구 리허설'],
    lab: ['CloudWatch'],
    links: [link.momfit, link.foglio, link.eka, link.aws],
  },
  {
    id: 'security',
    title: 'Security & IAM',
    context: '클라우드 권한과 애플리케이션 문서 권한을 각각 다른 프로젝트에서 구성했습니다.',
    project: [
      'IAM 최소 권한',
      'EKS Pod Identity',
      'RBAC',
      'Keycloak OIDC',
      '문서 ACL',
      'Secrets',
      'Trivy',
    ],
    lab: [],
    links: [link.foglio, link.eka, link.momfit],
  },
  {
    id: 'programming',
    title: 'Programming & Data',
    context: '인프라와 함께 API와 데이터 저장소를 구성하며 애플리케이션 의존성을 다뤘습니다.',
    project: [
      'Python',
      'FastAPI',
      'TypeScript',
      'React/Next.js',
      'PostgreSQL',
      'SQLite',
      'MySQL',
      'Redis',
      'Alembic',
    ],
    lab: [],
    links: [link.eka, link.foglio, link.momfit],
  },
  {
    id: 'ai',
    title: 'AI Platform',
    context:
      'EKA에서 검색 파이프라인을 만들고 평가했습니다. Foglio에서는 Bedrock 연동을 설정했습니다.',
    project: [
      'RAG',
      'OpenSearch',
      'BM25',
      '임베딩',
      'Hybrid RRF',
      'Reranker',
      'Celery',
      'Bedrock 연동 설정',
    ],
    lab: [],
    links: [link.eka, link.foglio],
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
  { label: 'Foglio', href: link.foglio.href },
  { label: 'EKA', href: link.eka.href },
  { label: 'MomFit', href: link.momfit.href },
  { label: 'AWS', href: link.aws.href },
  { label: 'Network', href: link.network.href },
];

export const matrix: { skill: string; cells: Coverage[] }[] = [
  { skill: 'Cloud', cells: [d, n, p, d, n] },
  { skill: 'Container/Orchestration', cells: [d, d, d, n, n] },
  { skill: 'Network', cells: [p, p, d, p, d] },
  { skill: 'Systems/Virtualization', cells: [p, p, d, p, d] },
  { skill: 'IaC/Automation', cells: [d, p, p, n, d] },
  { skill: 'CI/CD/GitOps', cells: [d, p, d, n, n] },
  { skill: 'Observability/Recovery', cells: [d, d, d, d, p] },
  { skill: 'Security', cells: [d, d, p, p, p] },
  { skill: 'App/Data', cells: [d, d, p, p, n] },
  { skill: 'AI Platform', cells: [p, d, p, n, n] },
];
