export const apply = {
  total: 43,
  seconds: 554,
  byStack: [
    { stack: '네트워크', count: 15 },
    { stack: 'IAM', count: 12 },
    { stack: 'ECR', count: 8 },
    { stack: 'EKS', count: 6 },
    { stack: 'Pod Identity', count: 2 },
  ],
} as const;

export const imageSize = {
  unit: 'MB',
  condition: '동일 소스와 의존성, linux/amd64, 압축 이미지 크기',
  rows: [
    { target: 'Web', before: 499, after: 89.1 },
    { target: 'AI', before: 490, after: 83.8 },
  ],
} as const;

export const sourceBuild = {
  unit: '초',
  condition: '소스 변경 후 재빌드, 측정된 빌드 조건에 한정',
  rows: [
    { target: 'Web', before: 36.4, after: 3.8 },
    { target: 'AI', before: 33.3, after: 5.6 },
  ],
} as const;

export const trivy = {
  condition: 'Web과 AI 이미지 각각의 스캔 결과, 스캔 시점 기준',
  rows: [
    { severity: 'Critical', before: 5, after: 0 },
    { severity: 'High', before: 487, after: 56 },
  ],
} as const;

export const deploy = {
  condition: 'Argo CD Sync부터 Ready까지. 서비스 중단 시간이 아님',
  rows: [
    { target: 'Web', rollout: 23, rolloutApprox: false, rollback: 15 },
    { target: 'AI', rollout: 19, rolloutApprox: true, rollback: 10 },
  ],
} as const;

export const verification = { browser: '9/9', prometheus: '9/9' } as const;
