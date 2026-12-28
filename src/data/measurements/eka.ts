export const load = {
  condition: '15초 warmup 후 60초 측정, 합성 문서 20개와 80 chunks, Caddy와 동시 색인 제외',
  rows: [
    { users: 1, completed: 9, p50: 7.75, p95: 10.93 },
    { users: 3, completed: 14, p50: 10.41, p95: 24.38 },
    { users: 5, completed: 11, p50: 25.87, p95: 41.54 },
    { users: 10, completed: 13, p50: 26.07, p95: 68.86 },
  ],
} as const;

export const cpu = {
  unit: '%',
  condition: '동시 사용자 10명 조건의 컨테이너별 최대 CPU 사용률. 100%가 CPU 코어 1개',
  rows: [
    { target: 'Embedding', value: 1457.6 },
    { target: 'API', value: 92.6 },
    { target: 'OpenSearch', value: 54 },
    { target: 'PostgreSQL', value: 23.6 },
    { target: 'Redis', value: 12.5 },
  ],
} as const;

export const security = {
  condition: '정의한 보안 테스트 120개의 상태 분포. 전체 통과를 뜻하지 않음',
  rows: [
    { status: 'PASS', count: 75 },
    { status: 'PARTIAL', count: 6 },
    { status: 'FAIL', count: 0 },
    { status: 'NOT_RUN', count: 34 },
    { status: 'BLOCKED', count: 5 },
  ],
} as const;

export const validation = {
  size: 60,
  runs: 3,
  rows: [
    { metric: 'Recall', values: ['98.78%', '98.78%', '98.78%'] },
    { metric: 'Faithfulness', values: ['100%', '100%', '100%'] },
    { metric: 'Citation precision', values: ['100%', '100%', '100%'] },
    { metric: 'Citation coverage', values: ['98.53%', '100%', '100%'] },
    { metric: 'Fact correctness', values: ['82.93%', '82.93%', '82.93%'] },
    { metric: 'Abstention', values: ['100%', '100%', '100%'] },
    { metric: 'Wrong abstention', values: ['2.44%', '2.44%', '2.44%'] },
    { metric: 'System failures', values: ['6', '6', '6'] },
  ],
} as const;

export const locked = {
  size: 60,
  runs: 3,
  rows: [
    { metric: 'Recall', values: ['100%', '100%', '100%'] },
    { metric: 'Citation precision', values: ['100%', '97.22%', '100%'] },
    { metric: 'Citation coverage', values: ['98.61%', '95.83%', '100%'] },
    { metric: 'Fact correctness', values: ['83.72%', '82.17%', '79.07%'] },
    { metric: 'Wrong abstention', values: ['13.95%', '13.95%', '13.95%'] },
  ],
} as const;

export const dr = {
  condition: 'Windows Docker Desktop 로컬 격리 환경(16 CPU / 15 GiB), MOCK 검색(OpenSearch 없음)',
  readySeconds: 178,
  backupSeconds: 25,
  volumeRemoveSeconds: 9,
  restoreSeconds: 79,
  restoreWallSeconds: 85,
  smoke: '49/49',
  smokeCount: 49,
  grants: '170/170',
} as const;
