import { formatDuration, reduction } from '../lib/metrics.ts';
import * as lms from './measurements/ai-lms.ts';
import * as eka from './measurements/eka.ts';
import * as foglio from './measurements/foglio.ts';
import * as momfit from './measurements/momfit.ts';
import * as network from './measurements/network.ts';

export interface Metric {
  label: string;
  display: string;
  /** 단위 또는 값의 의미 */
  unit: string;
  /** 화면에 항상 함께 보이는 측정 조건 */
  condition: string;
  project: 'ai-lms' | 'foglio' | 'eka' | 'momfit' | 'network';
  evidenceIds: string[];
}

const [web, ai] = foglio.imageSize.rows;
const [webBuild, aiBuild] = foglio.sourceBuild.rows;
const [webDeploy, aiDeploy] = foglio.deploy.rows;
const [critical, high] = foglio.trivy.rows;
const [backend, chatbot] = momfit.podRecovery.rows;
const [manual, automated] = network.recovery.rows;
const load10 = eka.load.rows[3];
const pct = (r: { before: number; after: number }) => reduction(r.before, r.after);
const range = (r: { min: number; max: number }) => `${r.min}~${r.max}분`;

const s = lms.seconds;

const define = <K extends string>(m: Record<K, Metric>) => m;

/** Home, Projects, Resume, 상세 페이지가 공유하는 단 하나의 지표 원천. */
export const metrics = define({
  'ai-lms-test-count': {
    label: '장애 및 복구 검증',
    display: `${lms.testCount}종`,
    unit: '테스트 상위 범주 수',
    condition:
      'AI LMS 2026.12.24 교육 검증의 상위 범주입니다. 일부 하위 시나리오는 실행하지 않았습니다.',
    project: 'ai-lms',
    evidenceIds: ['ai-lms-failure-results', 'ai-lms-pr-32'],
  },
  'ai-lms-pod-ready': {
    label: 'API Pod 재생성',
    display: `${s.podReady}초`,
    unit: '삭제부터 새 Pod Ready까지',
    condition: `다른 API Pod가 실행 중인 조건입니다. 같은 구간 Web/API 실패 ${lms.failures('pod')}건.`,
    project: 'ai-lms',
    evidenceIds: ['ai-lms-failure-results', 'ai-lms-pod-probe'],
  },
  'ai-lms-rds-impact': {
    label: 'RDS 장애조치 API 영향',
    display: `약 ${s.rdsImpact}초`,
    unit: 'API 요청 실패 구간',
    condition: `Multi-AZ 강제 장애조치 중 API 실패 ${lms.sample('rds', 'api')}건. RDS 완료 이벤트까지의 시간과 다릅니다.`,
    project: 'ai-lms',
    evidenceIds: ['ai-lms-failure-results', 'ai-lms-rds-probe'],
  },
  'ai-lms-rds-event-complete': {
    label: 'RDS 장애조치 완료 이벤트',
    display: `약 ${s.rdsEventComplete}초`,
    unit: '명령부터 RDS 완료 이벤트까지',
    condition: '요청이 실패한 구간이 아니라 RDS 이벤트 기준 시간입니다.',
    project: 'ai-lms',
    evidenceIds: ['ai-lms-failure-results'],
  },
  'ai-lms-node-impact': {
    label: '노드 중지 영향',
    display: `약 ${s.nodeImpact}초`,
    unit: 'Web/API 요청 실패 구간',
    condition: `노드 2대 중 1대를 중지했을 때 Web/API 실패 ${lms.failures('node')}건.`,
    project: 'ai-lms',
    evidenceIds: ['ai-lms-failure-results', 'ai-lms-node-probe'],
  },
  'ai-lms-node-ready': {
    label: '새 노드 Ready',
    display: `약 ${s.nodeReady}초`,
    unit: '중지 명령부터 새 노드 Ready까지',
    condition: '약 15초 간격으로 확인한 값입니다. 서비스 중단 시간이 아닙니다.',
    project: 'ai-lms',
    evidenceIds: ['ai-lms-failure-results'],
  },
  'ai-lms-node-pods-running': {
    label: '전체 Pod Running',
    display: `약 ${s.nodePodsRunning}초`,
    unit: '중지 명령부터 전체 Pod Running까지',
    condition:
      '약 15초 간격으로 확인한 값입니다. 모든 서비스의 정상 동작을 확인한 시점은 아닙니다.',
    project: 'ai-lms',
    evidenceIds: ['ai-lms-failure-results'],
  },
  'ai-lms-oidc-release-success': {
    label: 'OIDC 수정 후 release',
    display: `${lms.oidcRelease.success}/${lms.oidcRelease.total}`,
    unit: '성공한 workflow 수',
    condition: 'Frontend와 Backend release의 최신 시도 기준입니다. 최초 시도는 실패했습니다.',
    project: 'ai-lms',
    evidenceIds: ['ai-lms-frontend-release', 'ai-lms-backend-release'],
  },
  'ai-lms-webhook-error-window': {
    label: '웹훅 x509 오류 구간',
    display: `약 ${s.webhookError}초`,
    unit: '내부 웹훅 오류 관측 시간',
    condition:
      '수정 전 TargetGroupBinding 갱신이 실패한 구간입니다. 사용자 요청 중단 시간이 아닙니다.',
    project: 'ai-lms',
    evidenceIds: ['ai-lms-pr-12'],
  },
  'ai-lms-rollback': {
    label: 'GitOps 롤백',
    display: formatDuration(s.rollback),
    unit: 'Revert 머지부터 Pod Ready까지',
    condition: `Web 이미지 태그 롤백 1회의 관측값입니다. 같은 구간 Web/API 실패 ${lms.failures('rollback')}건.`,
    project: 'ai-lms',
    evidenceIds: ['ai-lms-failure-results', 'ai-lms-rollback-probe'],
  },
  'ai-lms-selfheal-config': {
    label: 'Self-Heal 설정 복귀',
    display: `${s.selfhealConfig}초`,
    unit: 'replica 변경부터 설정 복귀까지',
    condition: 'API replica를 2개에서 1개로 줄인 실험의 Kubernetes 이벤트 기준입니다.',
    project: 'ai-lms',
    evidenceIds: ['ai-lms-failure-results'],
  },
  'ai-lms-selfheal-ready': {
    label: 'Self-Heal 2/2 Ready',
    display: `${s.selfhealReady}초`,
    unit: 'replica 변경부터 2/2 Ready까지',
    condition: `같은 구간 Web/API 실패 ${lms.failures('selfheal')}건.`,
    project: 'ai-lms',
    evidenceIds: ['ai-lms-failure-results', 'ai-lms-selfheal-probe'],
  },
  'ai-lms-pitr': {
    label: 'RDS 시점 복원',
    display: formatDuration(s.pitr),
    unit: '복원 요청부터 별도 DB available까지',
    condition: '3개 테이블의 건수만 비교했습니다. 서비스 전환과 전체 RTO는 측정하지 않았습니다.',
    project: 'ai-lms',
    evidenceIds: ['ai-lms-failure-results'],
  },
  'ai-lms-probe-total': {
    label: 'Web/API 관측 요청',
    display: `${lms.probeTotal.toLocaleString('en-US')}건`,
    unit: '요청 수',
    condition: lms.probe.condition,
    project: 'ai-lms',
    evidenceIds: ['ai-lms-failure-results', 'ai-lms-probe-csv'],
  },
  'ai-lms-probe-failed': {
    label: 'Web/API 실패 요청',
    display: `${lms.probeFailed}건`,
    unit: '요청 수',
    condition: lms.probe.condition,
    project: 'ai-lms',
    evidenceIds: ['ai-lms-failure-results', 'ai-lms-probe-csv'],
  },
  'ai-lms-aws-daily': {
    label: 'AWS 하루 추정 비용',
    display: `$${lms.cost.aws}`,
    unit: 'USD/일',
    condition: lms.cost.condition,
    project: 'ai-lms',
    evidenceIds: ['ai-lms-cost'],
  },
  'ai-lms-llm-daily': {
    label: 'LLM 하루 사용 비용',
    display: `$${lms.cost.llm}`,
    unit: 'USD/일',
    condition: '2026.12.22 하루의 서비스 호출 기록 기준입니다. 개발과 시연 준비 사용량입니다.',
    project: 'ai-lms',
    evidenceIds: ['ai-lms-cost'],
  },
  'ai-lms-daily-total': {
    label: '하루 비용 합계',
    display: `$${lms.cost.total}`,
    unit: 'USD/일',
    condition: 'AWS 추정값과 LLM 사용 기록을 반올림 전 값으로 더한 원본 문서의 합계입니다.',
    project: 'ai-lms',
    evidenceIds: ['ai-lms-cost'],
  },
  'foglio-apply': {
    label: 'Terraform 인프라 구축',
    display: `${foglio.apply.total}개 / ${formatDuration(foglio.apply.seconds)}`,
    unit: '리소스 수 / 소요 시간',
    condition: 'Foglio 팀 전체 리소스의 Apply 결과입니다. 네트워크는 팀원 A가 담당했습니다.',
    project: 'foglio',
    evidenceIds: ['foglio-apply-doc', 'foglio-pr-46'],
  },
  'foglio-apply-count': {
    label: 'Terraform Apply 리소스',
    display: `${foglio.apply.total}개`,
    unit: '리소스 수',
    condition: '팀 전체 리소스 수',
    project: 'foglio',
    evidenceIds: ['foglio-apply-doc'],
  },
  'foglio-image-reduction': {
    label: '컨테이너 이미지 감소',
    display: `${Math.round(pct(web))}~${Math.round(pct(ai))}%`,
    unit: '압축 크기 감소율',
    condition: `Foglio Web ${web.before}→${web.after}MB, AI ${ai.before}→${ai.after}MB. 동일 소스와 의존성, linux/amd64 기준입니다.`,
    project: 'foglio',
    evidenceIds: ['foglio-pr-49'],
  },
  'foglio-web-image-reduction': {
    label: 'Web 이미지 감소율',
    display: `${pct(web)}%`,
    unit: '압축 크기 감소율',
    condition: foglio.imageSize.condition,
    project: 'foglio',
    evidenceIds: ['foglio-pr-49'],
  },
  'foglio-ai-image-reduction': {
    label: 'AI 이미지 감소율',
    display: `${pct(ai)}%`,
    unit: '압축 크기 감소율',
    condition: foglio.imageSize.condition,
    project: 'foglio',
    evidenceIds: ['foglio-pr-49'],
  },
  'foglio-web-build-reduction': {
    label: 'Web 소스 변경 빌드 시간 감소율',
    display: `${pct(webBuild)}%`,
    unit: '빌드 시간 감소율',
    condition: foglio.sourceBuild.condition,
    project: 'foglio',
    evidenceIds: ['foglio-pr-49'],
  },
  'foglio-ai-build-reduction': {
    label: 'AI 소스 변경 빌드 시간 감소율',
    display: `${pct(aiBuild)}%`,
    unit: '빌드 시간 감소율',
    condition: foglio.sourceBuild.condition,
    project: 'foglio',
    evidenceIds: ['foglio-pr-49'],
  },
  'foglio-trivy-critical': {
    label: 'Trivy Critical',
    display: `${critical.before}→${critical.after}`,
    unit: '이미지별 취약점 수',
    condition: foglio.trivy.condition,
    project: 'foglio',
    evidenceIds: ['foglio-pr-49'],
  },
  'foglio-trivy-high': {
    label: 'Trivy High',
    display: `${high.before}→${high.after}`,
    unit: '이미지별 취약점 수',
    condition: foglio.trivy.condition,
    project: 'foglio',
    evidenceIds: ['foglio-pr-49'],
  },
  'foglio-rollback': {
    label: 'GitOps 롤백',
    display: `${aiDeploy.rollback}~${webDeploy.rollback}초`,
    unit: 'Sync→Ready 시간',
    condition: 'Foglio AI/Web 롤백의 Sync→Ready 관측값입니다. 서비스 중단 시간이 아닙니다.',
    project: 'foglio',
    evidenceIds: ['foglio-pr-67'],
  },
  'foglio-web-rollback': {
    label: 'Web 롤백',
    display: `${webDeploy.rollback}초`,
    unit: 'Sync→Ready 시간',
    condition: foglio.deploy.condition,
    project: 'foglio',
    evidenceIds: ['foglio-pr-67'],
  },
  'foglio-ai-rollback': {
    label: 'AI 롤백',
    display: `${aiDeploy.rollback}초`,
    unit: 'Sync→Ready 시간',
    condition: foglio.deploy.condition,
    project: 'foglio',
    evidenceIds: ['foglio-pr-67'],
  },
  'eka-recall': {
    label: 'Validation Recall',
    display: eka.validation.rows[0].values[0],
    unit: '평가 집합 Recall',
    condition: `Validation ${eka.validation.size}건을 ${eka.validation.runs}회 반복한 값입니다. 정의된 평가 집합 기준이며 일반화를 보장하지 않습니다.`,
    project: 'eka',
    evidenceIds: ['eka-g6'],
  },
  'eka-security': {
    label: '보안 테스트 PASS',
    display: `${eka.security.rows[0].count}/${eka.security.rows.reduce((n, r) => n + r.count, 0)}`,
    unit: '테스트 수',
    condition: `PARTIAL ${eka.security.rows[1].count}, FAIL ${eka.security.rows[2].count}, NOT_RUN ${eka.security.rows[3].count}, BLOCKED ${eka.security.rows[4].count}. 전체 통과가 아닙니다.`,
    project: 'eka',
    evidenceIds: ['eka-g6'],
  },
  'eka-rto': {
    label: '로컬 복구 RTO',
    display: `${eka.dr.restoreSeconds}초`,
    unit: '복구 스크립트 소요 시간',
    condition: 'EKA 격리 MOCK 환경의 스크립트 측정값입니다. AI 검색 복구는 제외했습니다.',
    project: 'eka',
    evidenceIds: ['eka-g7'],
  },
  'eka-smoke': {
    label: '복구 전후 smoke',
    display: eka.dr.smoke,
    unit: '통과한 검사 수',
    condition: '전후 각각의 결과. MOCK 환경에서 의도된 검색 503 포함',
    project: 'eka',
    evidenceIds: ['eka-g7'],
  },
  'eka-load-p95': {
    label: '동시 10명 p95',
    display: `${load10.p95}초`,
    unit: '응답 시간 p95',
    condition:
      '완료 요청 13건의 작은 표본에서 관찰한 한계입니다. 개선 후 재측정은 하지 않았습니다.',
    project: 'eka',
    evidenceIds: ['eka-g6'],
  },
  'eka-embedding-cpu': {
    label: 'Embedding 최대 CPU',
    display: `${eka.cpu.rows[0].value}%`,
    unit: 'CPU 사용률(100% = 1코어)',
    condition: eka.cpu.condition,
    project: 'eka',
    evidenceIds: ['eka-g6'],
  },
  'momfit-nodes': {
    label: 'K3s 클러스터',
    display: `${momfit.cluster.nodes}노드`,
    unit: 'Ready 노드 수',
    condition: 'control plane 1대와 worker 2대. 노드 고가용성 구성이 아닙니다.',
    project: 'momfit',
    evidenceIds: ['momfit-repo'],
  },
  'momfit-pod-recovery': {
    label: 'Pod 삭제 복구',
    display: `${chatbot.value}~${backend.value}초`,
    unit: '복구 시간',
    condition: 'replica 1개 Pod의 재생성 관측값입니다. 복구 중 HTTP 503 구간이 있었습니다.',
    project: 'momfit',
    evidenceIds: ['momfit-repo'],
  },
  'momfit-backend-recovery': {
    label: 'Backend Pod 복구',
    display: `${backend.value}초`,
    unit: '복구 시간',
    condition: momfit.podRecovery.condition,
    project: 'momfit',
    evidenceIds: ['momfit-repo'],
  },
  'momfit-chatbot-recovery': {
    label: 'Chatbot Pod 복구',
    display: `${chatbot.value}초`,
    unit: '복구 시간',
    condition: momfit.podRecovery.condition,
    project: 'momfit',
    evidenceIds: ['momfit-repo'],
  },
  'momfit-mysql-restore': {
    label: 'MySQL 별도 DB 복원',
    display: `${momfit.restore.mysqlTables} tables`,
    unit: '테이블 수',
    condition: '실습 백업을 별도 DB에 복원해 확인했습니다. 운영 RPO는 측정하지 않았습니다.',
    project: 'momfit',
    evidenceIds: ['momfit-repo'],
  },
  'momfit-qdrant-restore': {
    label: 'Qdrant 별도 Pod 복원',
    display: `${momfit.restore.qdrantPoints} points`,
    unit: '벡터 포인트 수',
    condition: '실습 데이터를 별도 Pod에 복원해 확인한 건수입니다.',
    project: 'momfit',
    evidenceIds: ['momfit-repo'],
  },
  'network-manual': {
    label: '수동 복구',
    display: range(manual),
    unit: '관측 범위',
    condition: network.recovery.condition,
    project: 'network',
    evidenceIds: ['network-record'],
  },
  'network-auto': {
    label: 'Ansible 복구',
    display: range(automated),
    unit: '관측 범위',
    condition: network.recovery.condition,
    project: 'network',
    evidenceIds: ['network-record'],
  },
});

export type MetricId = keyof typeof metrics;

export function getMetric(id: string): Metric {
  const metric = (metrics as Record<string, Metric>)[id];
  if (!metric) throw new Error(`Unknown metric id: ${id}`);
  return metric;
}

/** 메타데이터 문구 안의 {{metric-id}}를 지표 표시값으로 바꾼다. */
export function fill(text: string): string {
  return text.replace(/\{\{([\w-]+)\}\}/g, (_, id: string) => getMetric(id).display);
}
