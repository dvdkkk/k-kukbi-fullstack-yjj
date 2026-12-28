import React, { useEffect, useMemo, useState } from 'react';
import {
  Search,
  LayoutGrid,
  FileText,
  AlertTriangle,
  ListChecks,
  RefreshCw,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Users,
  Calendar,
  Clock,
  Gift,
  ShieldCheck,
} from 'lucide-react';
import { COURSE_SUMMARY } from '../../data/bootcampData';
import { CONSULTATION_URL, handlePhoneClick } from '../../utils/navigation';
import { fetchScheduleD9 } from '../../utils/googleSheetSchedule';
import {
  HERO_KPI_CARDS,
  OVERVIEW_TABS,
  OVERVIEW_PILLARS,
  CURRICULUM_STEPS,
  PROJECT_META_ROWS,
  PERFORMABLE_TASKS,
  PORTFOLIO_DELIVERABLES,
  JOB_ROLES,
  COMPANY_TYPES,
  OUTCOMES_REGION_DATA,
  OUTCOMES_NCS_DATA,
  PARTNER_STATS,
  PARTNER_COMPANIES,
  INFRA_FACILITIES,
  GLOSSARY_CATEGORIES,
  GLOSSARY_TERMS,
  ADMISSION_TARGETS,
  ADMISSION_SELECTION_STEPS,
  ADMISSION_EVALUATION,
  CAREER_FLOW_STEPS,
} from '../../data/cloudCourseData';

interface CloudLandingSectionsProps {
  onOpenApplication: () => void;
}

const DeliverableIcon: React.FC<{ name: string }> = ({ name }) => {
  switch (name) {
    case 'grid':
      return <LayoutGrid className="w-4 h-4 text-slate-600" />;
    case 'file':
      return <FileText className="w-4 h-4 text-slate-600" />;
    case 'alert':
      return <AlertTriangle className="w-4 h-4 text-slate-600" />;
    case 'list':
      return <ListChecks className="w-4 h-4 text-slate-600" />;
    case 'refresh':
      return <RefreshCw className="w-4 h-4 text-slate-600" />;
    default:
      return <CheckCircle2 className="w-4 h-4 text-slate-600" />;
  }
};

export const CloudLandingSections: React.FC<CloudLandingSectionsProps> = ({
  onOpenApplication,
}) => {
  const [activeOverviewIdx, setActiveOverviewIdx] = useState(0);
  const [expandedSubject, setExpandedSubject] = useState<string | null>(null);
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [selectedGlossaryCategory, setSelectedGlossaryCategory] =
    useState<(typeof GLOSSARY_CATEGORIES)[number]>('전체');
  const [showAllGlossary, setShowAllGlossary] = useState(false);
  const [liveSchedule, setLiveSchedule] = useState<string>('');

  useEffect(() => {
    let isMounted = true;
    fetchScheduleD9('2027.01.18 [6개월 과정]').then((value) => {
      if (isMounted) {
        setLiveSchedule(value);
      }
    });
    return () => {
      isMounted = false;
    };
  }, []);

  const activeOverview = OVERVIEW_TABS[activeOverviewIdx];

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    return GLOSSARY_TERMS.filter((item) => {
      const matchesCat =
        selectedGlossaryCategory === '전체' || item.category === selectedGlossaryCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        item.term.toLowerCase().includes(q) ||
        item.subTerm.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.sourceCourse.toLowerCase().includes(q)
      );
    });
  }, [glossaryQuery, selectedGlossaryCategory]);

  const isDefaultUnfilteredGlossary =
    glossaryQuery.trim() === '' && selectedGlossaryCategory === '전체';

  const visibleGlossary = useMemo(() => {
    if (!isDefaultUnfilteredGlossary || showAllGlossary) {
      return filteredGlossary;
    }
    const vpcIndex = filteredGlossary.findIndex((item) => item.term === 'VPC');
    return vpcIndex >= 0 ? filteredGlossary.slice(0, vpcIndex + 1) : filteredGlossary;
  }, [filteredGlossary, isDefaultUnfilteredGlossary, showAllGlossary]);

  const hasHiddenGlossary =
    isDefaultUnfilteredGlossary && !showAllGlossary && visibleGlossary.length < filteredGlossary.length;

  const toggleSubject = (key: string) => {
    setExpandedSubject((prev) => (prev === key ? null : key));
  };

  return (
    <div className="w-full font-sans">
      {/* =========================================================
          HERO SECTION
      ========================================================= */}
      <section
        id="hero"
        className="relative bg-[#0c1424] text-white pt-28 pb-14 md:pt-32 md:pb-20 overflow-hidden"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.035) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#131e33] border border-white/10 text-xs font-medium text-slate-300 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee]" />
                <span>2026 K-디지털 트레이닝 · 디지털 신기술 · 신기술과정</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] mb-5 text-white">
                <span className="text-[#22d3ee]">클라우드</span>를 운영하고
                <br />
                <span className="text-[#22d3ee]">AI 서비스</span>까지
                <br />
                안정적으로 지키는
                <br />
                엔지니어
              </h1>

              <p className="text-base sm:text-lg font-bold text-slate-200 mb-3">
                하이브리드 클라우드 기반 AI 서비스 플랫폼운영 엔지니어 양성과정
              </p>

              <p className="text-base sm:text-lg text-slate-300/90 font-medium leading-relaxed max-w-xl">
                프라이빗 클라우드와 퍼블릭 클라우드(AWS)를 연결한 운영환경에서 서비스 구축, 컨테이너
                배포, 운영상태 확인, 장애 대응, 운영문서 작성까지 기업 신입 운영 엔지니어의 실제
                업무 흐름을 1,000시간 동안 훈련합니다.
              </p>
            </div>

            {/* Right Architecture Diagram Card */}
            <div className="lg:col-span-6">
              <div className="bg-[#111a2c]/95 border border-white/10 rounded-2xl p-5 sm:p-7 shadow-2xl">
                {/* Private + Public Cloud Boxes */}
                <div className="grid grid-cols-1 sm:grid-cols-11 gap-3 items-center">
                  {/* Private Cloud */}
                  <div className="sm:col-span-5 bg-[#0d1525] border border-white/10 rounded-xl p-4">
                    <div className="mb-3">
                      <span className="block text-xs font-bold tracking-wider text-slate-400">
                        PRIVATE CLOUD
                      </span>
                      <span className="text-xs font-semibold text-slate-300">
                        vSphere · ESXi
                      </span>
                    </div>
                    <div className="space-y-2 text-xs font-medium text-slate-200">
                      <div className="bg-[#182338] border border-white/10 rounded-lg px-3 py-2 text-center">
                        Web · WAS · DB
                      </div>
                      <div className="bg-[#182338] border border-white/10 rounded-lg px-3 py-2 text-center">
                        Storage · Backup
                      </div>
                      <div className="bg-[#182338] border border-white/10 rounded-lg px-3 py-2 text-center">
                        Ansible · Docker
                      </div>
                    </div>
                  </div>

                  {/* VPN Connector */}
                  <div className="sm:col-span-1 flex sm:flex-col items-center justify-center py-1">
                    <div className="hidden sm:block w-full border-t border-dashed border-slate-500/70" />
                    <span className="text-xs font-bold text-slate-400 px-1.5 py-0.5 bg-[#111a2c] rounded">
                      VPN
                    </span>
                    <div className="hidden sm:block w-full border-t border-dashed border-slate-500/70" />
                  </div>

                  {/* Public Cloud */}
                  <div className="sm:col-span-5 bg-[#0d1525] border border-white/10 rounded-xl p-4">
                    <div className="mb-3">
                      <span className="block text-xs font-bold tracking-wider text-slate-400">
                        PUBLIC CLOUD
                      </span>
                      <span className="text-xs font-semibold text-slate-300">AWS · EKS</span>
                    </div>
                    <div className="space-y-2 text-xs font-medium text-slate-200">
                      <div className="bg-[#182338] border border-white/10 rounded-lg px-3 py-2 text-center">
                        VPC · ALB · EC2
                      </div>
                      <div className="bg-[#10293d] border border-[#22d3ee]/60 rounded-lg px-3 py-2 text-center text-[#38bdf8] font-bold">
                        AI Service (LLM)
                      </div>
                      <div className="bg-[#182338] border border-white/10 rounded-lg px-3 py-2 text-center">
                        Kubernetes · GitOps
                      </div>
                    </div>
                  </div>
                </div>

                {/* Downward Connectors */}
                <div className="grid grid-cols-2 gap-4 py-2 text-center text-slate-500 text-xs">
                  <div>↓</div>
                  <div>↓</div>
                </div>

                {/* Observability Bar */}
                <div className="bg-[#0d1525] border border-white/10 rounded-xl p-4">
                  <span className="block text-xs font-bold tracking-wider text-slate-400 mb-1">
                    OBSERVABILITY
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-slate-200">
                    Log · Metric · Alert · Prometheus · Grafana · 장애 대응
                  </p>
                </div>

                <p className="mt-4 text-center text-xs text-slate-400">
                  2차 프로젝트 구성 예 — 하이브리드 클라우드 기반 AI 서비스 호스팅 및 통합 관제
                </p>
              </div>
            </div>
          </div>

          {/* 4 KPI Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {HERO_KPI_CARDS.map((card) => (
              <div
                key={card.label}
                className={`rounded-xl p-5 sm:p-6 transition-all ${
                  card.highlight
                    ? 'bg-[#eb2a78] text-white shadow-xl shadow-[#eb2a78]/20'
                    : 'bg-[#121c2f] border border-white/10 text-white'
                }`}
              >
                <div className="text-3xl sm:text-4xl font-black tracking-tight tabular-nums leading-none mb-2">
                  {card.value}
                  <span className="text-xl sm:text-2xl font-bold ml-0.5">{card.unit}</span>
                </div>
                <p
                  className={`text-xs font-medium ${
                    card.highlight ? 'text-pink-100' : 'text-slate-400'
                  }`}
                >
                  {card.label}
                </p>
              </div>
            ))}
          </div>

          {/* Hero Content Grid: Info Card & Callout */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Main Info Card */}
            <div className="lg:col-span-8 bg-[#111a2c]/95 rounded-2xl p-6 sm:p-8 border border-white/10 shadow-2xl relative overflow-hidden flex flex-col justify-between">
              <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-br from-[#22d3ee]/10 to-transparent rounded-bl-full pointer-events-none"></div>

              <div className="mb-6">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#22d3ee] mb-4 flex items-center gap-2">
                  <Sparkles className="w-4 h-4" />
                  <span>부트캠프 상세 모집 요강</span>
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* 모집인원 */}
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#0d1525] border border-white/10">
                    <div className="p-2 rounded-lg bg-[#10293d] text-[#22d3ee] mt-0.5">
                      <Users className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-medium text-slate-400 block">모집인원</span>
                      <span className="text-sm font-bold text-white">{COURSE_SUMMARY.capacity}</span>
                      <span className="ml-2 text-xs font-semibold text-[#22d3ee] bg-[#22d3ee]/10 px-1.5 py-0.5 rounded">
                        선착순 마감예정
                      </span>
                    </div>
                  </div>

                  {/* 개강일정 */}
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#0d1525] border border-white/10">
                    <div className="p-2 rounded-lg bg-[#10293d] text-[#22d3ee] mt-0.5">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-medium text-slate-400 block">개강일정</span>
                      <span className="text-sm font-bold text-white whitespace-pre-line">
                        {liveSchedule || '일정 확인 중...'}
                      </span>
                    </div>
                  </div>

                  {/* 교육시간 */}
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#0d1525] border border-white/10">
                    <div className="p-2 rounded-lg bg-[#10293d] text-[#22d3ee] mt-0.5">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-medium text-slate-400 block">교육시간</span>
                      <span className="text-sm font-bold text-white">{COURSE_SUMMARY.schedule}</span>
                    </div>
                  </div>

                  {/* 훈련장려금 */}
                  <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#0d1525] border border-[#22d3ee]/25">
                    <div className="p-2 rounded-lg bg-[#10293d] text-[#38bdf8] mt-0.5">
                      <Gift className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-medium text-slate-400 block">훈련장려금</span>
                      <span className="text-sm font-bold text-[#38bdf8]">{COURSE_SUMMARY.stipendNote}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Price Box */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-[#0d1525] via-[#111a2c] to-[#0c1424] border border-[#22d3ee]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-slate-400 block">수강료 (원수강료 → 자비부담금)</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-sm text-slate-400 line-through">9,633,112원</span>
                    <span className="text-2xl font-black text-[#22d3ee]">{COURSE_SUMMARY.discountedPrice}</span>
                    <span className="text-xs font-bold text-[#38bdf8] bg-[#10293d] border border-[#22d3ee]/30 px-2 py-0.5 rounded-full">
                      95% 이상 국비지원
                    </span>
                  </div>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={onOpenApplication}
                  className="w-full sm:w-auto flex-1 py-4 px-8 rounded-xl bg-[#eb2a78] hover:bg-[#d61e68] text-white font-extrabold text-base tracking-wide shadow-xl shadow-[#eb2a78]/25 hover:shadow-[#eb2a78]/40 transition-all flex items-center justify-center gap-2 group active:scale-95 cursor-pointer"
                >
                  <span>교육문의하기</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <a
                  href="#curriculum"
                  className="w-full sm:w-auto py-4 px-6 rounded-xl bg-[#162033] hover:bg-[#1e2b42] text-slate-200 hover:text-white font-bold text-sm text-center border border-white/15 transition-colors"
                >
                  커리큘럼 미리보기
                </a>
              </div>
            </div>

            {/* Side Highlights Card */}
            <div className="lg:col-span-4 bg-gradient-to-br from-[#121c2f] to-[#0d1525] rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col justify-between shadow-xl">
              <div>
                <div className="w-12 h-12 rounded-xl bg-[#10293d] border border-[#22d3ee]/30 flex items-center justify-center mb-5 text-[#22d3ee]">
                  <ShieldCheck className="w-6 h-6" />
                </div>

                <h3 className="text-xl font-bold text-white mb-3">
                  국비지원 & 한정 선발
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed mb-6">
                  고용노동부 국민내일배움카드 발급 시 수강료 부담 없이 6개월 동안 실무 프로젝트와 AI 풀스택 개발 역량을 집중 습득합니다.
                </p>

                <ul className="space-y-3 mb-6">
                  {[
                    '소수 정예 25명 밀착 코칭',
                    '100% 오프라인 실무 집중 훈련',
                    '1:1 이력서 첨삭 및 기업 매칭',
                    '최대 월 80만원 훈련장려금 지급'
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2.5 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-[#22d3ee] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-[#0c1424] border border-[#22d3ee]/25 text-center">
                <span className="text-xs text-slate-400 block mb-1">문의 전화</span>
                <a
                  href={CONSULTATION_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => handlePhoneClick(e, '1599-3823')}
                  className="text-xl font-extrabold text-[#22d3ee] hover:text-[#38bdf8] hover:underline cursor-pointer block transition-colors"
                  title="문의 전화 1599-3823 (PC: 상담신청 / 모바일: 전화연결)"
                >
                  1599-3823
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          01 — OVERVIEW
      ========================================================= */}
      <section id="overview" className="bg-[#f8fafc] text-slate-900 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              01 — Overview
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-snug mb-4">
              신입 운영 엔지니어의 입사 초기 업무를 기준으로 설계했습니다
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              참여기업 직무수요조사(20개 기업 응답)와 IT 인프라 분야 재직 수료생 13명의 초기
              업무자료를 분석한 결과, 기업은 신입에게 단독 설계보다{' '}
              <strong className="text-slate-900 font-bold">
                설치·설정·점검·로그 확인·장애 대응 보조·운영문서 작성
              </strong>
              을 먼저 요구했습니다. 본 과정은 이 업무 흐름을 그대로 훈련 순서로 옮겼습니다.
            </p>
          </div>

          {/* Interactive 5-Step Tabs Card */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm mb-6">
            <div className="grid grid-cols-2 sm:grid-cols-5 border-b border-slate-200">
              {OVERVIEW_TABS.map((tab, idx) => {
                const isActive = idx === activeOverviewIdx;
                return (
                  <button
                    key={tab.step}
                    onClick={() => setActiveOverviewIdx(idx)}
                    className={`p-4 text-left transition-all border-b-2 cursor-pointer ${
                      isActive
                        ? 'border-blue-600 bg-blue-50/40'
                        : 'border-transparent hover:bg-slate-50'
                    }`}
                  >
                    <span
                      className={`block text-xs font-bold tabular-nums mb-1 ${
                        isActive ? 'text-blue-600' : 'text-slate-400'
                      }`}
                    >
                      {tab.step}
                    </span>
                    <span
                      className={`block text-sm font-bold ${
                        isActive ? 'text-slate-900' : 'text-slate-600'
                      }`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-2.5">
                  {activeOverview.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {activeOverview.description}
                </p>
              </div>
              <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-slate-100 lg:pl-6">
                <div>
                  <span className="block text-xs font-bold text-blue-600 mb-1">현장 업무</span>
                  <p className="text-sm font-semibold text-slate-800">{activeOverview.fieldWork}</p>
                </div>
                <div>
                  <span className="block text-xs font-bold text-slate-500 mb-1">관련 교과</span>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {activeOverview.relatedSubjects}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 3 Pillar Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {OVERVIEW_PILLARS.map((pillar) => (
              <div
                key={pillar.kicker}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs"
              >
                <span className="block text-xs font-bold text-blue-600 mb-2">{pillar.kicker}</span>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2.5">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          02 — CURRICULUM
      ========================================================= */}
      <section id="curriculum" className="bg-[#f1f5f9] text-slate-900 py-16 md:py-24 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              02 — Curriculum
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-snug mb-3">
              기초 운영 → 플랫폼 → 클라우드·AI 운영 → 프로젝트 고도화
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              정규교과 664시간, 프로젝트 320시간, 재량교과 16시간. 앞 단계에서 만든 환경이 다음
              단계의 실습 대상이 되도록 순서를 짰습니다.
            </p>
          </div>

          {/* Stacked Bar Chart */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 mb-8 shadow-xs">
            <div className="flex w-full h-11 rounded-lg overflow-hidden text-xs font-bold">
              <div
                style={{ width: '66.4%' }}
                className="bg-[#1d63ed] text-white flex items-center px-3.5 whitespace-nowrap"
              >
                정규교과 664H
              </div>
              <div
                style={{ width: '32%' }}
                className="bg-[#eb2a78] text-white flex items-center px-3.5 whitespace-nowrap"
              >
                프로젝트 320H
              </div>
              <div style={{ width: '1.6%' }} className="bg-slate-400" title="재량교과 16H" />
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-5 text-xs text-slate-600 font-medium">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#1d63ed]" />
                <span>정규교과 664H</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-xs bg-[#eb2a78]" />
                <span>프로젝트 320H</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-xs bg-slate-400" />
                <span>재량교과 16H (입학·수료, 기업특강, 현장견학, 취업특강)</span>
              </div>
            </div>
          </div>

          {/* 4 STEP Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {CURRICULUM_STEPS.map((step) => (
              <div
                key={step.stepLabel}
                className="bg-white border border-slate-200/80 rounded-2xl p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex flex-col"
              >
                <div className="pb-5 mb-1 border-b border-slate-200/80">
                  <span className="inline-block px-3 py-1 rounded-full bg-[#e8f1ff] text-[#0066ff] text-[11px] font-extrabold tracking-wide mb-3.5">
                    {step.stepLabel}
                  </span>
                  <h3 className="text-lg font-bold text-[#111827] leading-snug mb-1.5">
                    {step.title}
                  </h3>
                  <span className="block text-xs text-[#6b7280] font-medium">
                    {step.subtitle}
                  </span>
                </div>

                <div className="divide-y divide-slate-200/70 flex-1">
                  {step.subjects.map((subject) => {
                    const key = `${step.stepLabel}-${subject.name}`;
                    const isExpanded = expandedSubject === key;
                    const numericHours = parseInt(subject.hours, 10) || 0;
                    const barPct = Math.min(100, Math.max(4, Math.round((numericHours / 200) * 100)));
                    return (
                      <div key={key} className="py-4">
                        <button
                          type="button"
                          onClick={() => toggleSubject(key)}
                          className="w-full text-left group cursor-pointer block"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <span
                              className={`text-sm leading-snug group-hover:underline ${
                                subject.isProject
                                  ? 'text-[#f0136b] font-bold'
                                  : 'text-[#1f2937] font-semibold'
                              }`}
                            >
                              {subject.name}
                            </span>
                            <span className="shrink-0 text-sm font-bold tabular-nums text-[#111827]">
                              {subject.hours}
                            </span>
                          </div>
                          <div className="mt-2.5 h-[4px] w-full rounded-full bg-[#e5e7eb] overflow-hidden">
                            <div
                              style={{ width: `${barPct}%` }}
                              className={`h-full rounded-full ${
                                subject.isProject ? 'bg-[#f0136b]' : 'bg-[#0070f3]'
                              }`}
                            />
                          </div>
                        </button>
                        {isExpanded && (
                          <p className="mt-2.5 text-xs text-slate-600 bg-slate-50 border border-slate-200/80 rounded-lg p-2.5 leading-relaxed">
                            {subject.details}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 text-xs text-slate-500">
            ※ 단계별 시기는 교과목 로드맵 기준이며, 기수별 시간표에 따라 일부 조정될 수 있습니다.
            교과목명을 누르면 주요 학습내용이 보입니다.
          </p>
        </div>
      </section>

      {/* =========================================================
          03 — PROJECT
      ========================================================= */}
      <section
        id="project"
        className="bg-[#0c1424] text-white py-16 md:py-24"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#131e33] border border-white/10 text-blue-300 text-xs font-bold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee]" />
              03 — Project
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
              핵심 프로젝트 2개와 고도화 구간
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-300 leading-relaxed">
              기존에 3개 내외로 나눠 하던 프로젝트를 핵심 프로젝트 2개로 압축했습니다. 결과물을 만든
              뒤 고치고 문서화하는 시간이 부족했다는 운영 결과를 반영한 것입니다.
            </p>
          </div>

          {/* 2 Project Cards */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Project 01 */}
            <div className="bg-[#121c2f] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs font-bold text-[#22d3ee] tracking-wider mb-2">
                  PROJECT 01 · 120H
                </span>
                <h3 className="text-xl font-bold text-white mb-3">
                  Private Cloud Platform 구축
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  사내 업무서비스(전자결재, LMS, 헬프데스크 중 1개)를 프라이빗 클라우드에 올리고,
                  개발 협업과 컨테이너 배포 플랫폼을 구성합니다. 애플리케이션 기능 개발보다
                  Web·WAS·DB·저장소·네트워크 연동과 운영 검증에 초점을 둡니다.
                </p>

                <div className="mb-6">
                  <span className="block text-xs font-bold text-slate-400 mb-2.5">팀 주제</span>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] mt-2 shrink-0" />
                      <span>
                        사내 업무서비스 운영 인프라 구축 — 서비스 접근 흐름, 백업·복구, 장애 대응
                        절차 수행
                      </span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] mt-2 shrink-0" />
                      <span>
                        개발 협업 및 컨테이너 배포 플랫폼 구축 — Git·Harbor, Docker 배포, Ansible
                        자동화
                      </span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10">
                <span className="block text-xs font-bold text-slate-400 mb-2.5">산출물</span>
                <div className="flex flex-wrap gap-2">
                  {[
                    '시스템 구성도',
                    '구축 결과보고서',
                    '운영 절차서',
                    '장애 분석 보고서',
                    '백업·복구 검증 자료',
                  ].map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-md bg-[#182338] border border-white/10 text-xs font-medium text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Project 02 */}
            <div className="bg-[#121c2f] border border-white/10 rounded-2xl p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <span className="inline-block text-xs font-bold text-[#eb2a78] tracking-wider mb-2">
                  PROJECT 02 · 200H
                </span>
                <h3 className="text-xl font-bold text-white mb-3">
                  하이브리드 클라우드 기반 AI 서비스 호스팅 및 통합 관제 아키텍처 구축
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  1차에서 만든 프라이빗 환경을 AWS와 연결하고, LLM·RAG 서비스를 운영 대상으로
                  배포합니다. 트래픽 증가, 응답 지연, 배포 실패, 자원 부족 상황을 가정해 원인 확인과
                  복구 결과를 기록합니다.
                </p>

                <div className="mb-6">
                  <span className="block text-xs font-bold text-slate-400 mb-2.5">팀 주제</span>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                    {[
                      '하이브리드 클라우드 기반 AI 서비스 호스팅 아키텍처 구축',
                      'Kubernetes 기반 AI 서비스 배포 및 GitOps 자동화 구성',
                      'AI 서비스 운영상태 모니터링 및 장애 대응 체계 구축',
                      'AI 서비스 트래픽 제어 및 고가용성 복구 환경 구축',
                    ].map((topic) => (
                      <li key={topic} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#eb2a78] mt-2 shrink-0" />
                        <span>{topic}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Split Bar */}
                <div className="flex w-full h-9 rounded-lg overflow-hidden text-xs font-bold mb-6">
                  <div
                    style={{ width: '80%' }}
                    className="bg-[#1b2840] text-slate-200 flex items-center px-3.5 whitespace-nowrap"
                  >
                    구축·배포·운영 검증 160H
                  </div>
                  <div
                    style={{ width: '20%' }}
                    className="bg-[#eb2a78] text-white flex items-center justify-center px-2 whitespace-nowrap"
                  >
                    고도화 40H
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10">
                <span className="block text-xs font-bold text-slate-400 mb-2.5">산출물</span>
                <div className="flex flex-wrap gap-2">
                  {[
                    '아키텍처 구성도',
                    '배포 절차서·롤백 기록',
                    '운영 대시보드',
                    '장애 분석 보고서',
                    '복구 절차서',
                    '개선 결과보고서',
                  ].map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-md bg-[#182338] border border-white/10 text-xs font-medium text-slate-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Operation Metadata Table */}
          <div className="bg-[#121c2f] border border-white/10 rounded-2xl divide-y divide-white/10 overflow-hidden">
            {PROJECT_META_ROWS.map((row) => (
              <div
                key={row.label}
                className="p-4 sm:px-6 sm:py-4 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-4 items-baseline"
              >
                <span className="sm:col-span-2 text-xs font-bold text-slate-400">{row.label}</span>
                <p className="sm:col-span-10 text-xs sm:text-sm text-slate-200 leading-relaxed">
                  {row.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          04 — AFTER TRAINING
      ========================================================= */}
      <section id="after-training" className="bg-[#f8fafc] text-slate-900 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              04 — After Training
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
              수료 후 수행 업무와 취업 직무
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              &ldquo;무엇을 배웠는가&rdquo;보다 &ldquo;입사 첫 달에 무엇을 할 수 있는가&rdquo;를
              기준으로 정리했습니다. 훈련목표 수준은 NCS 5수준입니다.
            </p>
          </div>

          {/* Tasks + Portfolio Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
              <h3 className="text-sm font-extrabold text-slate-900 mb-5">수행 가능 업무</h3>
              <div className="space-y-4">
                {PERFORMABLE_TASKS.map((task) => (
                  <div key={task.num} className="flex items-start gap-3.5">
                    <span className="text-xs font-bold text-blue-600 tabular-nums mt-0.5 shrink-0">
                      {task.num}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{task.title}</h4>
                      <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">{task.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-white border border-slate-200 rounded-2xl p-6 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 mb-5">포트폴리오 산출물</h3>
                <div className="grid grid-cols-2 gap-3 mb-5">
                  {PORTFOLIO_DELIVERABLES.map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-50 border border-slate-200/80"
                    >
                      <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center shrink-0">
                        <DeliverableIcon name={item.icon} />
                      </div>
                      <span className="text-xs sm:text-sm font-bold text-slate-800">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">
                프로젝트 결과물은 면접에서 설계 의도, 구축 과정, 장애 대응 결과를 직접 설명할 수 있는
                형태로 정리합니다.
              </p>
            </div>
          </div>

          {/* Job Roles */}
          <div className="mb-8">
            <h3 className="text-sm font-extrabold text-slate-900 mb-4">취업 가능 직무</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {JOB_ROLES.map((job) => (
                <div
                  key={job.title}
                  className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs"
                >
                  <span
                    className={`block text-xs font-bold mb-1.5 ${
                      job.isMain ? 'text-blue-600' : 'text-slate-400'
                    }`}
                  >
                    {job.tier}
                  </span>
                  <h4 className="text-sm font-extrabold text-slate-900 leading-snug mb-2">
                    {job.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{job.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Company Types */}
          <div className="mb-8">
            <h3 className="text-sm font-extrabold text-slate-900 mb-3">주요 취업처 유형</h3>
            <div className="flex flex-wrap gap-2.5">
              {COMPANY_TYPES.map((type) => (
                <span
                  key={type}
                  className="px-4 py-2 rounded-lg bg-white border border-slate-200 text-xs sm:text-sm font-bold text-slate-800 shadow-xs"
                >
                  {type}
                </span>
              ))}
            </div>
          </div>

          {/* Big Blue Highlight Banner */}
          <div className="bg-[#1d63ed] text-white rounded-2xl p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-10 shadow-lg">
            <div className="text-5xl sm:text-6xl font-black tracking-tight tabular-nums shrink-0">
              80%+
            </div>
            <div>
              <h3 className="text-lg sm:text-xl font-extrabold mb-1">
                한국정보교육원 최근 3년·5년 평균 취업률
              </h3>
              <p className="text-xs sm:text-sm text-blue-100">
                KDT 과정 기준 기관 집계 · 신입 IT 채용이 줄어든 시기에도 80% 이상을 유지했습니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          05 — OUTCOMES
      ========================================================= */}
      <section id="outcomes" className="bg-[#f1f5f9] text-slate-900 py-16 md:py-24 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              05 — Outcomes
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
              고용24 공식 자료로 확인한 취업률
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              고용노동부 고용24에 공시된 한국정보교육원의 취업률입니다. 분홍 막대가 우리 기관, 회색
              막대가 비교 기준입니다.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Left Chart Card */}
            <OutcomeComparisonCard
              kicker="기관 전체 · 훈련기관 실시과정 평균 취업률"
              headlinePrefix="소재지역 대비"
              headlineStat="+32.5%p"
              yearNote="2025년 기준"
              baselineLabel="소재지역 취업률"
              kieiLabel="한국정보교육원 취업률"
              tableBaselineCol="소재지역"
              data={OUTCOMES_REGION_DATA}
              sourceUrl="https://esolet-ai.github.io/cloud/assets/img/work24-institution.png"
              popupWidth={665}
              popupHeight={643}
            />

            {/* Right Chart Card */}
            <OutcomeComparisonCard
              kicker="본 과정 직종 · NCS 정보기술운영"
              headlinePrefix="직종 평균 대비"
              headlineStat="+23.8%p"
              yearNote="2025년 기준"
              baselineLabel="정보기술운영 직종 평균"
              kieiLabel="한국정보교육원(해당 직종)"
              tableBaselineCol="직종 평균"
              data={OUTCOMES_NCS_DATA}
              sourceUrl="https://esolet-ai.github.io/cloud/assets/img/work24-ncs-occupation.png"
              popupWidth={673}
              popupHeight={677}
            />
          </div>

          <p className="text-xs text-slate-500 leading-relaxed">
            출처: 고용24 훈련기관 정보 공시 화면(2026년 11월 조회). 2026년 수치는 조회 시점까지 집계된
            값으로, 이후 수료·취업 확정에 따라 변동될 수 있습니다. 직종 취업률은 NCS 정보기술운영
            직종 기준이며, 본 과정 단독 성과가 아닌 같은 직종 기관 과정 전체의 평균입니다.
          </p>
        </div>
      </section>

      {/* =========================================================
          06 — PARTNERS & INFRA
      ========================================================= */}
      <section id="partners" className="bg-white text-slate-900 py-16 md:py-24 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              06 — Partners &amp; Infra
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
              참여기업 협력과 실습 환경
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              참여기업은 채용약정에 그치지 않고 과업자료, 실습자원, 기술자문, 멘토링을 과정에
              제공합니다.
            </p>
          </div>

          {/* 4 Partner KPIs */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {PARTNER_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-slate-50 border border-slate-200 rounded-xl p-5"
              >
                <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 tabular-nums mb-1">
                  {stat.value}
                </div>
                <span className="text-xs font-medium text-slate-500">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* 5 Partner Companies */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {PARTNER_COMPANIES.map((company) => (
              <div
                key={company.name}
                className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs"
              >
                <h3 className="text-lg font-bold text-slate-900 mb-2">{company.name}</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {company.description}
                </p>
              </div>
            ))}
          </div>

          {/* Practice Environment */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">실습 환경</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {INFRA_FACILITIES.map((facility) => (
                <div
                  key={facility.title}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-6"
                >
                  <span className="block text-xs font-bold text-blue-600 uppercase tracking-wider mb-1.5">
                    {facility.tag}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 mb-2">{facility.title}</h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {facility.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          07 — GLOSSARY
      ========================================================= */}
      <section id="glossary" className="bg-[#f1f5f9] text-slate-900 py-16 md:py-24 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              07 — Glossary
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
              과정 주요 용어 설명
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              과정 안내와 커리큘럼에 나오는 용어를 비전공자 기준으로 풀었습니다. 각 용어 아래에 어느
              교과에서 배우는지 표시했습니다.
            </p>
          </div>

          {/* Search & Category Controls */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 mb-6 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={glossaryQuery}
                  onChange={(e) => setGlossaryQuery(e.target.value)}
                  placeholder="용어 검색 (예: Kubernetes, 장애, GitOps)"
                  aria-label="용어 검색"
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                />
              </div>
              <span className="text-xs font-bold text-slate-500 tabular-nums shrink-0">
                {filteredGlossary.length}개 용어
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {GLOSSARY_CATEGORIES.map((cat) => {
                const isActive = selectedGlossaryCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedGlossaryCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Glossary Cards */}
          {visibleGlossary.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {visibleGlossary.map((item) => (
                  <div
                    key={item.term}
                    className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-2 mb-2">
                        <h3 className="text-sm sm:text-lg font-bold text-slate-900">
                          {item.term}
                        </h3>
                        <span className="text-xs font-semibold text-blue-600 shrink-0">
                          {item.subTerm}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-4">
                        {item.description}
                      </p>
                    </div>
                    <span className="text-xs font-medium text-slate-400 pt-2.5 border-t border-slate-100 block">
                      {item.sourceCourse}
                    </span>
                  </div>
                ))}
              </div>

              {(hasHiddenGlossary || (isDefaultUnfilteredGlossary && showAllGlossary)) && (
                <div className="mt-8 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setShowAllGlossary((prev) => !prev)}
                    className="px-7 py-3 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-900 font-bold text-sm shadow-xs transition-all cursor-pointer"
                  >
                    {hasHiddenGlossary
                      ? `더보기 (${filteredGlossary.length - visibleGlossary.length}개 용어)`
                      : '접기'}
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-10 text-center text-sm text-slate-500">
              검색 조건에 맞는 용어가 없습니다.
            </div>
          )}
        </div>
      </section>

      {/* =========================================================
          08 — ADMISSION
      ========================================================= */}
      <section id="admission" className="bg-[#f8fafc] text-slate-900 py-16 md:py-24 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              08 — Admission
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
              지원 안내
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              전공·자격만으로 판단하지 않습니다. 과정 이해도, 학습의지, 장기훈련 참여 가능성,
              취업목표를 단계별로 확인합니다.
            </p>
          </div>

          {/* 지원 대상 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 mb-6 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900 mb-4">지원 대상</h3>
            <ul className="space-y-2 mb-5">
              {ADMISSION_TARGETS.map((target) => (
                <li key={target} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                  <span>{target}</span>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/70">
                <span className="block text-xs font-bold text-blue-600 mb-1">우선 선발</span>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  컴퓨터공학·정보통신·소프트웨어 등 유관 전공, 관련 교육 이수, 자격 보유, 직무경험
                  중 하나 이상
                </p>
              </div>
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/70">
                <span className="block text-xs font-bold text-slate-700 mb-1">비전공자</span>
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                  과정 이해도, 학습계획, 부족역량 보완 가능성, 취업목표가 명확한 경우 선발 검토
                </p>
              </div>
            </div>
          </div>

          {/* 선발 절차 */}
          <div className="mb-6">
            <h3 className="text-lg font-bold text-slate-900 mb-4">선발 절차</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {ADMISSION_SELECTION_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="bg-white border border-slate-200 rounded-xl p-5 shadow-xs"
                >
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-bold tabular-nums mb-3">
                    {step.num}
                  </span>
                  <h4 className="text-sm font-extrabold text-slate-900 mb-1.5">{step.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 선발 평가 (100점) */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 mb-6 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900 mb-4">선발 평가 (100점)</h3>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-4">
              {ADMISSION_EVALUATION.map((item) => (
                <div
                  key={item.label}
                  className="bg-slate-50 border border-slate-200/80 rounded-xl p-4"
                >
                  <div className="text-2xl font-extrabold text-blue-600 tabular-nums mb-1">
                    {item.score}
                  </div>
                  <p className="text-xs font-bold text-slate-800 leading-snug">{item.label}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              ※ 훈련 지속 가능성 항목은 선발 배제 목적이 아니라 출결관리, 상담·학습지원 필요사항을
              미리 확인하기 위한 기준입니다. 기초역량이 부족해도 학습의지가 명확하면 입과 후 STEP
              콘텐츠, 보충학습, 개별상담으로 초기 적응을 지원합니다.
            </p>
          </div>

          {/* 취업지원 흐름 */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs">
            <h3 className="text-lg font-bold text-slate-900 mb-4">취업지원 흐름</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {CAREER_FLOW_STEPS.map((item) => (
                <div
                  key={item.stage}
                  className="bg-slate-50 border border-slate-200/80 rounded-xl p-4"
                >
                  <span className="block text-xs font-bold text-blue-600 mb-1">{item.stage}</span>
                  <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

interface OutcomeComparisonCardProps {
  kicker: string;
  headlinePrefix: string;
  headlineStat: string;
  yearNote: string;
  baselineLabel: string;
  kieiLabel: string;
  tableBaselineCol: string;
  data: { year: string; baseline: number; kiei: number; diff: string }[];
  sourceUrl: string;
  popupWidth: number;
  popupHeight: number;
}

const OutcomeComparisonCard: React.FC<OutcomeComparisonCardProps> = ({
  kicker,
  headlinePrefix,
  headlineStat,
  yearNote,
  baselineLabel,
  kieiLabel,
  tableBaselineCol,
  data,
  sourceUrl,
  popupWidth,
  popupHeight,
}) => {
  const handleOpenSizedPopup = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (typeof window === 'undefined') return;
    const width = Math.min(popupWidth, window.screen?.availWidth || popupWidth);
    const height = Math.min(popupHeight, window.screen?.availHeight || popupHeight);
    const left = Math.max(0, Math.round(((window.screen?.availWidth || width) - width) / 2));
    const top = Math.max(0, Math.round(((window.screen?.availHeight || height) - height) / 2));
    const popup = window.open(
      sourceUrl,
      '_blank',
      `width=${width},height=${height},left=${left},top=${top},resizable=yes,scrollbars=no`
    );
    if (popup) {
      e.preventDefault();
      popup.focus();
    }
  };
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-xs flex flex-col justify-between">
      <div>
        <span className="block text-xs font-bold text-slate-500 mb-2">{kicker}</span>
        <div className="flex flex-wrap items-baseline gap-2 mb-6">
          <span className="text-xl sm:text-2xl font-extrabold text-slate-900">{headlinePrefix}</span>
          <span className="text-xl sm:text-2xl font-extrabold text-[#eb2a78] tabular-nums">
            {headlineStat}
          </span>
          <span className="text-xs text-slate-400 font-medium">{yearNote}</span>
        </div>

        {/* Bar Chart */}
        <div className="border-b border-slate-200 pb-3 mb-4">
          <div className="grid grid-cols-3 gap-4 h-44 items-end px-2 sm:px-6">
            {data.map((row) => (
              <div key={row.year} className="flex flex-col items-center h-full justify-end">
                <div className="flex items-end justify-center gap-2 sm:gap-3 w-full h-36">
                  {/* Baseline Bar */}
                  <div className="flex flex-col items-center w-8 sm:w-10 h-full justify-end">
                    <span className="text-xs font-semibold text-slate-500 tabular-nums mb-1">
                      {row.baseline}
                    </span>
                    <div
                      style={{ height: `${row.baseline}%` }}
                      className="w-full bg-slate-300 rounded-t-sm"
                    />
                  </div>
                  {/* KIEI Bar */}
                  <div className="flex flex-col items-center w-8 sm:w-10 h-full justify-end">
                    <span className="text-xs font-bold text-[#eb2a78] tabular-nums mb-1">
                      {row.kiei}
                    </span>
                    <div
                      style={{ height: `${row.kiei}%` }}
                      className="w-full bg-[#eb2a78] rounded-t-sm"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-3 gap-4 text-center mt-2 px-2 sm:px-6">
            {data.map((row) => (
              <span key={row.year} className="text-xs font-bold text-slate-600 tabular-nums">
                {row.year}
              </span>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center gap-5 text-xs text-slate-500 font-medium mb-5">
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-slate-300" />
            <span>{baselineLabel}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-xs bg-[#eb2a78]" />
            <span>{kieiLabel}</span>
          </div>
        </div>

        {/* Data Table */}
        <div className="overflow-x-auto mb-5">
          <table className="w-full text-xs sm:text-sm text-left border-collapse tabular-nums">
            <thead>
              <tr className="border-b border-slate-200 text-slate-400 font-semibold">
                <th className="py-2 pr-3">연도</th>
                <th className="py-2 px-3">{tableBaselineCol}</th>
                <th className="py-2 px-3">한국정보교육원</th>
                <th className="py-2 pl-3 text-right">차이</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.map((row) => (
                <tr key={row.year}>
                  <td className="py-2.5 pr-3 font-bold text-slate-900">{row.year}</td>
                  <td className="py-2.5 px-3 text-slate-600">{row.baseline}%</td>
                  <td className="py-2.5 px-3 font-extrabold text-[#eb2a78]">{row.kiei}%</td>
                  <td className="py-2.5 pl-3 text-right font-bold text-slate-800">{row.diff}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <a
        href={sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleOpenSizedPopup}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:underline w-fit cursor-pointer"
      >
        <span>고용24 원본 화면 보기</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </a>
    </div>
  );
};
