import { FaqItem } from '../types';

export const T3Q_HERO_SUMMARY = {
  kicker: 'K-Digital Training · AI Campus',
  heroTitle: '모빌리티 AX 융합가',
  campus: '서울캠퍼스',
  courseTitle: '[AI Campus · 티쓰리큐(T3Q)] 모빌리티 AX 융합가 양성과정 (자율주행·교통관제 Vision AI)',
  startLabel: '개강일',
  startDday: 'D-60',
  capacityLabel: '모집인원',
  capacity: '20명',
  periodLabel: '개강일정',
  period: '2027-02-22 ~ 2027-06-17',
  timeLabel: '교육시간',
  time: '09:00~17:50(월-금)',
  tuitionLabel: '교육비',
  originalTuition: '11,616,000원',
  finalTuition: '0원',
  stipendLabel: '훈련장려금',
  stipend: '국취제 연계시 최대 105만원 지원',
};

export const T3Q_GROWTH_DATA = {
  title: '자율주행 시범운행지구 확대',
  startYear: '2020년',
  startValue: '6개',
  growthRate: '817%',
  endYear: '2025년',
  endValue: '55개',
  source: '국토교통부, 첨단 모빌리티 자율주행 실증도시 추진방안(2026)',
};

export const T3Q_JOB_ROLES_OVERVIEW = [
  {
    num: '01',
    title: '교통 데이터 수집·분석',
    lines: ['교통 영상과 차량·도로 데이터 수집', 'AI 학습에 필요한 데이터 구축'],
  },
  {
    num: '02',
    title: 'AI 모델 학습·최적화',
    lines: ['교통 객체 인식 모델 학습', '현장 환경에 맞춘 성능 개선'],
  },
  {
    num: '03',
    title: '실시간 AI 서비스 구현',
    lines: ['현장 장비에 AI 모델 배포', '실시간 교통 상황 감지'],
  },
  {
    num: '04',
    title: '통합관제 및 운영',
    lines: ['디지털 트윈·AI Agent 연계', '교통 상황 분석 및 관제 업무 지원'],
  },
];

export const T3Q_AI_USE_CASES = [
  {
    id: 'stopped',
    num: '01',
    title: '정지 차량 감지',
    description:
      'AI가 도로 위 차량의 움직임을 분석하고, 일정 시간 이상 정지한 차량을 감지합니다.',
    techLabel: '이 과정에서 배우는 핵심 기술:',
    techs: ['차량 객체 인식 및 추적', '정지 차량 감지'],
    accent: 'violet' as const,
  },
  {
    id: 'wrong-way',
    num: '02',
    title: '역주행 차량 감지',
    description:
      '차량의 이동 방향을 분석하여 역주행 여부를 판단하고, 위험 상황을 관제센터에 전달합니다.',
    techLabel: '이 과정에서 배우는 핵심 기술:',
    techs: ['차량 이동 경로 추적', '주행 방향 분석'],
    accent: 'rose' as const,
  },
  {
    id: 'pedestrian',
    num: '03',
    title: '보행자 차도 진입 감지',
    description:
      '도로에 진입한 보행자를 인식하고, 차량과 보행자의 위치를 분석해 위험 상황을 감지합니다.',
    techLabel: '이 과정에서 배우는 핵심 기술:',
    techs: ['보행자 객체 인식', '차도 진입 여부 분석'],
    accent: 'indigo' as const,
  },
];

export const T3Q_POSTER_CURRICULUM_FLOW = [
  { title: '모빌리티·교통 AX 이해', subtitle: '지능형 교통체계, 모빌리티 AX' },
  { title: '교통 데이터 엔지니어링', subtitle: 'Python, 교통 데이터, 실시간 처리' },
  { title: 'Vision AI 기반 객체 인식', subtitle: '영상 분석, 객체 감지·추적' },
  { title: '자율주행 관제·V2X 연계', subtitle: '차량 데이터, 도로 인프라 연계' },
  { title: '디지털 트윈·시뮬레이션', subtitle: '3D 모델링, 교통 상황 시뮬레이션' },
  { title: 'LLM 기반 관제 지원 Agent', subtitle: 'RAG, AI Agent, 관제 업무 지원' },
  { title: '배포·운영 및 품질 관리', subtitle: '컨테이너 배포, 서비스 품질 관리' },
];

export const T3Q_POSTER_PROJECTS = [
  {
    badge: 'PROJECT 01',
    title: '교통 영상 데이터셋 구축 및 객체 검지 모델 개발',
    bullets: [
      '실제 도로 환경 영상 대상 학습 데이터셋 구축',
      '객체 검지·추적 모델 학습·평가',
      '원거리·야간·악천후 등 조건별 성능 비교',
    ],
  },
  {
    badge: 'PROJECT 02',
    title: 'Edge·Mobile AI 실시간 교통 이벤트 검지 서비스',
    bullets: [
      'Edge Controller 또는 스마트폰 환경에 배포',
      '보행자 안전 이벤트를 실시간 검지·전파하는 서비스 구축',
      '오탐 관리와 임계값 튜닝',
    ],
  },
  {
    badge: 'PROJECT 03',
    title: 'Digital Twin 연계 관제 대시보드와 LLM Agent',
    bullets: [
      '검지 이벤트를 디지털 트윈으로 재현·관제 대시보드 표출',
      'LLM Agent의 상황 요약·보고서 생성',
    ],
  },
];

export const T3Q_JOB_FIELDS = [
  {
    title: '컴퓨터 비전 개발자',
    description: '교통 영상에서 차량과 보행자를 감지·추적하는 모델을 개발하고 성능을 개선',
  },
  {
    title: 'Edge AI 개발자',
    description: 'AI 모델을 경량화하여 카메라, 현장 장치, 스마트폰에 탑재',
  },
  {
    title: '교통 데이터 엔지니어',
    description: '현장설비, 차량, 공공데이터를 수집해 실시간으로 처리하고 품질을 관리',
  },
  {
    title: 'ITS·자율주행 관제 개발자',
    description: '도로와 자율주행차 정보를 통합하는 관제 플랫폼 개발',
  },
  {
    title: '디지털 트윈 개발자',
    description: '도로를 3D로 구현하고 돌발상황과 교통정책을 시뮬레이션',
  },
  {
    title: 'LLM Agent 개발자',
    description: '문서 검색과 보고서 작성 등 업무를 지원하는 LLM 서비스를 개발',
  },
];

export const T3Q_POSTER_TARGETS = [
  '컴퓨터·SW·AI·데이터 관련 전공자',
  '프로그래밍을 공부한 교통·자동차·도시·물류 분야 전공자',
  'Python·SQL·데이터 분석 학습 경험이 있는 사람',
  '개발 프로젝트 경험을 바탕으로 AI 분야 취업을 희망하는 사람',
];

export const T3Q_KEY_POINTS = [
  {
    id: 1,
    title: '모빌리티 산업의 AI 전환',
    description:
      '교통량 분석, 돌발상황 감지, 교통 흐름 예측 등 모빌리티 산업 전반에서 AI 기술의 활용이 확대되고 있습니다.',
  },
  {
    id: 2,
    title: '교통 데이터 분석 역량',
    description:
      '차량의 이동 정보와 교통 영상 등 다양한 데이터를 수집하고, 교통 환경의 특성을 파악하는 데이터 분석 역량이 필요합니다.',
  },
  {
    id: 3,
    title: 'AI 기반 영상 인식 기술',
    description:
      '도로 위 차량과 보행자를 식별하고, 정지 차량이나 역주행 등 돌발상황을 자동으로 감지하는 AI 기술이 활용되고 있습니다.',
  },
  {
    id: 4,
    title: 'AI 교통 관제 시스템 구현',
    description:
      '데이터 분석과 AI 모델 개발을 넘어, 분석 결과를 실시간으로 모니터링하고 교통 관제에 활용하는 시스템 구현 역량이 중요합니다.',
  },
];

export const T3Q_RECOMMENDED_TARGETS = [
  '컴퓨터·SW·AI·데이터 관련 전공자',
  '프로그래밍을 공부한 교통·도시·자동차·물류 분야 전공자',
  'Python·SQL·데이터 분석 학습 경험이 있는 사람',
  '개발 프로젝트 경험을 바탕으로 AI 분야 취업을 희망하는 사람',
];

export const T3Q_CAREER_SUPPORT_STEPS = [
  {
    step: 'STEP 1',
    title: '1:1 상담으로 취업전략 설계',
    items: ['취업역량 진단', '취업 니즈 분석', '맞춤형 채용정보 제공'],
  },
  {
    step: 'STEP 2',
    title: '실전 취업 준비',
    items: ['취업역량 강화 교육', '이력서·자기소개서 1:1 첨삭', '면접특강&모의면접'],
  },
  {
    step: 'STEP 3',
    title: '취업활동 지원',
    items: ['동행면접', '채용행사&현장면접', '대외 취업정보 제공'],
  },
  {
    step: 'STEP 4',
    title: '6개월 사후관리',
    items: ['취업 후 적응 상담', '경력 개발 코칭', '6개월 지속 모니터링'],
  },
];

export interface T3qCurriculumStep {
  step: string;
  title: string;
  items: string[];
  isProject?: boolean;
}

export const T3Q_CURRICULUM_STEPS: T3qCurriculumStep[] = [
  {
    step: 'STEP 1',
    title: '모빌리티·교통 AX 기초',
    items: ['지능형 교통체계', '모빌리티 AX'],
  },
  {
    step: 'STEP 2',
    title: '교통 데이터 엔지니어링',
    items: ['Python', '교통 데이터', '실시간 처리'],
  },
  {
    step: 'STEP 3',
    title: 'Vision AI 기반 객체 인식',
    items: ['영상 분석', '객체 감지·추적'],
  },
  {
    step: 'STEP 4',
    title: '자율주행 관제·V2X 연계',
    items: ['차량 데이터', '도로 인프라 연계'],
  },
  {
    step: 'STEP 5',
    title: '디지털 트윈·시뮬레이션',
    items: ['3D 모델링', '교통 상황 시뮬레이션'],
  },
  {
    step: 'STEP 6',
    title: 'LLM 기반 관제 지원 Agent',
    items: ['RAG', 'AI Agent', '관제 업무 지원'],
  },
  {
    step: 'STEP 7',
    title: '배포·운영 및 품질 관리',
    items: ['컨테이너 배포', '서비스 품질 관리'],
  },
  {
    step: 'STEP 8',
    title: 'P1 교통 영상 객체 검지 모델 개발',
    items: [
      '실제 도로 환경 영상 대상 라벨링 규약 수립 및 학습 데이터셋 구축',
      '객체 검지·추적 모델 학습·평가, 원거리·야간·악천후 등 조건별 성능 비교',
    ],
    isProject: true,
  },
  {
    step: 'STEP 9',
    title: 'P2 실시간 교통 이벤트 검지 서비스',
    items: [
      'P1 모델을 경량화하여 Edge Controller 또는 스마트폰 환경에 배포',
      '돌발·위반·보행자 안전 이벤트를 실시간 검지·전파하는 서비스 구축, 오탐 관리와 임계값 튜닝',
    ],
    isProject: true,
  },
  {
    step: 'STEP 10',
    title: 'P3 디지털 트윈 관제와 LLM Agent',
    items: [
      '검지 이벤트를 디지털 트윈으로 재현하고 실시간 관제 대시보드로 표출',
      '관제 매뉴얼·법규 지식베이스 기반 LLM Agent의 상황 요약·보고서 생성과 관제원 승인(HITL) 흐름',
    ],
    isProject: true,
  },
  {
    step: 'STEP 11',
    title: 'P4 성과물 발표',
    items: ['P1~P3 산출물 통합 정리'],
    isProject: true,
  },
];

export const T3Q_FAQ_ITEMS: FaqItem[] = [
  {
    id: 1,
    question: '교통 관련 지식이나 전공이 필요한가요?',
    answer:
      '교통 관련 전공이나 실무 경험이 반드시 필요한 것은 아닙니다. 교육 초기 교통체계와 관제 시스템의 구조를 현직자 강의로 학습하며, 모빌리티 산업과 AI 기술에 대한 관심이 있다면 지원할 수 있습니다.',
  },
  {
    id: 2,
    question: 'Python 실력은 어느 정도 필요하나요?',
    answer:
      '반복문, 함수, 파일 처리 등 기본적인 프로그래밍이 가능한 수준을 권장합니다. 본 과정은 Python 기초를 별도 교과로 편성하지 않은 중급 과정으로, 개강 전 선수학습 자료를 제공하고, 입과 시 수준 진단을 거쳐 보충학습을 지원할 예정입니다. 본 과정은 입문이 아닌 AI 기술을 활용한 프로젝트 중심의 교육 과정입니다.',
  },
  {
    id: 3,
    question: '자율주행 자동차를 개발하는 과정인가요?',
    answer:
      '자율주행 차량 자체를 개발하는 과정은 아닙니다. 교통 영상과 차량 데이터를 활용해 위험 상황을 감지하고, AI 기반 교통관제 서비스를 구현하는 과정입니다.',
  },
  {
    id: 4,
    question: '실제 교통 환경에서 실습하나요?',
    answer:
      '프로젝트 결과를 자율주행 시범운행지구 등 테스트베드에서 검증할 예정입니다. 유티정보 담당자가 동행하며, 구체적인 실습 장소와 일정은 개강 후 안내됩니다.',
  },
  {
    id: 5,
    question: '수료 후 어떤 직무로 취업할 수 있나요?',
    answer:
      'AI 서비스 개발자, 컴퓨터 비전 개발자, 교통관제 시스템 개발자, 스마트 모빌리티 솔루션 개발자 등의 직무를 고려할 수 있습니다. 세부 취업 분야는 기업마다 요구하는 개발 경험과 고객 대응 역량이 다르므로 채용 공고별 확인이 필요합니다. 교육 수료가 취업을 보장하지는 않습니다.',
  },
];
