export interface OverviewTab {
  step: string;
  label: string;
  title: string;
  description: string;
  fieldWork: string;
  relatedSubjects: string;
}

export interface CurriculumSubject {
  name: string;
  hours: string;
  isProject?: boolean;
  details: string;
}

export interface CurriculumStep {
  stepLabel: string;
  title: string;
  subtitle: string;
  subjects: CurriculumSubject[];
}

export interface GlossaryItem {
  term: string;
  subTerm: string;
  category:
    | '클라우드·인프라'
    | '컨테이너·DevOps'
    | '모니터링·장애대응'
    | 'AI 서비스'
    | '직무·제도';
  description: string;
  sourceCourse: string;
}

export const HERO_KPI_CARDS = [
  { value: '1,000', unit: 'H', label: '총 훈련시간 · 약 6개월', highlight: false },
  { value: '320', unit: 'H', label: '프로젝트 2개 (전체의 32%)', highlight: false },
  { value: '49', unit: '명', label: '참여기업 11개사 채용약정', highlight: false },
  { value: '80', unit: '%+', label: '기관 최근 3년·5년 평균 취업률', highlight: true },
];

export const OVERVIEW_TABS: OverviewTab[] = [
  {
    step: '01',
    label: '환경 구성',
    title: '서버·네트워크·저장소 구축 및 점검',
    description:
      'Linux·Windows Server 설치와 설정, DNS·Web·DB 서비스 구성, VLAN·라우팅·방화벽·VPN, RAID·LVM 기반 저장소와 백업까지 운영환경의 바닥을 만드는 단계입니다.',
    fieldWork: '기본 환경 구성 · 설치 · 설정 · 테스트',
    relatedSubjects: '클라우드 운영 환경 구성 실무, Linux 서버 운영, 하이브리드 클라우드 네트워크',
  },
  {
    step: '02',
    label: '배포',
    title: '컨테이너·CI/CD·GitOps 기반 서비스 배포',
    description:
      'Docker 이미지 빌드와 Harbor 사내 레지스트리 관리, Kubernetes·EKS 클러스터 배포 및 ArgoCD 기반 GitOps 파이프라인으로 변경사항을 안전하게 반영하는 단계입니다.',
    fieldWork: '배포 지원 · 이미지 관리 · 변경 적용 및 롤백',
    relatedSubjects:
      '컨테이너 오케스트레이션 플랫폼 운영, GitOps 기반 AI 서비스 운영환경 배포 자동화',
  },
  {
    step: '03',
    label: '운영상태 확인',
    title: '로그 수집·메트릭 모니터링·AI 자원 점검',
    description:
      'Fluentd·Logstash와 Prometheus·Grafana 대시보드로 서버, 컨테이너, LLM 서비스의 응답 지연과 CPU·GPU·메모리 상태를 상시 확인하는 단계입니다.',
    fieldWork: '상태 모니터링 · 로그 확인 · 임계치 알림 점검',
    relatedSubjects: '클라우드 인프라 로그 수집 및 메트릭 기반 운영 모니터링, LLM 서비스 모니터링',
  },
  {
    step: '04',
    label: '장애 대응',
    title: '장애 원인 추적·트래픽 제어·고가용성 복구',
    description:
      '트래픽 급증, 배포 실패, 자원 부족 상황에서 로그·메트릭으로 장애 구간을 찾고 Istio 트래픽 제어, 롤백, 오토스케일링 및 HA/DR 복구 절차를 수행합니다.',
    fieldWork: '장애 접수 · 로그 확인 · 복구 및 재발 방지 조치',
    relatedSubjects: 'AI 서비스 트래픽 제어 및 고가용성 장애복구 실무, 1·2차 프로젝트',
  },
  {
    step: '05',
    label: '운영문서 작성',
    title: '아키텍처·절차서·장애 분석 보고서 작성',
    description:
      '시스템 구성도, 구축 결과보고서, 배포·복구 절차서, 장애 분석 보고서(트러블슈팅)와 HIWARE 작업로그 기반 운영통제 문서를 현업 표준에 맞춰 작성합니다.',
    fieldWork: '운영 매뉴얼 · 점검표 · 장애 분석 보고서 작성',
    relatedSubjects: '1차 프로젝트, 2차 프로젝트 산출물, 운영통제(HIWARE) 실습',
  },
];

export const OVERVIEW_PILLARS = [
  {
    kicker: '기존 과정 재편',
    title: '2년 운영 결과로 다시 설계',
    description:
      '「KT클라우드와 NHN Cloud로 완성하는 클라우드 엔지니어 양성」(누적 양성 259명, 2025년 성과평가 B·증원)의 운영 결과를 분석해, 범용 인프라 교육을 클라우드 운영 중심으로 재편했습니다.',
  },
  {
    kicker: "AI는 '운영 대상'",
    title: 'AI 모델 개발이 아닌, AI 서비스 운영',
    description:
      'LLM·RAG 서비스는 클라우드 위에서 배포·모니터링·자원 점검·장애 대응이 필요한 운영 대상으로 다룹니다. 직종은 디지털 전략산업 분야 중 클라우드입니다.',
  },
  {
    kicker: "보안은 '운영통제'",
    title: '계정·접근권한·작업로그 관리',
    description:
      '운영보안 수요는 별도 보안 과정이 아니라 클라우드 운영자가 매일 하는 계정관리, 접근권한 관리, 작업로그 확인으로 반영했습니다(HIWARE 실습).',
  },
];

export const CURRICULUM_STEPS: CurriculumStep[] = [
  {
    stepLabel: 'STEP 1',
    title: '클라우드 운영 기반',
    subtitle: '1~2개월차 · 336H',
    subjects: [
      {
        name: '클라우드 운영 환경 구성 실무',
        hours: '88H',
        details:
          '서버·네트워크 기본 구조 이해, OS 설치 및 초기 환경 설정, DNS·Web·WAS·DB 기초 연동과 서비스 점검 절차를 실습합니다.',
      },
      {
        name: 'Linux 기반 서버 및 서비스 운영',
        hours: '80H',
        details:
          'Linux 계정·권한·프로세스·패키지·방화벽 관리와 셸 스크립트를 활용한 서버 정기 점검 및 서비스 운영 실습을 진행합니다.',
      },
      {
        name: '데이터 저장소 및 백업 운영',
        hours: '40H',
        details:
          'RAID·LVM 스토리지 구성, NFS 공유 저장소 연동, 데이터 백업·스냅샷 정책 수립 및 장애 시 복구 검증을 수행합니다.',
      },
      {
        name: '인프라 운영 자동화 실무',
        hours: '32H',
        details:
          'Ansible 플레이북 작성을 통해 다수 서버의 패키지 설치, 환경설정 표준화, 반복 운영 작업 자동화를 구현합니다.',
      },
      {
        name: '하이브리드 클라우드 네트워크 구축 및 운영',
        hours: '96H',
        details:
          'VLAN·라우팅·방화벽 정책 설계와 IPSec VPN 터널링을 통해 사내 프라이빗 망과 퍼블릭 클라우드 간 안전한 연결을 구축합니다.',
      },
    ],
  },
  {
    stepLabel: 'STEP 2',
    title: '플랫폼 운영 · 1차 프로젝트',
    subtitle: '3~4개월차 · 272H',
    subjects: [
      {
        name: '프라이빗 클라우드 플랫폼 구축',
        hours: '40H',
        details:
          'ESXi · vSphere 기반 가상화 서버 풀을 구성하고 VM 생성, 자원 할당, 네트워크 및 스토리지 연동을 실습합니다.',
      },
      {
        name: '컨테이너 오케스트레이션 플랫폼 운영',
        hours: '88H',
        details:
          'Docker 컨테이너 이미지 빌드, Harbor 사내 레지스트리 운영, Kubernetes 클러스터 Pod·Deployment·Service·RBAC 관리를 익힙니다.',
      },
      {
        name: '클라우드 인프라 로그 수집 및 메트릭 기반 운영 모니터링',
        hours: '24H',
        details:
          'Fluentd/Logstash 로그 파이프라인과 Prometheus·Grafana 대시보드를 구성해 시스템 임계치 알림 및 이상 징후를 추적합니다.',
      },
      {
        name: '1차 프로젝트 · Private Cloud Platform 구축',
        hours: '120H',
        isProject: true,
        details:
          '사내 업무서비스(전자결재, LMS, 헬프데스크 중 1개)를 프라이빗 클라우드에 구축하고 Git·Harbor·Docker·Ansible 기반 배포 및 백업·장애대응 산출물을 완성합니다.',
      },
    ],
  },
  {
    stepLabel: 'STEP 3',
    title: '퍼블릭 클라우드 · AI 서비스 운영',
    subtitle: '4~5개월차 · 176H',
    subjects: [
      {
        name: 'GitOps 기반 AI 서비스 운영환경 배포 자동화',
        hours: '40H',
        details:
          'GitHub Actions CI와 ArgoCD 기반 GitOps 워크플로우를 구축해 Ollama·LLM·RAG 서비스 컨테이너의 무중단 배포 및 즉시 롤백을 구현합니다.',
      },
      {
        name: 'AWS 클라우드 인프라 구축',
        hours: '48H',
        details:
          'Terraform IaC를 활용해 AWS VPC, 서브넷, ALB, EC2, IAM 및 관리형 Kubernetes(EKS) 운영 환경을 코드로 구축합니다.',
      },
      {
        name: 'LLM 서비스 모니터링',
        hours: '48H',
        details:
          'AI API 응답 지연(Latency), 토큰 처리량, GPU·메모리 자원 사용률 모니터링 및 AIOps 기반 이상 징후 탐지 대시보드를 운영합니다.',
      },
      {
        name: 'AI 서비스 트래픽 제어 및 고가용성 장애복구 실무',
        hours: '40H',
        details:
          'Istio 서비스 메시 기반 카나리 배포·트래픽 분산, 오토스케일링, 다중 AZ 고가용성(HA) 및 재해복구(DR) 시나리오를 훈련합니다.',
      },
    ],
  },
  {
    stepLabel: 'STEP 4',
    title: '2차 프로젝트 · 고도화',
    subtitle: '6개월차 · 200H + 재량 16H',
    subjects: [
      {
        name: '2차 프로젝트 · 하이브리드 클라우드 기반 AI 서비스 호스팅 및 통합 관제 아키텍처 구축',
        hours: '200H',
        isProject: true,
        details:
          '구축·배포·운영 검증(160H) + 고도화 및 문서화(40H)로 진행되며, 프라이빗·AWS 하이브리드 환경에 LLM·RAG 서비스를 배포하고 통합 관제 및 장애복구 체계를 완성합니다.',
      },
      {
        name: '재량교과 · 현장실무',
        hours: '16H',
        details:
          '입학·수료 행사, 참여기업 현업 실무자 특강, 기업 현장 견학, 이력서·면접 대비 취업특강으로 구성됩니다.',
      },
    ],
  },
];

export const PROJECT_META_ROWS = [
  {
    label: '팀 구성',
    value: '팀당 3~6명. PM·인프라·배포자동화·모니터링·장애대응·문서화 역할을 학습수준과 희망직무를 고려해 배정',
  },
  {
    label: '점검 시점',
    value: '사전 기획 보고(착수 후 10% 이내) → 중간점검(50% 내외) → 최종발표(종료 전)',
  },
  {
    label: '현업 참여',
    value: '참여기업 멘토가 요구사항·기술구성·산출물을 단계별로 검토. ㈜에스엠인포메이션 제공 RFP를 비식별화해 과업 설계에 활용',
  },
  {
    label: '평가',
    value: '전담 교강사 주관, 참여기업 멘토·기술자문위원·동료평가 의견 반영. 기술구현, 실무 적용성, 문제해결 과정, 협업, 문서화, 발표 및 질의응답',
  },
];

export const PERFORMABLE_TASKS = [
  {
    num: '01',
    title: '설치 → 설정 → 테스트',
    desc: '고객사·사내 환경에 서버, 네트워크, 솔루션을 설치하고 정상 동작을 확인',
  },
  {
    num: '02',
    title: '배포 지원 → 결과 확인 → 문제 대응',
    desc: '컨테이너 이미지를 Kubernetes·EKS에 배포하고 GitOps로 변경·롤백',
  },
  {
    num: '03',
    title: '장애 접수 → 로그 확인 → 조치 보고',
    desc: '로그·메트릭으로 장애 구간을 찾고 조치 결과를 보고서로 작성',
  },
  {
    num: '04',
    title: 'AI 서비스 운영 점검',
    desc: 'LLM 서비스 응답시간, CPU·GPU 자원, 트래픽을 확인하고 고가용성 구성 유지',
  },
  {
    num: '05',
    title: '운영통제',
    desc: '계정·접근권한·작업로그를 관리하고 감사 대응 자료 준비',
  },
];

export const PORTFOLIO_DELIVERABLES = [
  { icon: 'grid', label: '시스템 구성도' },
  { icon: 'file', label: '구축 결과보고서' },
  { icon: 'alert', label: '장애 분석 보고서' },
  { icon: 'list', label: '운영 매뉴얼·점검표' },
  { icon: 'refresh', label: '배포·복구 절차서' },
  { icon: 'check', label: '트러블슈팅 사례' },
];

export const JOB_ROLES = [
  {
    tier: 'Main',
    isMain: true,
    title: '클라우드 플랫폼 운영 엔지니어',
    desc: 'Kubernetes·클라우드 기반 서비스 플랫폼의 배포, 상태 확인, 자원 관리',
  },
  {
    tier: 'Main',
    isMain: true,
    title: '클라우드 운영 엔지니어',
    desc: '프라이빗·퍼블릭 클라우드 자원 구성, 운영 점검, 장애 대응',
  },
  {
    tier: 'Main',
    isMain: true,
    title: '시스템 인프라 엔지니어',
    desc: '서버·네트워크·스토리지·가상화 구축과 유지관리',
  },
  {
    tier: 'Extend',
    isMain: false,
    title: 'DevOps 운영 엔지니어',
    desc: 'CI/CD·GitOps 파이프라인 운영, 배포 자동화, 변경관리',
  },
  {
    tier: 'Extend',
    isMain: false,
    title: '솔루션 기술지원 엔지니어',
    desc: '고객사 솔루션 설치·연동·시험, 원격·현장 기술지원',
  },
];

export const COMPANY_TYPES = [
  '클라우드 MSP',
  '시스템 통합(SI) 및 운영기업',
  '인프라 구축기업',
  '운영통제·접근권한 관리 솔루션 기업',
  'AI 서비스 운영 인프라 기업',
];

export const OUTCOMES_REGION_DATA = [
  { year: '2024', baseline: 50.4, kiei: 75.8, diff: '+25.4%p' },
  { year: '2025', baseline: 52.3, kiei: 84.8, diff: '+32.5%p' },
  { year: '2026', baseline: 53.1, kiei: 85.4, diff: '+32.3%p' },
];

export const OUTCOMES_NCS_DATA = [
  { year: '2024', baseline: 65.1, kiei: 81.2, diff: '+16.1%p' },
  { year: '2025', baseline: 65.6, kiei: 89.4, diff: '+23.8%p' },
  { year: '2026', baseline: 68.5, kiei: 100, diff: '+31.5%p' },
];

export const PARTNER_STATS = [
  { value: '11', label: '채용약정 참여기업' },
  { value: '49명', label: '채용약정 인원' },
  { value: '11명', label: '참여기업 프로젝트 멘토' },
  { value: '213', label: '최근 3년 고유 취업처' },
];

export const PARTNER_COMPANIES = [
  {
    name: '㈜에스엠인포메이션',
    description:
      '공공 AI·공공시스템·금융권 클라우드 사업 RFP와 구축사례 제공, 클라우드 구축·운영 특강, 산출물 피드백',
  },
  {
    name: '㈜진인프라',
    description:
      'AI 서비스 플랫폼 운영 인프라 특강·멘토링, 고성능 CPU·GPU 클라우드 자원 지원(협의), 현장 견학',
  },
  {
    name: '㈜넷앤드',
    description:
      'HIWARE 솔루션 기증 — 서버·네트워크·DB·AD 접근권한 관리와 작업로그 확인 실습, 운영통제 멘토링',
  },
  {
    name: '㈜시큐다임',
    description:
      'PBL 경험 기반 프로젝트 문제 설정, 수행범위, 팀별 과제와 결과물 구성 검토',
  },
  {
    name: '대신통신기술㈜',
    description:
      '2006년 이후 장기 협력, 누적 100명 이상 기관 출신 인력 채용. 신입 엔지니어 초기 업무·온보딩·기술면접 연계',
  },
];

export const INFRA_FACILITIES = [
  {
    tag: 'Facility',
    title: '인프라 전용 강의실',
    description:
      '인프라 전용 강의실 5개(57~60㎡)와 80㎡ 전용 실습실. 본 과정에 3개 강의실 배정, 강의실별 실습망 분리',
  },
  {
    tag: 'Hardware',
    title: '강의실별 동일 장비 3세트',
    description:
      '서버, 스토리지, 라우터, L2/L3/L4 스위치, AXGATE 보안장비. 팀별 실습 대기 없이 같은 환경을 반복 실습',
  },
  {
    tag: 'GPU',
    title: 'AI 서비스용 연산자원',
    description:
      '㈜진인프라 Dell PowerEdge R7525, NVIDIA L4 24GB ×6 기반 클라우드 자원(지원 예정)을 2차 프로젝트 AI 서비스 호스팅에 활용',
  },
  {
    tag: 'Cloud',
    title: '팀별 클라우드 비용 지원',
    description:
      '계정 발급, 권한 설정, 예산 범위, 리소스 회수 기준을 관리하며 실제 배포·운영 실습 범위 확보',
  },
  {
    tag: 'Support',
    title: '야간 개방 · 노트북 대여',
    description:
      '수업 후 실습실·강의실·미팅룸(10·6·5·2인) 개방, 프로젝트용 노트북 대여, 보충 콘텐츠, 비대면 라이브강의실',
  },
  {
    tag: 'Instructors',
    title: 'NCS 확인강사 중심 강사진',
    description:
      '내부 주강사와 외부 전문강사, 예비강사를 기술영역별로 배치. 주강사 다수가 직업훈련 경력 20년 이상',
  },
];

export const GLOSSARY_CATEGORIES = [
  '전체',
  '클라우드·인프라',
  '컨테이너·DevOps',
  '모니터링·장애대응',
  'AI 서비스',
  '직무·제도',
] as const;

export const GLOSSARY_TERMS: GlossaryItem[] = [
  {
    term: '하이브리드 클라우드',
    subTerm: 'Hybrid Cloud',
    category: '클라우드·인프라',
    description:
      '회사 내부의 프라이빗 클라우드와 AWS 같은 퍼블릭 클라우드를 네트워크로 연결해 하나의 운영환경처럼 쓰는 방식. 중요한 데이터는 내부에, 확장이 필요한 서비스는 외부에 두는 식으로 나눠 운영합니다.',
    sourceCourse: '하이브리드 클라우드 네트워크 · 2차 프로젝트',
  },
  {
    term: '프라이빗 클라우드',
    subTerm: 'Private Cloud',
    category: '클라우드·인프라',
    description:
      '기업이 자체 서버와 데이터센터에 구축해 단독으로 사용하는 클라우드 환경. 가상화 소프트웨어로 서버 자원을 나눠 필요한 부서·서비스에 배정합니다.',
    sourceCourse: '프라이빗 클라우드 플랫폼 구축 · 1차 프로젝트',
  },
  {
    term: '퍼블릭 클라우드',
    subTerm: 'Public Cloud',
    category: '클라우드·인프라',
    description:
      'AWS처럼 클라우드 사업자가 제공하는 서버·저장소·네트워크를 인터넷으로 빌려 쓰고 사용한 만큼 비용을 내는 방식.',
    sourceCourse: 'AWS 클라우드 인프라 구축',
  },
  {
    term: '가상화',
    subTerm: 'ESXi · vSphere',
    category: '클라우드·인프라',
    description:
      '물리 서버 한 대를 여러 대의 가상 서버(VM)로 나눠 쓰는 기술. ESXi는 서버에 설치하는 가상화 소프트웨어, vSphere·vCenter는 여러 ESXi 서버를 한곳에서 관리하는 도구입니다.',
    sourceCourse: '프라이빗 클라우드 플랫폼 구축',
  },
  {
    term: 'VLAN · 라우팅',
    subTerm: 'VLAN · Routing',
    category: '클라우드·인프라',
    description:
      'VLAN은 스위치 하나에서 네트워크를 논리적으로 나누는 기술이고, 라우팅은 서로 다른 네트워크 사이에서 데이터가 갈 길을 정하는 기술입니다. 서비스망·관리망 분리의 기본입니다.',
    sourceCourse: '하이브리드 클라우드 네트워크 구축 및 운영',
  },
  {
    term: 'VPN',
    subTerm: 'Virtual Private Network',
    category: '클라우드·인프라',
    description:
      '인터넷 위에 암호화된 전용 통로를 만들어 떨어진 두 네트워크를 안전하게 연결하는 기술. 하이브리드 클라우드에서 사내망과 AWS를 잇는 데 씁니다.',
    sourceCourse: '하이브리드 클라우드 네트워크 구축 및 운영',
  },
  {
    term: '로드밸런서',
    subTerm: 'HAProxy · ALB',
    category: '클라우드·인프라',
    description:
      '들어오는 요청을 여러 서버에 나눠 보내 한 서버에 부하가 몰리지 않게 하는 장치·소프트웨어. 서버 하나가 멈춰도 다른 서버로 요청을 돌릴 수 있습니다.',
    sourceCourse: '네트워크 · AWS · 2차 프로젝트',
  },
  {
    term: 'RAID · LVM · NFS',
    subTerm: 'Storage',
    category: '클라우드·인프라',
    description:
      'RAID는 여러 디스크를 묶어 속도나 안정성을 높이는 방식, LVM은 디스크 용량을 유연하게 늘리고 줄이는 관리 방식, NFS는 네트워크로 저장소를 공유하는 방식입니다.',
    sourceCourse: '데이터 저장소 및 백업 운영',
  },
  {
    term: 'VPC',
    subTerm: 'Virtual Private Cloud',
    category: '클라우드·인프라',
    description:
      'AWS 안에 나만의 격리된 네트워크 공간을 만드는 기능. 서브넷, 보안그룹, 라우팅을 설정해 서비스가 놓일 자리를 설계합니다.',
    sourceCourse: 'AWS 클라우드 인프라 구축',
  },
  {
    term: 'IAM · RBAC',
    subTerm: '권한 관리',
    category: '클라우드·인프라',
    description:
      '누가 어떤 자원에 어떤 작업을 할 수 있는지 정하는 권한 체계. IAM은 AWS의 권한 관리, RBAC는 역할(Role) 단위로 권한을 주는 방식으로 Kubernetes에서도 씁니다.',
    sourceCourse: 'AWS · 컨테이너 오케스트레이션',
  },
  {
    term: '컨테이너 · Docker',
    subTerm: 'Container',
    category: '컨테이너·DevOps',
    description:
      '애플리케이션과 실행에 필요한 설정·라이브러리를 하나의 상자(이미지)로 묶어 어디서든 똑같이 실행되게 하는 기술. Docker는 가장 널리 쓰이는 컨테이너 도구입니다.',
    sourceCourse: '컨테이너 오케스트레이션 · 1차 프로젝트',
  },
  {
    term: 'Kubernetes',
    subTerm: 'k8s',
    category: '컨테이너·DevOps',
    description:
      '수많은 컨테이너를 여러 서버에 배치하고, 멈추면 다시 띄우고, 부하에 따라 늘리고 줄이는 일을 자동으로 관리하는 플랫폼. 클라우드 운영 직무의 핵심 기술입니다.',
    sourceCourse: '컨테이너 오케스트레이션 플랫폼 운영',
  },
  {
    term: 'EKS',
    subTerm: 'Amazon Elastic Kubernetes Service',
    category: '컨테이너·DevOps',
    description:
      'AWS가 관리해 주는 Kubernetes 서비스. 클러스터의 핵심 관리 부분을 AWS가 맡아 운영자는 서비스 배포와 운영에 집중합니다.',
    sourceCourse: 'AWS 클라우드 인프라 구축 · 2차 프로젝트',
  },
  {
    term: '컨테이너 레지스트리',
    subTerm: 'Harbor',
    category: '컨테이너·DevOps',
    description:
      '만든 컨테이너 이미지를 저장하고 버전별로 관리하는 저장소. Harbor는 기업이 사내에 직접 설치해 쓰는 레지스트리입니다.',
    sourceCourse: 'GitOps 배포 자동화 · 1차 프로젝트',
  },
  {
    term: 'IaC',
    subTerm: 'Infrastructure as Code',
    category: '컨테이너·DevOps',
    description:
      '서버·네트워크 구성을 사람이 손으로 설정하지 않고 코드로 작성해 자동으로 만드는 방식. 같은 환경을 실수 없이 반복해 만들 수 있습니다.',
    sourceCourse: '인프라 운영 자동화 · AWS',
  },
  {
    term: 'Ansible',
    subTerm: 'Configuration Management',
    category: '컨테이너·DevOps',
    description:
      '여러 서버에 같은 설치·설정 작업을 한 번에 자동으로 실행하는 도구. 작업 내용을 문서처럼 읽히는 파일(플레이북)로 작성합니다.',
    sourceCourse: '인프라 운영 자동화 실무 · 1차 프로젝트',
  },
  {
    term: 'Terraform',
    subTerm: 'IaC Tool',
    category: '컨테이너·DevOps',
    description:
      '클라우드 자원(VPC, 서버, 로드밸런서 등)을 코드로 정의하고 생성·변경·삭제하는 도구.',
    sourceCourse: 'AWS 클라우드 인프라 구축',
  },
  {
    term: 'CI/CD',
    subTerm: 'Continuous Integration / Delivery',
    category: '컨테이너·DevOps',
    description:
      '코드가 바뀌면 자동으로 빌드·테스트(CI)하고 운영환경까지 배포(CD)하는 흐름. GitHub Actions가 대표 도구입니다.',
    sourceCourse: 'GitOps 기반 AI 서비스 운영환경 배포 자동화',
  },
  {
    term: 'GitOps · ArgoCD',
    subTerm: 'GitOps',
    category: '컨테이너·DevOps',
    description:
      "운영환경의 '원하는 상태'를 Git 저장소에 기록해 두고, 도구(ArgoCD)가 실제 환경을 그 상태와 자동으로 맞추는 배포 방식. 변경 이력이 남고 이전 상태로 되돌리기(롤백) 쉽습니다.",
    sourceCourse: 'GitOps 배포 자동화 · 2차 프로젝트',
  },
  {
    term: 'DevOps',
    subTerm: 'Development + Operations',
    category: '컨테이너·DevOps',
    description:
      "개발과 운영을 분리하지 않고 배포 자동화, 모니터링, 빠른 개선을 함께 운영하는 방식과 문화. 본 과정에서는 DevOps 중 '운영' 업무에 초점을 둡니다.",
    sourceCourse: '과정 전반',
  },
  {
    term: '로그 · 메트릭',
    subTerm: 'Log · Metric',
    category: '모니터링·장애대응',
    description:
      '로그는 시스템이 남기는 사건 기록(언제 어떤 오류가 났는지), 메트릭은 숫자로 측정한 상태(CPU 사용률, 응답시간 등)입니다. 장애 원인을 찾는 출발점입니다.',
    sourceCourse: '로그 수집 및 메트릭 기반 운영 모니터링',
  },
  {
    term: 'Prometheus · Grafana',
    subTerm: 'Monitoring',
    category: '모니터링·장애대응',
    description:
      'Prometheus는 메트릭을 주기적으로 수집·저장하는 도구, Grafana는 수집한 데이터를 대시보드와 그래프로 보여주는 도구입니다. 알림 설정도 함께 다룹니다.',
    sourceCourse: '컨테이너 오케스트레이션 · LLM 서비스 모니터링',
  },
  {
    term: 'Fluentd · Logstash',
    subTerm: 'Log Pipeline',
    category: '모니터링·장애대응',
    description: '여러 서버와 컨테이너에 흩어진 로그를 한곳으로 모으고 정리하는 수집 도구.',
    sourceCourse: '클라우드 인프라 로그 수집',
  },
  {
    term: '고가용성 · 재해복구',
    subTerm: 'HA · DR',
    category: '모니터링·장애대응',
    description:
      '고가용성(HA)은 일부 장비가 고장 나도 서비스가 멈추지 않게 이중화하는 구성, 재해복구(DR)는 큰 장애가 났을 때 다른 위치에서 서비스를 되살리는 체계입니다.',
    sourceCourse: 'AI 서비스 트래픽 제어 및 고가용성 장애복구 실무',
  },
  {
    term: '카나리 배포 · 롤링 업데이트',
    subTerm: 'Deployment Strategy',
    category: '모니터링·장애대응',
    description:
      '새 버전을 한 번에 바꾸지 않는 배포 방식. 카나리 배포는 일부 사용자에게만 먼저 적용해 문제를 확인하고, 롤링 업데이트는 서버를 하나씩 순서대로 교체합니다.',
    sourceCourse: 'AI 서비스 트래픽 제어 · 2차 프로젝트',
  },
  {
    term: '서비스 메시',
    subTerm: 'Istio',
    category: '모니터링·장애대응',
    description:
      '서비스 사이의 통신을 별도 계층에서 관리해 트래픽 분배, 재시도, 장애 격리, 통신 상태 확인을 할 수 있게 하는 구조. Istio가 대표 도구입니다.',
    sourceCourse: 'AI 서비스 트래픽 제어 및 고가용성 장애복구 실무',
  },
  {
    term: '오토스케일링',
    subTerm: 'Auto Scaling',
    category: '모니터링·장애대응',
    description:
      '접속이 몰리면 서버나 컨테이너 수를 자동으로 늘리고, 줄어들면 다시 줄이는 기능. 비용과 안정성을 함께 관리합니다.',
    sourceCourse: 'AWS · 2차 프로젝트',
  },
  {
    term: '접근권한 관리 · 작업로그',
    subTerm: 'HIWARE',
    category: '모니터링·장애대응',
    description:
      '운영자가 서버·DB·네트워크 장비에 접속할 때 누가, 언제, 무엇을 했는지 통제하고 기록하는 일. 감사 대응의 근거가 됩니다. HIWARE는 ㈜넷앤드의 접근통제 솔루션입니다.',
    sourceCourse: '운영통제 실습 · 2차 프로젝트',
  },
  {
    term: '트러블슈팅 · 장애 분석 보고서',
    subTerm: 'Troubleshooting',
    category: '모니터링·장애대응',
    description:
      '장애의 현상, 원인, 조치, 재발 방지 대책을 기록한 문서. 신입 운영 엔지니어가 가장 자주 작성하는 문서 중 하나입니다.',
    sourceCourse: '1·2차 프로젝트 산출물',
  },
  {
    term: 'LLM',
    subTerm: 'Large Language Model',
    category: 'AI 서비스',
    description:
      '대량의 텍스트로 학습해 질문에 답하고 글을 생성하는 AI 모델. 본 과정에서는 모델을 만드는 것이 아니라, LLM 서비스를 클라우드에 배포하고 안정적으로 운영하는 방법을 배웁니다.',
    sourceCourse: 'GitOps 배포 자동화 · LLM 서비스 모니터링',
  },
  {
    term: 'RAG',
    subTerm: 'Retrieval-Augmented Generation',
    category: 'AI 서비스',
    description:
      'AI가 답변하기 전에 회사 문서 같은 외부 자료를 먼저 검색해 참고하도록 만든 서비스 구조. 검색 저장소, AI 모델, 서비스가 함께 움직여 운영 대상이 많아집니다.',
    sourceCourse: '2차 프로젝트 운영 대상',
  },
  {
    term: 'Ollama',
    subTerm: 'Local LLM Runtime',
    category: 'AI 서비스',
    description:
      'LLM을 외부 서비스가 아닌 내 서버나 컨테이너에서 직접 실행할 수 있게 해 주는 도구. 사내 환경 AI 서비스 배포 실습에 씁니다.',
    sourceCourse: 'GitOps 기반 AI 서비스 운영환경 배포 자동화',
  },
  {
    term: 'AI API · 응답 지연',
    subTerm: 'Latency',
    category: 'AI 서비스',
    description:
      '다른 프로그램이 AI 기능을 호출하는 연결 창구가 API이고, 요청부터 답을 받기까지 걸리는 시간이 응답 지연(Latency)입니다. AI 서비스 운영의 핵심 점검 지표입니다.',
    sourceCourse: 'LLM 서비스 모니터링',
  },
  {
    term: 'GPU 자원',
    subTerm: 'GPU',
    category: 'AI 서비스',
    description:
      'AI 모델 연산에 주로 쓰는 처리장치. 운영자는 GPU 사용량, 메모리, 온도 같은 상태를 확인해 서비스가 자원 부족으로 느려지지 않게 관리합니다.',
    sourceCourse: 'LLM 서비스 모니터링 · 2차 프로젝트',
  },
  {
    term: 'AIOps',
    subTerm: 'AI for IT Operations',
    category: 'AI 서비스',
    description: '운영 데이터(로그·메트릭)를 분석해 이상 징후를 빠르게 찾아내는 운영 방식.',
    sourceCourse: 'LLM 서비스 모니터링',
  },
  {
    term: 'K-디지털 트레이닝',
    subTerm: 'KDT',
    category: '직무·제도',
    description:
      '고용노동부가 디지털 신기술 분야 인력 양성을 위해 지원하는 직업훈련 사업. 기업과 훈련기관이 함께 과정을 설계하고 프로젝트 중심으로 운영합니다.',
    sourceCourse: '과정 운영 근거',
  },
  {
    term: '국민내일배움카드',
    subTerm: '국비지원',
    category: '직무·제도',
    description:
      '정부 지원 직업훈련을 받을 때 사용하는 카드. 본 과정 수강을 위해 발급 가능 여부를 사전상담에서 확인합니다.',
    sourceCourse: '지원 절차 1단계',
  },
  {
    term: 'NCS 5수준',
    subTerm: 'National Competency Standards',
    category: '직무·제도',
    description:
      '국가직무능력표준(NCS)은 직무 수행 능력을 1~8수준으로 구분합니다. 본 과정은 훈련목표를 5수준으로 설정했습니다.',
    sourceCourse: '훈련목표',
  },
  {
    term: 'MSP',
    subTerm: 'Managed Service Provider',
    category: '직무·제도',
    description:
      '기업의 클라우드 도입·구축·운영을 대신 맡아 관리해 주는 전문기업. 클라우드 운영 엔지니어의 대표 취업처입니다.',
    sourceCourse: '주요 취업처',
  },
  {
    term: 'PBL',
    subTerm: 'Project-Based Learning',
    category: '직무·제도',
    description:
      '실제 업무와 비슷한 문제를 팀 프로젝트로 해결하며 배우는 학습 방식. 본 과정은 기업 RFP를 바탕으로 문제상황과 수행조건을 설정합니다.',
    sourceCourse: '1·2차 프로젝트',
  },
  {
    term: 'RFP',
    subTerm: 'Request for Proposal',
    category: '직무·제도',
    description:
      '발주기관이 사업 내용과 요구사항을 정리해 공개하는 제안요청서. 프로젝트 요구조건과 산출물 기준을 정하는 근거로 씁니다.',
    sourceCourse: '프로젝트 과업 설계',
  },
  {
    term: '채용약정',
    subTerm: 'Hiring Agreement',
    category: '직무·제도',
    description:
      '참여기업이 과정 수료생 채용 계획을 사전에 약정하는 것. 최종 채용은 기업별 면접과 내부 선발 절차로 결정됩니다.',
    sourceCourse: '참여기업 11개사 · 49명',
  },
];

export const ADMISSION_TARGETS = [
  '전문학사 졸업예정자 이상 또는 이에 준하는 학습이력 보유자',
  '클라우드 운영, 시스템 인프라, DevOps 운영, 솔루션 기술지원 직무 취업 희망자',
];

export const ADMISSION_SELECTION_STEPS = [
  {
    num: '1',
    title: '사전상담',
    desc: '과정 이해도, 훈련시간 참여 가능성, 희망직무, 국민내일배움카드 발급 가능 여부',
  },
  {
    num: '2',
    title: '서류검토',
    desc: '학력·전공·교육이력·자격·직무경험·프로젝트 경험',
  },
  {
    num: '3',
    title: '기초역량 확인 · 개인 훈련계획서',
    desc: '사전 지필평가, 희망직무와 학습계획 작성',
  },
  {
    num: '4',
    title: '인터뷰',
    desc: '과정 선택 이유, 팀 프로젝트 태도, 참여기업 요구역량 이해도',
  },
  {
    num: '5',
    title: '최종선발',
    desc: '종합점수 순 선발, 정원 외 적합자는 예비번호 부여',
  },
];

export const ADMISSION_EVALUATION = [
  { score: '20', label: '과정 이해도 및 취업목표' },
  { score: '20', label: '기초역량 및 사전 준비도' },
  { score: '20', label: '훈련 지속 가능성' },
  { score: '20', label: '협업 및 기본 태도' },
  { score: '20', label: '참여기업 직무 및 인재상 적합도' },
];

export const CAREER_FLOW_STEPS = [
  { stage: '훈련 초기', desc: '희망직무·보유역량·취업목표 확인' },
  { stage: '과정 50%', desc: '취업지원실 개입, 취업특강·개별상담' },
  { stage: '중후반', desc: '성취도·프로젝트 결과 기반 직무별 전략' },
  { stage: '프로젝트 후반', desc: '이력서·자기소개서·포트폴리오 클리닉' },
  { stage: '수료 전후', desc: '원내 모의면접 → 기업 기술진 모의면접 → 실제 채용면접' },
  { stage: '수료 후', desc: '지속적인 사후관리, 주간 취업회의를 통한 미취업자 재매칭, 개인 지원 서류 보완' },
];

export const CLOUD_FAQ_ITEMS = [
  {
    id: 1,
    question: '비전공자도 따라갈 수 있나요?',
    answer:
      '입과 초기에 Linux·네트워크·클라우드 기초역량을 진단하고, 부족한 부분은 STEP 콘텐츠, 질의응답, 스터디 그룹, 보충학습으로 보완합니다. 과정 초반 336시간을 운영 기반 교과로 편성한 것도 학습속도 차이를 줄이기 위해서입니다. 다만 6개월 장기훈련이므로 학습의지와 출결 유지가 중요합니다.',
  },
  {
    id: 2,
    question: 'AI 개발자가 되는 과정인가요?',
    answer:
      "아닙니다. 이 과정은 AI 모델을 만드는 과정이 아니라, AI 서비스가 클라우드 위에서 멈추지 않고 돌아가도록 배포·모니터링·자원 점검·장애 대응을 하는 클라우드 운영 엔지니어 과정입니다. AI 서비스는 '운영 대상'으로 다룹니다.",
  },
  {
    id: 3,
    question: '보안 과정과는 무엇이 다른가요?',
    answer:
      '별도의 보안 전문과정은 아닙니다. HIWARE와 같은 접근통제 솔루션을 활용해 계정·접근권한·작업로그를 관리하며 클라우드 운영 보안을 확인합니다.',
  },
  {
    id: 4,
    question: '미리 공부해 두면 좋은 것이 있나요?',
    answer:
      'Linux 기본 명령어, IP 주소와 네트워크 기초, 컴퓨터 구조 기초를 미리 보면 초반 적응에 도움이 됩니다. 위의 용어 사전으로 과정에서 쓰는 단어를 먼저 익혀 두는 것도 좋습니다.',
  },
  {
    id: 5,
    question: '프로젝트는 어떻게 진행되나요?',
    answer:
      '3~6명이 한 팀이 되어 1차(120H), 2차(200H) 프로젝트를 수행합니다. 사전 기획 보고, 중간점검, 최종발표 단계마다 교강사와 참여기업 멘토가 피드백하고, 2차 프로젝트의 마지막 40시간은 결과물 보완과 문서화, 포트폴리오 정리에 씁니다.',
  },
  {
    id: 6,
    question: '수료 후에도 취업지원을 받을 수 있나요?',
    answer:
      '수료 후 6개월간 사후관리를 합니다. 주간 취업회의에서 훈련생별 지원현황과 미취업 사유를 점검하고, 추가 상담, 이력서·포트폴리오 보완, 모의면접, 참여기업과 기존 취업처 재매칭을 진행합니다.',
  },
  {
    id: 7,
    question: '훈련비 지원은 어떻게 되나요?',
    answer:
      'K-디지털 트레이닝 과정으로 국민내일배움카드를 사용합니다. 세부 지원 조건은 홈페이지 상담 신청 또는 카카오톡 상담으로 안내합니다.',
  },
];

