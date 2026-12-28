export type EvidenceVisibility = 'public' | 'private' | 'lab-record' | 'pending';

export interface Evidence {
  title: string;
  kind: 'Repository' | 'Pull Request' | '문서' | '코드' | '테스트' | 'CI 실행' | '실습 기록';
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
export const LMS_ORG = 'https://github.com/CCCR-Semi-Proj';
export const MOMFIT_REPO = 'https://github.com/samzo-3/momfit-infra';

const lms = (
  kind: Evidence['kind'],
  title: string,
  details: string,
  path: string,
  repo = 'lms_infra',
): Evidence => ({ title, kind, details, visibility: 'public', url: `${LMS_ORG}/${repo}${path}` });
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
  'ai-lms-repo': lms(
    'Repository',
    'AI LMS 인프라 저장소',
    'README의 구성도, 가용성, 운영 설명',
    '',
  ),
  'ai-lms-failure-results': lms(
    '문서',
    '장애 테스트 결과서',
    '8종 테스트의 시각, 결과, 예상과 달랐던 점',
    '/blob/main/docs/failure-test-results.md',
  ),
  'ai-lms-pr-32': lms('Pull Request', 'PR 32', '장애 테스트 측정값과 종료 후 상태', '/pull/32'),
  'ai-lms-probe-csv': lms(
    '테스트',
    '연속 측정 원본 (CSV)',
    'Web, API, 튜터 요청별 시각과 상태',
    '/blob/main/docs/failure-test/all-1224-103206.csv',
  ),
  'ai-lms-pod-probe': lms(
    '테스트',
    'Pod 종료 측정 요약',
    'Web/API와 튜터 요청 표본',
    '/blob/main/docs/failure-test/pod-delete-1224-103326.txt',
  ),
  'ai-lms-hitl-probe': lms(
    '테스트',
    'HITL 재개 측정 요약',
    'Pod 교체 중 Web/API 요청 표본',
    '/blob/main/docs/failure-test/hitl-1224-104717.txt',
  ),
  'ai-lms-rollback-probe': lms(
    '테스트',
    '롤백 측정 요약',
    '롤백 구간 Web/API 요청 표본',
    '/blob/main/docs/failure-test/rollback-1224-105237.txt',
  ),
  'ai-lms-node-probe': lms(
    '테스트',
    '노드 중지 측정 요약',
    'Web/API와 튜터 요청 표본',
    '/blob/main/docs/failure-test/node-stop-1224-110535.txt',
  ),
  'ai-lms-rds-probe': lms(
    '테스트',
    'RDS 장애조치 측정 요약',
    'Web/API와 튜터 요청 표본',
    '/blob/main/docs/failure-test/rds-failover-1224-105519.txt',
  ),
  'ai-lms-selfheal-probe': lms(
    '테스트',
    'Self-Heal 측정 요약',
    '설정 복구 구간 Web/API 요청 표본',
    '/blob/main/docs/failure-test/self-heal-1224-103505.txt',
  ),
  'ai-lms-cost': lms(
    '문서',
    '하루 운영 비용표',
    'AWS 추정, LLM 사용 기록, 청구 내역의 구분',
    '/blob/main/docs/cost.md',
  ),
  'ai-lms-pr-3': lms(
    'Pull Request',
    'PR 3',
    'Helm 앱 차트, 환경별 values, Argo CD Application',
    '/pull/3',
  ),
  'ai-lms-pr-5': lms('Pull Request', 'PR 5', 'GitHub OIDC 신뢰 조건 수정과 plan 결과', '/pull/5'),
  'ai-lms-pr-6': lms('Pull Request', 'PR 6', 'AWS 환경에서 web, api, seed 활성화', '/pull/6'),
  'ai-lms-pr-8': lms('Pull Request', 'PR 8', '훅 Job의 ServiceAccount 참조 제거', '/pull/8'),
  'ai-lms-pr-11': lms('Pull Request', 'PR 11', '모니터링 스택과 시스템 상태 연동', '/pull/11'),
  'ai-lms-pr-12': lms('Pull Request', 'PR 12', 'ALB Controller 웹훅 인증서 유지', '/pull/12'),
  'ai-lms-pr-14': lms(
    'Pull Request',
    'PR 14',
    '임베딩 Lambda와 업로드 권한, 버킷 설정',
    '/pull/14',
  ),
  'ai-lms-pr-17': lms('Pull Request', 'PR 17', 'RDS Multi-AZ 전환', '/pull/17'),
  'ai-lms-pr-18': lms('Pull Request', 'PR 18', '오류 진단 대시보드', '/pull/18'),
  'ai-lms-pr-19': lms('Pull Request', 'PR 19', 'SSM 터널과 팀원별 DB 계정', '/pull/19'),
  'ai-lms-pr-20': lms(
    'Pull Request',
    'PR 20',
    '로그 그룹, CloudWatch 알람, 이메일 알림',
    '/pull/20',
  ),
  'ai-lms-pr-21': lms('Pull Request', 'PR 21', '앱 로그 전송과 Slack 알림', '/pull/21'),
  'ai-lms-pr-24': lms('Pull Request', 'PR 24', '하루 운영 비용표 작성', '/pull/24'),
  'ai-lms-pr-26': lms('Pull Request', 'PR 26', 'LiteLLM 프록시 이미지와 차트', '/pull/26'),
  'ai-lms-pr-27': lms('Pull Request', 'PR 27', 'LiteLLM 프록시 활성화', '/pull/27'),
  'ai-lms-pr-28': lms('Pull Request', 'PR 28', 'api와 review-worker를 프록시에 연결', '/pull/28'),
  'ai-lms-pr-29': lms('Pull Request', 'PR 29', 'Web 2개 AZ 분산과 PDB', '/pull/29'),
  'ai-lms-pr-30': lms('Pull Request', 'PR 30', '롤백 실험용 앞 버전 배포', '/pull/30'),
  'ai-lms-pr-31': lms('Pull Request', 'PR 31', '앞 버전 배포 되돌리기', '/pull/31'),
  'ai-lms-pr-33': lms(
    'Pull Request',
    'PR 33',
    '리소스 삭제 순서 문서 (삭제 실행 기록 아님)',
    '/pull/33',
  ),
  'ai-lms-pr-34': lms('Pull Request', 'PR 34', 'README 구성도', '/pull/34'),
  'ai-lms-frontend-release': lms(
    'CI 실행',
    'Frontend release 실행',
    '최신 시도의 단계별 상태',
    '/actions/runs/50941474104',
    'lms_frontend',
  ),
  'ai-lms-backend-release': lms(
    'CI 실행',
    'Backend release 실행',
    '최신 시도의 단계별 상태',
    '/actions/runs/50941441589',
    'lms_backend',
  ),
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
