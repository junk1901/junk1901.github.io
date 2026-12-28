/** 2026-12-24 장애 테스트의 요청 표본. [실패, 전체]. 튜터는 웹·API와 섞지 않는다. */
type Sample = readonly [failed: number, total: number];
interface Experiment {
  web: Sample;
  api: Sample;
  tutor?: Sample;
}

export const experiments = {
  pod: { web: [0, 86], api: [0, 86], tutor: [0, 15] },
  hitl: { web: [0, 82], api: [0, 82] },
  rollback: { web: [0, 119], api: [0, 119] },
  node: { web: [2, 176], api: [4, 176], tutor: [1, 21] },
  rds: { web: [0, 132], api: [14, 132], tutor: [1, 3] },
  selfheal: { web: [0, 39], api: [0, 39] },
} as const satisfies Record<string, Experiment>;

const text = ([failed, total]: Sample) => `${failed}/${total}`;

/** 웹과 API를 합한 실패/전체 */
export const failures = (id: keyof typeof experiments) => {
  const { web, api } = experiments[id];
  return text([web[0] + api[0], web[1] + api[1]]);
};
export const sample = (id: keyof typeof experiments, target: keyof Experiment) => {
  const s = (experiments[id] as Experiment)[target];
  return s ? text(s) : '미측정';
};

/** 38분 연속 관측 전체. 개별 실험 구간의 합이 아니다. */
export const probe = {
  web: [2, 2304],
  api: [18, 2304],
  condition: '2026.12.24 약 38분 동안 Web과 API를 1초 간격으로 호출한 결과. AI 튜터 제외, SLA 아님',
} as const;
export const probeTotal = probe.web[1] + probe.api[1];
export const probeFailed = probe.web[0] + probe.api[0];
export const probeRate = (((probeTotal - probeFailed) / probeTotal) * 100).toFixed(2);

/** 초 단위. 시작점과 끝점이 서로 다르므로 값끼리 비교하지 않는다. */
export const seconds = {
  podReady: 24,
  nodeImpact: 6,
  nodeReady: 76,
  nodePodsRunning: 125,
  rdsImpact: 14,
  rdsEventComplete: 63,
  rollbackSync: 62,
  rollback: 114,
  selfhealConfig: 1,
  selfhealReady: 20,
  pitr: 1421,
  webhookError: 20,
} as const;

export const testCount = 8;
export const oidcRelease = { success: 2, total: 2 } as const;

export const cost = {
  condition:
    '2026.12.23 서울 리전 온디맨드 단가로 24시간 운영을 계산한 추정값. 부가세와 크레딧 제외',
  aws: 14.15,
  llm: 1.42,
  total: 15.58,
  rows: [
    { target: 'EKS 워커 2대', value: 4.99 },
    { target: 'RDS Multi-AZ', value: 2.45 },
    { target: 'EKS control plane', value: 2.4 },
    { target: 'NAT Gateway', value: 1.42 },
    { target: 'control plane 로그', value: 1.32 },
    { target: 'ALB', value: 0.54 },
    { target: '나머지', value: 1.03 },
  ],
} as const;
