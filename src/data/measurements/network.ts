export const recovery = {
  unit: '분',
  condition: '교육 실습의 절차 비교. 반복 횟수와 정확한 측정 로그 미확보',
  rows: [
    { target: '수동 복구', min: 10, max: 15 },
    { target: 'Ansible 복구', min: 2, max: 3 },
  ],
} as const;
