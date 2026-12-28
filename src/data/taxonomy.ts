export const projectTags = ['Cloud', 'DevOps', 'AI', 'Network', 'Security', 'Automation'] as const;

export const caseCategories = [
  'Kubernetes',
  'GitOps',
  'Performance',
  'Recovery',
  'Database',
  'Automation',
] as const;

export const caseTypes = [
  'defect-fix',
  'fault-injection',
  'state-experiment',
  'performance-analysis',
  'optimization',
  'recovery-lab',
  'automation-lab',
] as const;

export const caseTypeLabel: Record<(typeof caseTypes)[number], string> = {
  'defect-fix': '실제 결함 수정',
  'fault-injection': '장애 주입 실험',
  'state-experiment': '상태 변화 실험',
  'performance-analysis': '성능 분석',
  optimization: '최적화',
  'recovery-lab': '장애 복구 실습',
  'automation-lab': '자동화 실습',
};

export const caseStatuses = [
  'verified',
  'fix-checked',
  'experiment-done',
  'analysis-only',
  'observed',
  'lab-record',
] as const;

export const caseStatusLabel: Record<(typeof caseStatuses)[number], string> = {
  verified: '조치와 검증 완료',
  'fix-checked': '조치 병합, 부분 검증',
  'experiment-done': '실험 확인 완료',
  'analysis-only': '분석 완료, 개선 미검증',
  observed: '복구 관측, 가용성 개선 미적용',
  'lab-record': '실습 기록 기반',
};
