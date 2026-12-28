/** 콘텐츠 기획서의 사이트맵. 빌드 검증과 E2E가 이 목록을 기준으로 삼는다. */
export const projectIds = ['foglio', 'eka', 'momfit', 'aws-infrastructure', 'network'];
export const caseIds = [
  'backup-restore-integrity',
  'restore-preflight-validation',
  'cpu-embedding-bottleneck',
  'crashloopbackoff',
  'gitops-state-drift',
  'container-image-optimization',
  'single-replica-downtime',
  'database-schema-drift',
  'ec2-failure-recovery',
  'ansible-network-recovery',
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
