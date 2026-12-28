/** 구조도 원본은 src/assets/diagram-sources/<id>.mmd, 렌더 결과는 public/diagrams/<id>-{light,dark}.svg */
export interface Diagram {
  title: string;
  description: string;
  note: string;
}

export const diagrams = {
  'foglio/architecture': {
    title: 'Foglio AWS 구조 개념도',
    description:
      '브라우저 요청은 Application Load Balancer를 거쳐 EKS Auto Mode의 Web, AI, Game으로 나뉜다. Web은 EBS 볼륨의 SQLite와 SES를, AI는 Bedrock을 사용한다. Terraform은 S3 상태 저장소로 AWS 리소스를 관리하고, Argo CD는 GitHub manifest와 ECR 이미지를 기준으로 세 서비스를 배포한다.',
    note: '개념도입니다. 네트워크는 팀원 A가 담당했고, 브라우저 엔드포인트는 당시 HTTP 데모였습니다. 환경은 검증 후 제거했습니다.',
  },
  'eka/platform': {
    title: '전체 서비스 개략도',
    description:
      'React UI 요청은 Caddy와 FastAPI로 들어온다. FastAPI는 Keycloak으로 인증하고 Redis에 세션을, PostgreSQL에 데이터와 권한을 둔다. 검색은 OpenSearch에서 수행하며, 근거가 확인된 경우에만 승인된 LLM으로 답변과 출처를 만든다.',
    note: '설계 개략도입니다. BM25만 사용하는 평가 조건은 임베딩과 rerank를 포함한 전체 파이프라인과 구분됩니다.',
  },
  'eka/document-pipeline': {
    title: '문서 처리 흐름',
    description:
      'PostgreSQL의 outbox를 dispatcher가 읽어 Celery worker에 작업을 넘긴다. worker는 ClamAV 검사와 격리된 파서를 거쳐 원본을 RustFS에 저장하고 OpenSearch에 색인한다.',
    note: '문서 처리를 요청 처리와 분리한 구조입니다. PostgreSQL이 기준 데이터이고 검색 인덱스는 파생 데이터입니다.',
  },
  'eka/authorization': {
    title: '인증과 검색 권한 흐름',
    description:
      '사용자는 Keycloak OIDC로 로그인하고 세션은 Redis에 저장된다. 요청마다 PostgreSQL에서 권한을 다시 확인한 뒤 허용된 문서만 검색한다. 답변을 만들기 전에 권한을 다시 확인하고, 확인할 수 없거나 근거가 부족하면 답변을 유보한다.',
    note: '권한을 확인할 수 없으면 차단하는 fail-closed 정책입니다. 관리자와 감사 역할에도 문서 읽기 권한을 자동으로 주지 않습니다.',
  },
  'momfit/cluster': {
    title: 'MomFit 클러스터 구조',
    description:
      '클라이언트 요청은 Traefik Ingress를 거쳐 worker 1의 Frontend, Backend, Chatbot으로 전달된다. Backend는 worker 2의 MySQL을, Chatbot은 worker 2의 Qdrant를 사용한다. 관리 접근은 Jump server에서 control plane으로 이어진다. Prometheus가 지표를 수집해 Grafana와 Alertmanager로 보내고 알림은 Discord로 간다.',
    note: 'control plane이 1대이고 데이터는 노드 로컬 디스크에 있습니다. 노드 장애에 대한 고가용성 구성이 아닙니다.',
  },
  'momfit/gitops-flow': {
    title: 'Frontend와 Backend 이미지 갱신 흐름',
    description:
      'develop 브랜치 변경이 GitHub Actions의 테스트와 빌드를 거쳐 GHCR에 develop-N 이미지로 올라간다. Flux가 가장 큰 번호의 태그를 골라 Git main에 기록하고 Kustomization이 클러스터에 반영한다.',
    note: '자동 갱신 대상은 Frontend와 Backend뿐입니다. Chatbot과 Qdrant는 고정 태그이고 MySQL 등 일부 구성은 이 흐름에 포함되지 않습니다.',
  },
  'aws-infrastructure/multi-az': {
    title: 'Multi-AZ 개념도',
    description:
      '사용자 요청은 ALB를 거쳐 두 가용 영역의 EC2로 분산된다. Auto Scaling Group이 AMI로 두 영역의 인스턴스를 만들고, 인스턴스는 S3에 이미지를, DynamoDB에 결과를 저장한다. CloudWatch 알람이 Auto Scaling Group과 연결된다.',
    note: '교육 실습의 개념도입니다. 확인되지 않은 subnet, NAT, 라우팅 상세는 넣지 않았습니다.',
  },
  'network/topology': {
    title: '본사와 지사 네트워크, 가상화 개념도',
    description:
      '본사와 지사 네트워크가 OSPF core에 연결되고 core는 BGP, ZBF, HSRP 구성으로 이어진다. core 아래의 VMware VDS에 ESXi 2대가 연결되고 vCenter가 DRS와 HA를 관리한다. Ansible이 네트워크 장비 설정을 복구한다.',
    note: '팀 전체 개념도입니다. 본인은 VMware 가상화와 Ansible을, 팀은 네트워크 설계를 담당했습니다.',
  },
} satisfies Record<string, Diagram>;

export type DiagramId = keyof typeof diagrams;
