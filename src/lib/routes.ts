/** 콘텐츠 기획서의 사이트맵. 빌드 검증과 E2E가 이 목록을 기준으로 삼는다. */
export const projectIds = ['ai-lms', 'foglio', 'eka', 'momfit', 'network'];
export const caseIds = [
  'backup-restore-integrity',
  'restore-preflight-validation',
  'cpu-embedding-bottleneck',
  'crashloopbackoff',
  'gitops-state-drift',
  'container-image-optimization',
  'single-replica-downtime',
  'database-schema-drift',
  'ansible-network-recovery',
  'github-oidc-failure',
  'argocd-presync-job',
  'alb-webhook-certificate',
  'eks-rds-failover',
  'gitops-self-healing',
];
export const routes = [
  '/',
  '/about/',
  '/skills/',
  '/projects/',
  ...projectIds.map((id) => `/projects/${id}/`),
  '/troubleshooting/',
  '/resume/',
  ...caseIds.map((id) => `/troubleshooting/${id}/`),
];
