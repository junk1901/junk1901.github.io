import { formatDuration, reduction } from '../lib/metrics.ts';
import * as aws from './measurements/aws-infrastructure.ts';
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
  project: 'foglio' | 'eka' | 'momfit' | 'aws-infrastructure' | 'network';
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

const define = <K extends string>(m: Record<K, Metric>) => m;

/** Home, Projects, Resume, 상세 페이지가 공유하는 단 하나의 지표 원천. */
export const metrics = define({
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
  'aws-response': {
    label: '서비스 응답 관측',
    display: aws.recovery.response,
    unit: '관측 시간',
    condition: '실습 기록 기반입니다. 전체 중단 시간이나 SLA로 해석하지 않습니다.',
    project: 'aws-infrastructure',
    evidenceIds: ['aws-record'],
  },
  'aws-replacement': {
    label: '교체 인스턴스 생성',
    display: aws.recovery.replacement,
    unit: '관측 시간',
    condition: '실습 기록 기반입니다. healthy 도달 시점은 확인되지 않았습니다.',
    project: 'aws-infrastructure',
    evidenceIds: ['aws-record'],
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
