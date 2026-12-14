import { FaqItem } from '../types';

export interface GoodmitKpi {
  value: string;
  label: string;
  highlight?: boolean;
}

export interface GoodmitComparisonRow {
  label: string;
  general: string;
  academy: string;
}

export interface GoodmitPillar {
  code: string;
  title: string;
  description: string;
  points: string[];
}

export interface GoodmitPipelineStep {
  num: string;
  title: string;
  description: string;
}

export interface GoodmitJobRole {
  id: string;
  title: string;
  description: string;
  summary: string;
  linkedSubjects: string[];
}

export interface GoodmitSubjectItem {
  id: string;
  category: '기초' | '핵심' | '확장' | '운영';
  title: string;
  totalHours: number;
  theoryHours: number;
  practiceHours: number;
  topics: string[];
  defaultExpanded?: boolean;
}

export interface GoodmitMonthlyPlan {
  month: string;
  hours: string;
  title: string;
  modules: { name: string; hours: string }[];
}

export interface GoodmitProjectTrack {
  id: string;
  tabHours: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  description: string;
  tasks: string[];
  deliverables: string[];
  caseTitle: string;
  caseDescription: string;
  tags: string[];
  showDiagram?: boolean;
}

export interface GoodmitTimelineTrack {
  label: string;
  period: string;
  recruit: string;
  capacity: string;
  recruitCols: [number, number]; // 1-based start, span across 15 months (26.11 ~ 28.01)
  eduCols: [number, number];
  careerCols: [number, number];
}

export const GOODMIT_HERO_KPIS: GoodmitKpi[] = [
  { value: '320H', label: '현업 사례 기반 프로젝트', highlight: true },
  { value: '33.2%', label: '전체 시간 중 프로젝트 비율' },
  { value: '754H', label: '실습 시간 (이론 211H)' },
  { value: '주 1회', label: '현직 엔지니어 멘토링' },
];

export const GOODMIT_PLACEMENT_BREAKDOWN = [
  {
    label: '굿모닝아이텍(주) 채용 목표',
    count: '10명',
    ratio: 50,
    style: 'solid-primary' as const,
  },
  {
    label: '유관기업 채용연계',
    count: '5~9명',
    ratio: 35,
    style: 'dashed-accent' as const,
  },
  {
    label: '일반기업 취업지원',
    count: '1~5명',
    ratio: 15,
    style: 'subtle' as const,
  },
];

export const GOODMIT_COMPARISON_ROWS: GoodmitComparisonRow[] = [
  {
    label: '모집 규모',
    general: '기수·연간 수백 명 단위',
    academy: '기수당 20명 · 연 2회',
  },
  {
    label: '정원 산정 근거',
    general: '교육 수요 중심',
    academy: '굿모닝아이텍 연간 채용계획 20명 + 유관기업 채용수요 5~9명',
  },
  {
    label: '교강사',
    general: '전문강사 중심',
    academy: '한국정보교육원 강사 + 굿모닝아이텍 현직 솔루션 엔지니어',
  },
  {
    label: '수료 후',
    general: '개별 구직활동',
    academy: '선도기업 HR 인력풀 등록 · 채용전형 연계',
  },
];

export const GOODMIT_PILLARS: GoodmitPillar[] = [
  {
    code: 'A',
    title: '현직 솔루션 엔지니어의 강의와 프로젝트 지도',
    description:
      '굿모닝아이텍(주) 클라우드 인프라 부서 현직자가 주강사·보조강사로 참여하고, 3년 이상 경력의 핵심인력이 팀별 멘토를 맡습니다.',
    points: [
      '주 1회 현직자 멘토링',
      '질의 후 24시간 내 답변 체계',
      '실제 고객사 구축 사례 기반 과제',
    ],
  },
  {
    code: 'B',
    title: 'HRD 임원진의 면접 코칭과 기업 요구사항 지도',
    description:
      '기업에서 다년간 인재 채용·육성을 담당한 임원진이 선도기업이 신입 엔지니어에게 요구하는 기준을 직접 안내합니다.',
    points: [
      '인성면접·모의면접·기술발표 대비',
      '이력서·포트폴리오 첨삭',
      '전문 잡 컨설턴트 1:1 상담',
    ],
  },
  {
    code: 'C',
    title: '가상화 기업에 국한되지 않는 직무 범위',
    description:
      '서버·네트워크·OS 기초부터 vSphere·vSAN, Kubernetes, AWS, 백업·DR까지 다루므로 시스템 엔지니어·클라우드 인프라 직무로도 진출할 수 있습니다.',
    points: [
      '온프레미스 + 프라이빗 + 퍼블릭 클라우드',
      '구축·운영·장애분석·자동화',
      '기술문서 작성과 발표 역량',
    ],
  },
];

export const GOODMIT_CAREER_PIPELINE: GoodmitPipelineStep[] = [
  {
    num: '1',
    title: '프로젝트 평가',
    description: '굿모닝아이텍(주) 부서장 중심 심사위원이 최종발표 평가. 차수별 상위 30% 우수자 포상',
  },
  {
    num: '2',
    title: 'HR 인력풀 등록',
    description: '수료생 전원 등록. 멘토링·중간점검 기록을 바탕으로 현직자 추천사 사전 작성',
  },
  {
    num: '3',
    title: '채용전형 연계',
    description: '굿모닝아이텍(주) 및 참여기업 채용 시 서류전형 면제',
  },
  {
    num: '4',
    title: '입사 및 사후관리',
    description: '수료 후 취업상담·채용정보 제공, 취업자 고용유지 확인',
  },
];

export const GOODMIT_JOB_ROLES: GoodmitJobRole[] = [
  {
    id: 'virtualization',
    title: '가상화 인프라 엔지니어',
    description:
      'ESXi·vCenter·vSAN 기반 프라이빗 클라우드 인프라를 구축하고 스토리지 정책, vMotion, 분산스위치 운영 및 장애 분석을 수행합니다.',
    summary: '연계 교과 4개 · 정규교과 350H + 프로젝트 320H',
    linkedSubjects: ['onprem-infra', 'cloud-mgmt', 'private-cloud', 'backup-mon'],
  },
  {
    id: 'system',
    title: '시스템 엔지니어',
    description:
      'Linux·Windows Server, Active Directory, 네트워크 VLAN·라우팅과 Web·WAS·DB 3티어 서버 환경을 구축하고 안정적으로 운영합니다.',
    summary: '연계 교과 3개 · 정규교과 250H + 프로젝트 320H',
    linkedSubjects: ['onprem-infra', 'onprem-app', 'cloud-mgmt'],
  },
  {
    id: 'cloud-infra',
    title: '클라우드 인프라 엔지니어',
    description:
      '프라이빗 클라우드와 AWS 퍼블릭 클라우드, Kubernetes 컨테이너 오케스트레이션을 연결한 하이브리드 인프라 아키텍처를 구축·운영합니다.',
    summary: '연계 교과 4개 · 정규교과 340H + 프로젝트 320H',
    linkedSubjects: ['private-cloud', 'cn-basic', 'cn-runtime', 'aws-infra'],
  },
  {
    id: 'tech-support',
    title: '기술지원·유지보수 엔지니어',
    description:
      '고객사 인프라 환경의 정기 점검, 로그·메트릭 분석, 장애 원인 파악 및 복구 절차 실행과 기술지원 보고서 작성을 담당합니다.',
    summary: '연계 교과 4개 · 정규교과 380H + 프로젝트 320H',
    linkedSubjects: ['onprem-infra', 'onprem-app', 'private-cloud', 'backup-mon'],
  },
  {
    id: 'backup-dr',
    title: '백업·재해복구 엔지니어',
    description:
      '백업 정책 수립, RPO/RTO 기준 설계, Site B 복구 절차 수립과 복구 테스트를 수행합니다.',
    summary: '연계 교과 3개 · 정규교과 230H + 프로젝트 320H',
    linkedSubjects: ['onprem-infra', 'private-cloud', 'backup-mon'],
  },
  {
    id: 'presales',
    title: '프리세일즈 (기술영업)',
    description:
      '고객사 요구사항에 맞춘 가상화·하이브리드 클라우드·백업 아키텍처를 제안하고 PoC 검증 및 기술 발표·문서화를 수행합니다.',
    summary: '연계 교과 4개 · 정규교과 340H + 프로젝트 320H',
    linkedSubjects: ['private-cloud', 'cn-runtime', 'aws-infra', 'backup-mon'],
  },
];

export const GOODMIT_SUBJECTS: GoodmitSubjectItem[] = [
  {
    id: 'onprem-infra',
    category: '기초',
    title: '온프레미스 인프라 구성',
    totalHours: 100,
    theoryHours: 30,
    practiceHours: 70,
    topics: [
      'TCP/IP 기초 및 네트워크 모델',
      'IP 주소 체계 (Classful / Classless)',
      'L3 Routing — Static, Dynamic',
      'Server OS 관리 (Linux, Windows Server)',
      'Virtualization 개념',
    ],
  },
  {
    id: 'onprem-app',
    category: '기초',
    title: '온프레미스 애플리케이션 서비스',
    totalHours: 100,
    theoryHours: 30,
    practiceHours: 70,
    topics: [
      'DNS · Web · SMTP · POP3 · SSH · SSL · Chronyd',
      'MariaDB 서비스 (SQL, DB 관리)',
      '3-Tier 서비스 (Web + WAS + DB)',
      'Ansible 기반 인프라 관리·구성',
      'LVM · NFS · SAMBA · FTP · RAID',
      'LLM 기반 파이썬 애플리케이션 엔지니어링, Git/GitHub',
    ],
  },
  {
    id: 'cn-basic',
    category: '확장',
    title: '클라우드 네이티브 애플리케이션 기초',
    totalHours: 80,
    theoryHours: 24,
    practiceHours: 56,
    topics: [
      '네트워크 고급 — VLAN, InterVLAN, STP, NAT, iptables, VPN',
      '오버레이 vs 언더레이 네트워크',
      '컨테이너 라이프사이클 관리',
      'Dockerfile 이미지 생성, docker-compose 배포',
      'Private Registry 이미지 관리',
    ],
  },
  {
    id: 'cloud-mgmt',
    category: '기초',
    title: '클라우드 인프라 관리 환경 구성',
    totalHours: 50,
    theoryHours: 15,
    practiceHours: 35,
    topics: [
      'Active Directory — 포리스트, 트리, 트러스트, 부모·자식 도메인',
      '도메인 컨트롤러와 멤버, AD DS 관리',
      'GPO 적용 순서, CA 서비스',
      'DNS 조건부 전달자를 통한 하이브리드 도메인 쿼리 라우팅',
    ],
  },
  {
    id: 'private-cloud',
    category: '핵심',
    title: '프라이빗 클라우드 인프라',
    totalHours: 150,
    theoryHours: 45,
    practiceHours: 105,
    defaultExpanded: true,
    topics: [
      'ESXi 서버 및 VCSA 구성, VM 라이프사이클 관리',
      'vMotion · DRS 기반 워크로드 이동과 부하분산',
      'vSAN OSA/ESA 구성 비교, 스토리지 정책 (FTM · FTT)',
      'vSAN Stretched Cluster (Active-Active DC)',
      'VAAI/Reclaim 스토리지 효율화, Snapshot 구조',
      'Customization Specification 기반 VM 배포 표준화',
      '분산스위치 오버레이 네트워크, Ansible 가상화 자동화',
    ],
  },
  {
    id: 'cn-runtime',
    category: '확장',
    title: '클라우드 네이티브 애플리케이션 실행 환경 구성',
    totalHours: 60,
    theoryHours: 18,
    practiceHours: 42,
    topics: [
      'Pod · ReplicaSet · Deployment · Service',
      'Secret과 ConfigMap',
      'Ingress, nginx Ingress Controller',
      '블루/카나리 배포 전략, 스케줄링 관리',
      '모니터링 환경, multi-master 고가용성 클러스터',
      'Terraform 기반 IaC',
    ],
  },
  {
    id: 'aws-infra',
    category: '확장',
    title: '퍼블릭 클라우드 인프라 (AWS)',
    totalHours: 50,
    theoryHours: 15,
    practiceHours: 35,
    topics: [
      'VPC · Route Table · Subnet · Security Group · EC2',
      'ALB · S3 · EFS',
      'Terraform 기반 인프라 자동화',
    ],
  },
  {
    id: 'backup-mon',
    category: '운영',
    title: '백업 및 모니터링',
    totalHours: 30,
    theoryHours: 9,
    practiceHours: 21,
    topics: [
      'Veeam 기반 Backup — RPO / RTO, BC·DR 개념',
      'AD 백업, vSphere 백업과 Site B 복구',
      'Prometheus · Grafana 모니터링 구성',
    ],
  },
];

export const GOODMIT_MONTHLY_PLANS: GoodmitMonthlyPlan[] = [
  {
    month: '1월차',
    hours: '160H',
    title: '네트워크·서버 기초와 서비스 구성',
    modules: [
      { name: '온프레미스 인프라 구성', hours: '100H' },
      { name: '온프레미스 애플리케이션 서비스', hours: '58H' },
      { name: '재량교과', hours: '2H' },
    ],
  },
  {
    month: '2월차',
    hours: '160H',
    title: '컨테이너와 Active Directory',
    modules: [
      { name: '온프레미스 애플리케이션 서비스', hours: '42H' },
      { name: '클라우드 네이티브 애플리케이션 기초', hours: '80H' },
      { name: '클라우드 인프라 관리 환경 구성', hours: '35H' },
      { name: '재량교과', hours: '3H' },
    ],
  },
  {
    month: '3월차',
    hours: '165H',
    title: '1차 프로젝트',
    modules: [
      { name: '클라우드 인프라 관리 환경 구성', hours: '15H' },
      { name: '프라이빗 클라우드 인프라 (기초)', hours: '25H' },
      { name: '1차 가상화 기반 서비스 구축 프로젝트', hours: '120H' },
      { name: '기업방문·재량교과', hours: '5H' },
    ],
  },
  {
    month: '4월차',
    hours: '160H',
    title: 'vSphere · vSAN 프라이빗 클라우드 집중',
    modules: [
      { name: '프라이빗 클라우드 인프라 (심화)', hours: '125H' },
      { name: '클라우드 네이티브 애플리케이션 실행 환경 구성', hours: '30H' },
      { name: '재량교과', hours: '5H' },
    ],
  },
  {
    month: '5월차',
    hours: '160H',
    title: 'Kubernetes · AWS · 백업, 2차 프로젝트 착수',
    modules: [
      { name: '클라우드 네이티브 애플리케이션 실행 환경 구성', hours: '30H' },
      { name: '퍼블릭 클라우드 인프라 (AWS)', hours: '50H' },
      { name: '백업 및 모니터링', hours: '30H' },
      { name: '2차 프로젝트 착수', hours: '45H' },
      { name: '재량교과', hours: '5H' },
    ],
  },
  {
    month: '6월차',
    hours: '160H',
    title: '2차 프로젝트',
    modules: [
      { name: '2차 선도기업 시나리오 팀 프로젝트 고도화 및 최종발표', hours: '155H' },
      { name: '기업방문·취업특강·재량교과', hours: '5H' },
    ],
  },
];

export const GOODMIT_PROJECTS: GoodmitProjectTrack[] = [
  {
    id: 'p1',
    tabHours: '120H',
    tabLabel: '1차 공통',
    title: '1차 가상화 기반 서비스 구축 프로젝트 · 120H',
    subtitle: '가상화 (VM + Container) 기반 3티어 웹서비스 구축',
    description:
      '정규교과에서 배운 가상화, 리눅스 서버, 네트워크, Windows Server·AD, 컨테이너를 하나의 서비스 흐름으로 연결합니다. 기능 개발보다 인프라 구성과 연계 검증에 집중합니다.',
    tasks: [
      'VM과 Container로 Web · WAS · DB 3티어 배포 환경 구축',
      'SSL 기반 부하분산(LB), AD 연동 인증 구성',
      'FastAPI 기반 서비스 적용과 MSA 개념 구성',
      '운영 점검, 장애 대응, 기본 백업·복구 절차 수행',
    ],
    deliverables: ['시스템 구성도', '구축 결과보고서', '운영 절차서', '발표자료'],
    caseTitle: '손해보험사 Private Cloud 통합 서비스 포털 구축',
    caseDescription:
      '기존 vCenter 환경 위 IaaS 포털 구축. 자원 셀프서비스 신청·승인·회수, AD/SSO 연계 인증, 클러스터별 모니터링',
    tags: ['vSphere 실습환경', 'Docker', 'FastAPI', 'LLM 활용 코드 작성'],
    showDiagram: true,
  },
  {
    id: 'p2-hybrid',
    tabHours: '200H',
    tabLabel: '2차 · 하이브리드',
    title: '2차 하이브리드 클라우드 연계 인프라 구축 · 200H',
    subtitle: 'On-Premises vSphere와 AWS 퍼블릭 클라우드 하이브리드 서비스 통합',
    description:
      '사내 프라이빗 클라우드(vSphere/vSAN)와 AWS VPC를 VPN으로 연결하고, Kubernetes 워크로드를 하이브리드 환경에 분산 배포·관제합니다.',
    tasks: [
      'vSphere 프라이빗 클라우드와 AWS VPC 간 Site-to-Site VPN 연동',
      'Kubernetes 클러스터 기반 컨테이너 워크로드 배포 및 트래픽 라우팅',
      '하이브리드 통합 모니터링 대시보드 구축 및 지연·장애 대응',
      '아키텍처 변경 이력 및 운영 표준 문서화',
    ],
    deliverables: ['하이브리드 구성도', '연동 검증 보고서', '운영 매뉴얼', '최종 발표자료'],
    caseTitle: '제조·금융사 하이브리드 클라우드 전환 및 연동 구축',
    caseDescription:
      '핵심 DB/내부 시스템은 프라이빗 vSAN에 유지하고 대외 웹/확장 워크로드는 AWS로 분산 연동한 실제 구축 사례',
    tags: ['vSphere · vSAN', 'AWS VPC · EC2', 'Kubernetes', '통합 관제'],
    showDiagram: true,
  },
  {
    id: 'p2-ha',
    tabHours: '200H',
    tabLabel: '2차 · 고가용성',
    title: '2차 엔터프라이즈 고가용성(HA/FT) 아키텍처 구축 · 200H',
    subtitle: '무중단 서비스를 위한 이중화·vMotion·Stretched Cluster 설계 및 장애 검증',
    description:
      '단일 장애점(SPOF)을 제거한 엔터프라이즈 가상화 인프라를 구성하고, 호스트 다운·네트워크 단절 등 실제 장애 시나리오별 자동 페일오버를 검증합니다.',
    tasks: [
      'vSphere HA, DRS, 분산스위치 이중화(NIC Teaming) 아키텍처 구현',
      'vSAN FTT/FTM 스토리지 정책 및 Stretched Cluster 정합성 테스트',
      '호스트·스토리지 강제 장애 유발 및 서비스 다운타임(RTO) 실측',
      '고가용성 운영 가이드 및 장애 대응 시나리오서 작성',
    ],
    deliverables: ['이중화 설계서', '장애 테스트 결과서', 'SLA 검증 리포트', '발표자료'],
    caseTitle: '공공·금융기관 핵심 업무시스템 무중단 클러스터 고도화',
    caseDescription:
      '호스트·네트워크·스토리지 3계층 무중단 구성을 통해 계획/비계획 정지 최소화 달성 사례',
    tags: ['vSphere HA · DRS', 'vSAN Stretched Cluster', '분산스위치', '장애 복구'],
    showDiagram: true,
  },
  {
    id: 'p2-auto',
    tabHours: '200H',
    tabLabel: '2차 · 자동화',
    title: '2차 가상화·컨테이너 운영 자동화 파이프라인 구축 · 200H',
    subtitle: 'Ansible 및 IaC 기반 VM 프로비저닝·패치·배포 표준화',
    description:
      '수작업으로 반복되는 VM 생성, OS 보안 설정, 미들웨어 배포와 점검 업무를 Ansible Playbook 및 템플릿 기반으로 자동화합니다.',
    tasks: [
      'Customization Specification 기반 표준 VM 템플릿 제작 및 대량 배포',
      'Ansible Playbook을 활용한 OS·보안·웹서비스 일괄 구성 및 패치',
      '컨테이너 이미지 빌드 및 Kubernetes 배포 자동화 파이프라인 연계',
      '인프라 코드(IaC) 저장소 관리 및 자동 점검 리포트 생성',
    ],
    deliverables: ['자동화 아키텍처', 'Ansible 플레이북', '배포 절차서', '발표자료'],
    caseTitle: '엔터프라이즈 멀티 클러스터 VM/컨테이너 자동 프로비저닝 구축',
    caseDescription:
      '수일 걸리던 신규 서비스 서버 구축·검증 절차를 표준 템플릿과 Ansible 자동화로 단축한 사례',
    tags: ['Ansible', 'VM Template', 'Kubernetes', '운영 표준화'],
    showDiagram: true,
  },
  {
    id: 'p2-bcdr',
    tabHours: '200H',
    tabLabel: '2차 · BC/DR',
    title: '2차 백업 및 Site B 재해복구(BC/DR) 체계 구축 · 200H',
    subtitle: 'RPO/RTO 목표 기반 백업 정책 설계 및 Site B 모의 재해복구 실행',
    description:
      '랜섬웨어·센터 장애 상황을 가정해 주 센터(Site A) 데이터를 안전하게 백업·복제하고 재해복구 센터(Site B)로 신속하게 서비스를 전환하는 전 과정을 수행합니다.',
    tasks: [
      '업무 중요도별 RPO/RTO 기준 수립 및 Veeam 백업·복제 정책 구성',
      'Snapshot 구조 검증 및 불변(Immutable) 백업 스토리지 보호 적용',
      'Site A 장애 시나리오 기반 Site B 서비스 기동 및 정합성 검증',
      '재해복구 모의훈련 결과보고서 및 복구 매뉴얼 완성',
    ],
    deliverables: ['BC/DR 정책서', 'Site B 복구 매뉴얼', '모의훈련 보고서', '발표자료'],
    caseTitle: '금융·제조 고객사 랜섬웨어 대응 백업 및 DR센터 자동 전환 구축',
    caseDescription:
      '정기 DR 모의훈련으로 복구 목표시간(RTO)을 단축하고 데이터 유실 없는(RPO) 복구 체계를 확립한 사례',
    tags: ['Veeam Backup', 'Site B DR', 'RPO/RTO', 'Snapshot'],
    showDiagram: true,
  },
];

export const GOODMIT_INSTRUCTORS = [
  {
    role: '주강사 · 한국정보교육원',
    org: '한국정보교육원 클라우드·인프라 강사',
    description:
      '네트워크·서버부터 vSphere·Kubernetes·AWS까지 정규교과와 프로젝트를 현직자 주강사와 함께 진행합니다.',
  },
  {
    role: '주강사 · 현직자',
    org: '굿모닝아이텍(주) 클라우드 인프라 엔지니어',
    description: '현업 구축·운영 기준으로 강의하고, 실습과 프로젝트 결과물을 점검합니다.',
  },
  {
    role: '보조강사 · 현직자',
    org: '굿모닝아이텍(주) 클라우드 인프라 엔지니어',
    description: '프로젝트 기간 팀별 실무 코칭과 기술 피드백을 담당합니다.',
  },
  {
    role: '프로젝트 멘토',
    org: '3년 이상 경력의 현직 핵심인력',
    description:
      '프로젝트 단계별 과업에 맞춰 담당 부서에서 참여해 중간·최종 결과물을 피드백합니다.',
  },
];

export const GOODMIT_EQUIPMENT_PILLARS = [
  { title: '서버', description: '물리 서버에 ESXi 설치, vCenter 구성' },
  { title: '스토리지', description: 'vSAN 클러스터와 스토리지 정책 구성' },
  { title: '네트워크', description: '스위치 VLAN·라우팅, 분산스위치 구성' },
  { title: '운영', description: '장애 시나리오 재현, 백업·Site B 복구' },
];

export const GOODMIT_ENVIRONMENT_SPECS = [
  { label: '실습 장비', value: '훈련생 개인별 실습장비, 팀별 프로젝트 장비 지원' },
  {
    label: '라이선스',
    value: 'VMware(Broadcom)·Veeam 파트너 자격 기반 NFR·평가판 라이선스',
  },
  { label: '클라우드', value: 'AWS 실습 환경, 상용 클라우드 기반 하이브리드 실습' },
  { label: '학습 지원', value: 'STEP LMS 라이브강의실, 1:1 질의 게시판, 강의 녹화본' },
  { label: '공간', value: '멘토링룸·프로젝트 미팅룸, 일과 후 야간 자율학습 개방' },
  { label: '위치', value: '서울 관악구 봉천로 227 한국정보교육원 (당곡역 2번출구)' },
];

export const GOODMIT_SELECTION_STEPS = [
  {
    num: '1',
    title: '서류전형',
    description: '수강신청서와 사전상담 내용으로 지원 동기·관련 경험 확인',
  },
  {
    num: '2',
    title: '기초역량평가',
    description: '서버·네트워크·OS 기초 이해도와 학업계획 확인',
  },
  {
    num: '3',
    title: '면접전형',
    description: '학습의지·취업의지·성장 가능성 중심, 선도기업 현직자 면접관 참여',
  },
  {
    num: '4',
    title: '최종 선발',
    description: '국민내일배움카드 참여 가능 여부 확인 후 등록',
  },
];

export const GOODMIT_TIMELINE_MONTHS = [
  '26.11',
  '12월',
  '27.01',
  '2월',
  '3월',
  '4월',
  '5월',
  '6월',
  '7월',
  '8월',
  '9월',
  '10월',
  '11월',
  '12월',
  '28.01',
];

export const GOODMIT_TIMELINE_TRACKS: GoodmitTimelineTrack[] = [
  {
    label: '1기',
    period: '2027.01 ~ 2027.06 예정',
    recruit: '모집·선발 2026.12 ~ 2027.01',
    capacity: '정원 20명',
    recruitCols: [2, 2], // 26.12 ~ 27.01
    eduCols: [3, 6], // 27.01 ~ 27.06
    careerCols: [8, 2], // 27.06 ~ 27.07
  },
  {
    label: '2기',
    period: '2027.07 ~ 2027.12 예정',
    recruit: '모집·선발 2027.06 ~ 2027.07',
    capacity: '정원 20명',
    recruitCols: [8, 2], // 27.06 ~ 27.07
    eduCols: [9, 6], // 27.07 ~ 27.12
    careerCols: [14, 2], // 27.12 ~ 28.01
  },
];

export const GOODMIT_COMPANY_STATS = [
  { value: '2004', label: '설립' },
  { value: '1,300억 원', label: '매출 (2024 결산)' },
  { value: '311명', label: '임직원 (2025.12)' },
  { value: '86%', label: '기술인력 비율 (268명)' },
  { value: '약 700개', label: '고객사' },
];

export const GOODMIT_FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: '비전공자도 지원할 수 있나요?',
    answer:
      '지원할 수 있습니다. 유사 직종 경험자와 관련 전공자를 우선 검토하지만, 비전공자도 학습의지·기초역량·훈련 참여 가능성을 종합해 선발합니다. 선발 후에는 기초역량 보완이 필요한 훈련생에게 사전학습 자료를 안내합니다.',
  },
  {
    id: 2,
    question: '학력 기준이 따로 있나요?',
    answer:
      '전문학사·학사 졸업예정자 이상이 기본 기준입니다. 고등학교 졸업자도 IT 분야 실무 경력이 있으면 지원할 수 있으니, 상담에서 경력 사항을 함께 확인해 주세요.',
  },
  {
    id: 3,
    question: '수료하면 굿모닝아이텍(주)에 채용되나요?',
    answer:
      '채용을 보장하는 과정은 아닙니다. 굿모닝아이텍(주)는 기수당 10명 채용을 목표로 하며, 수료생 전원을 채용 검토 인력풀에 등록하고 채용 시 서류전형을 면제합니다. 최종 채용은 프로젝트 평가, 출결, 멘토 의견, 면접 결과를 종합해 결정됩니다.',
  },
  {
    id: 4,
    question: '굿모닝아이텍(주)에 채용되지 않으면 어떻게 되나요?',
    answer:
      '가상화·클라우드·인프라·기술지원 분야 유관기업, 채널사, 협력사로 취업을 연계합니다. 전문 잡 컨설턴트 1:1 상담, 대한상공회의소 취업플랫폼과 취업특강도 함께 지원합니다.',
  },
  {
    id: 5,
    question: '훈련은 어디서, 어떤 방식으로 진행되나요?',
    answer:
      '서울 관악구 봉천로 227 한국정보교육원(당곡역 2번출구)에서 실장비를 활용한 100% 집체훈련으로 진행합니다. 일과는 09:00~18:00이며, 일과 후에는 강의실을 개방해 자율학습과 프로젝트를 이어갈 수 있습니다.',
  },
  {
    id: 6,
    question: '국민내일배움카드가 꼭 필요한가요?',
    answer:
      'K-디지털 트레이닝 과정이므로 국민내일배움카드 발급과 참여 가능 여부 확인이 필요합니다. 카드가 없다면 상담 시 발급 절차를 안내받을 수 있습니다. 훈련비·훈련장려금 지원 기준은 모집공고와 고용24 안내를 기준으로 합니다.',
  },
];
