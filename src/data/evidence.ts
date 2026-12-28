export type EvidenceVisibility = 'public' | 'private' | 'lab-record' | 'pending';

export interface Evidence {
  title: string;
  kind: 'Repository' | 'Pull Request' | '문서' | '코드' | '테스트' | '실습 기록';
  visibility: EvidenceVisibility;
  details: string;
  /** public일 때만 존재할 수 있다. */
  url?: string;
}

export const visibilityLabel: Record<EvidenceVisibility, string> = {
  public: 'GitHub에서 확인 가능',
  private: '비공개 저장소',
  'lab-record': '실습 기록 기반',
  pending: '공개용 증적 준비 필요',
};

export const FOGLIO_REPO = 'https://github.com/Foglio-Archive/foglio';
export const MOMFIT_REPO = 'https://github.com/samzo-3/momfit-infra';

const foglio = (kind: Evidence['kind'], title: string, details: string, path = ''): Evidence => ({
  title,
  kind,
  details,
  visibility: 'public',
  url: `${FOGLIO_REPO}${path}`,
});
const momfit = (title: string, details: string, path: string): Evidence => ({
  title,
  kind: path ? '코드' : 'Repository',
  details,
  visibility: 'public',
  url: `${MOMFIT_REPO}${path && `/blob/main/${path}`}`,
});
const eka = (kind: Evidence['kind'], title: string, details: string): Evidence => ({
  title,
  kind,
  details,
  visibility: 'private',
});

const define = <K extends string>(e: Record<K, Evidence>) => e;

export const evidence = define({
  'foglio-repo': foglio('Repository', 'Foglio 저장소', 'README와 전체 구조'),
  'foglio-pr-40': foglio(
    'Pull Request',
    'PR 40',
    'S3 State bootstrap과 lock 경쟁 확인',
    '/pull/40',
  ),
  'foglio-pr-41': foglio('Pull Request', 'PR 41', 'IAM, ECR, EKS, Pod Identity 구성', '/pull/41'),
  'foglio-pr-44': foglio(
    'Pull Request',
    'PR 44',
    'Web/AI Kubernetes 매니페스트와 스토리지',
    '/pull/44',
  ),
  'foglio-pr-45': foglio(
    'Pull Request',
    'PR 45',
    'Argo CD 설치 구성과 RBAC, Application',
    '/pull/45',
  ),
  'foglio-pr-46': foglio('Pull Request', 'PR 46', 'Apply 증적과 NodePool 조정 계획', '/pull/46'),
  'foglio-apply-doc': foglio(
    '문서',
    'Apply 증적 문서',
    '리소스 생성 결과와 소요 시간 기록',
    '/blob/main/docs/evidence/FGL-13-B-07-apply.md',
  ),
  'foglio-pr-49': foglio('Pull Request', 'PR 49', '이미지 최적화와 전후 비교', '/pull/49'),
  'foglio-pr-50': foglio(
    'Pull Request',
    'PR 50',
    '실제 구성 증적과 NodePool 조정 적용',
    '/pull/50',
  ),
  'foglio-pr-61': foglio('Pull Request', 'PR 61', '브라우저와 Prometheus 통합 검증', '/pull/61'),
  'foglio-pr-67': foglio('Pull Request', 'PR 67', 'digest 기반 롤백 검증', '/pull/67'),
  'foglio-pr-74': foglio('Pull Request', 'PR 74', 'Git 상태 불일치 실험', '/pull/74'),
  'foglio-pr-78': foglio('Pull Request', 'PR 78', '상태 불일치 실험 되돌리기', '/pull/78'),
  'foglio-pr-75': foglio('Pull Request', 'PR 75', 'CrashLoopBackOff 실험', '/pull/75'),
  'foglio-pr-79': foglio('Pull Request', 'PR 79', 'CrashLoopBackOff 실험 복구', '/pull/79'),
  'foglio-pr-80': foglio('Pull Request', 'PR 80', '두 장애 실험의 복구와 정리 기록', '/pull/80'),
  'foglio-pr-81': foglio(
    'Pull Request',
    'PR 81',
    '앱 기능 보완 (EKS 환경 삭제 이후 작업)',
    '/pull/81',
  ),
  'eka-plan': eka('문서', '개발 계획과 README', '프로젝트 범위와 구조'),
  'eka-g6': eka('문서', 'G6 최종 보고서 (42e8330)', '검색 평가, 보안, 부하, Gate 기준'),
  'eka-g7': eka('문서', 'G7 복구 리허설 보고서 (cf595dc)', '백업과 복구 실험 결과'),
  'eka-scripts': eka('코드', 'backup.sh, restore.sh', '백업과 복구 스크립트의 설계와 개선'),
  'eka-tests': eka('테스트', 'test_phase7_ops.py', '복구 실패 경로 회귀 테스트'),
  'eka-openapi': eka('문서', 'openapi.yaml', 'API 범위'),
  'momfit-repo': momfit('MomFit 인프라 저장소', 'README의 구성과 검증 기록', ''),
  'momfit-image-policies': momfit(
    'image-policies.yaml',
    'Frontend, Backend 이미지 태그 정책',
    'clusters/gabia/image-policies.yaml',
  ),
  'momfit-image-automation': momfit(
    'image-automation.yaml',
    'Flux 이미지 자동 갱신 설정',
    'clusters/gabia/image-automation.yaml',
  ),
  'momfit-sync': momfit(
    'momfit-sync.yaml',
    '앱 Kustomization과 health check',
    'clusters/gabia/momfit-sync.yaml',
  ),
  'momfit-backend': momfit(
    'backend-deployment.yaml',
    'Backend Deployment',
    'apps/momfit/backend-deployment.yaml',
  ),
  'momfit-chatbot': momfit(
    'chatbot-deployment.yaml',
    'Chatbot Deployment',
    'apps/momfit/chatbot-deployment.yaml',
  ),
  'momfit-qdrant': momfit('qdrant.yaml', 'Qdrant Deployment와 PVC', 'apps/momfit/qdrant.yaml'),
  'aws-record': {
    title: 'AWS 인프라 교육 실습 기록',
    kind: '실습 기록',
    visibility: 'lab-record',
    details: '이력서와 실습 기록 기반입니다. ALB health와 ASG activity 원본은 확보하지 못했습니다.',
  },
  'network-record': {
    title: '네트워크와 가상화 교육 실습 기록',
    kind: '실습 기록',
    visibility: 'lab-record',
    details: '이력서와 실습 기록 기반입니다. 실제 playbook과 실행 로그는 확보하지 못했습니다.',
  },
});

export function getEvidence(id: string): Evidence {
  const item = (evidence as Record<string, Evidence>)[id];
  if (!item) throw new Error(`Unknown evidence id: ${id}`);
  return item;
}
