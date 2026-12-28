export const profile = {
  name: '이상준',
  nameEn: 'Sangjun Lee',
  role: 'Cloud & Infrastructure Engineer',
  github: 'https://github.com/junk1901',
  site: 'https://junk1901.github.io',
  /** 공개 동의를 받은 뒤에만 값을 넣는다. null이면 어디에도 표시하지 않는다. */
  email: null as string | null,
  /** 공개용 PDF를 public/resume/에 넣은 뒤 경로를 적는다. null이면 버튼을 숨긴다. */
  resumePdf: null as string | null,
  updatedAt: '2026-12-28',
};

export const journey = [
  {
    period: '2020.03–2025.02',
    title: 'Software Foundation',
    body: '신구대학교 IT소프트웨어 전문학사. 개발, 데이터베이스, 컴퓨터 기초를 익혔습니다.',
  },
  {
    period: '2025.01–2025.07',
    title: 'Traditional Infrastructure',
    body: 'Cisco 네트워크, Linux, VMware 가상화, Ansible을 실습했습니다.',
    href: '/projects/network/',
  },
  {
    period: '2025.06–2025.07',
    title: 'AWS Cloud',
    body: 'ALB, ASG, Multi-AZ, CloudWatch 기반 인프라를 실습했습니다.',
  },
  {
    period: '2025.04–2026.08',
    title: 'Computer Engineering',
    body: '학점은행제로 컴퓨터공학 공학사를 취득했습니다.',
  },
  {
    period: '2026.09–현재',
    title: 'Cloud & AI Training',
    body: 'SeSAC 동대문 4기 기업연계형 AI서비스·클라우드 실무 과정에 참여하고 있습니다.',
  },
  {
    period: '2026.10',
    title: 'Kubernetes Operations',
    body: 'MomFit에서 K3s, Flux CD, 모니터링과 복구를 다뤘습니다.',
    href: '/projects/momfit/',
  },
  {
    period: '2026.11–2026.12',
    title: 'AI Platform',
    body: 'Enterprise Knowledge AI에서 RAG, 접근 제어, 성능, 백업을 다뤘습니다.',
    href: '/projects/eka/',
  },
  {
    period: '2026.12',
    title: 'Cloud Native Infrastructure',
    body: 'Foglio에서 AWS EKS, Terraform, Argo CD와 배포 검증을 다뤘습니다.',
    href: '/projects/foglio/',
  },
  {
    period: '2026.12',
    title: 'Cloud Reliability & AI Infrastructure',
    body: 'AI LMS에서 EKS와 GitOps 기반 배포, Multi-AZ 구성, AI 워크로드, 관측 환경 및 장애·복구 시나리오를 검증했습니다.',
    href: '/projects/ai-lms/',
  },
];

export const approach = [
  { title: 'Understand', body: '서비스 요구사항과 장애가 미치는 영향을 파악합니다.' },
  { title: 'Design', body: '데이터와 네트워크 흐름, 구성 요소의 책임, 제약 사항을 정리합니다.' },
  { title: 'Automate', body: '선언적 구성과 반복 가능한 작업으로 환경을 구축합니다.' },
  { title: 'Validate', body: '정상 흐름과 비정상 흐름을 테스트하고 수치와 로그를 확인합니다.' },
  { title: 'Improve', body: '한계와 원인을 문서화하고 후속 개선 방향을 정합니다.' },
];
