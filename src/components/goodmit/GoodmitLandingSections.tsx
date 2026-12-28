import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Calendar,
  Monitor,
  Server,
  HardDrive,
  Network,
  ShieldCheck,
  Award,
  Building2,
} from 'lucide-react';
import {
  GOODMIT_HERO_KPIS,
  GOODMIT_PLACEMENT_BREAKDOWN,
  GOODMIT_COMPARISON_ROWS,
  GOODMIT_PILLARS,
  GOODMIT_CAREER_PIPELINE,
  GOODMIT_JOB_ROLES,
  GOODMIT_SUBJECTS,
  GOODMIT_MONTHLY_PLANS,
  GOODMIT_PROJECTS,
  GOODMIT_INSTRUCTORS,
  GOODMIT_EQUIPMENT_PILLARS,
  GOODMIT_ENVIRONMENT_SPECS,
  GOODMIT_SELECTION_STEPS,
  GOODMIT_TIMELINE_MONTHS,
  GOODMIT_TIMELINE_TRACKS,
  GOODMIT_COMPANY_STATS,
} from '../../data/goodmitCourseData';
import { fetchScheduleD10 } from '../../utils/googleSheetSchedule';
import { CertificationSealsSection } from '../CertificationSeals';

interface GoodmitLandingSectionsProps {
  onOpenApplication: () => void;
}

export const GoodmitLandingSections: React.FC<GoodmitLandingSectionsProps> = ({
  onOpenApplication,
}) => {
  const [liveSchedule, setLiveSchedule] = useState<string>('');
  const [selectedRoleId, setSelectedRoleId] = useState<string>('backup-dr');
  const [activeMonthIdx, setActiveMonthIdx] = useState<number>(0);
  const [expandedSubjectIds, setExpandedSubjectIds] = useState<string[]>(['private-cloud']);
  const [activeProjectId, setActiveProjectId] = useState<string>('p1');

  // Suitability self-check state
  const [eduLevel, setEduLevel] = useState<'assoc' | 'highschool' | null>(null);
  const [hasWorkExp, setHasWorkExp] = useState<boolean | null>(null);
  const [majorType, setMajorType] = useState<'it' | 'non-it' | null>(null);
  const [hasInfraExp, setHasInfraExp] = useState<boolean | null>(null);

  useEffect(() => {
    let isMounted = true;
    const syncScheduleD10 = () => {
      fetchScheduleD10('2027.01.18 [6개월 과정]').then((val) => {
        if (isMounted) {
          setLiveSchedule(val);
        }
      });
    };

    syncScheduleD10();

    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        syncScheduleD10();
      }
    };

    window.addEventListener('pageshow', handlePageShow);
    return () => {
      isMounted = false;
      window.removeEventListener('pageshow', handlePageShow);
    };
  }, []);

  const selectedRole =
    GOODMIT_JOB_ROLES.find((role) => role.id === selectedRoleId) || GOODMIT_JOB_ROLES[4];

  const activeMonth = GOODMIT_MONTHLY_PLANS[activeMonthIdx] || GOODMIT_MONTHLY_PLANS[0];
  const activeProject =
    GOODMIT_PROJECTS.find((proj) => proj.id === activeProjectId) || GOODMIT_PROJECTS[0];

  const toggleSubject = (id: string) => {
    setExpandedSubjectIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Suitability evaluation
  const isAllSelected =
    eduLevel !== null && hasWorkExp !== null && majorType !== null && hasInfraExp !== null;

  const getSuitabilityResult = () => {
    if (!isAllSelected) return null;
    if (eduLevel === 'highschool' && !hasWorkExp) {
      return {
        badge: '경력 확인 필요',
        tone: 'amber' as const,
        title: '고등학교 졸업자는 IT 분야 실무 경력 확인이 필요합니다',
        desc: '기본 기준은 전문학사·학사 졸업(예정)자 이상입니다. IT 실무 경력이나 관련 활동이 있다면 사전 상담으로 지원 가능 여부를 확인해 주세요.',
      };
    }
    if (majorType === 'it' || hasInfraExp || hasWorkExp) {
      return {
        badge: '지원 적합 (우대 대상 포함)',
        tone: 'emerald' as const,
        title: '선도기업 아카데미 지원 기준과 우대 조건에 부합합니다',
        desc: '서버·네트워크·클라우드 기초 이해도나 전공·경험을 바탕으로 vSphere·vSAN, Kubernetes, BC/DR 실무 프로젝트에 빠르게 적응할 수 있습니다.',
      };
    }
    return {
      badge: '지원 가능 (기초 보완 지원)',
      tone: 'blue' as const,
      title: '비전공자도 기본 학력 기준을 충족하여 지원할 수 있습니다',
      desc: '선발 후 기초역량 보완이 필요한 훈련생에게 사전학습 자료와 1~2월차 온프레미스 기초 집중 교육을 제공합니다.',
    };
  };

  const suitability = getSuitabilityResult();

  return (
    <div className="w-full font-sans">
      {/* =========================================================
          HERO SECTION
      ========================================================= */}
      <section
        id="hero"
        className="relative bg-[#0b1220] text-white pt-28 pb-14 md:pt-32 md:pb-20 overflow-hidden"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Copy & Core Training Facts */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-sky-300 mb-4">
                  <span className="font-bold text-white">굿모닝아이텍(주)</span>
                  <span className="text-slate-500">×</span>
                  <span className="font-bold text-white">한국정보교육원</span>
                  <span className="text-slate-500">·</span>
                  <span>공동 운영</span>
                </div>

                <p className="text-xs sm:text-sm font-medium text-slate-400 mb-3">
                  2027 K-디지털 트레이닝 · 첨단산업·디지털 선도기업 아카데미
                </p>

                <h1
                  className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] text-white mb-5"
                  style={{ textWrap: 'balance' }}
                >
                  가상화 기반
                  <br />
                  <span className="text-[#38bdf8]">Solution Engineer</span>
                  <br />
                  Academy
                </h1>

                <p className="text-base sm:text-lg font-medium text-slate-300 leading-relaxed max-w-2xl mb-7">
                  굿모닝아이텍(주)가 과정을 설계하고 수료생을 채용전형으로 연계하며, BHA 인증기관
                  한국정보교육원이 함께 운영하는 6개월 과정입니다. 연 2회, 기수당 20명만 선발합니다.
                </p>

                <div className="flex flex-wrap items-center gap-3 mb-8">
                  <button
                    onClick={onOpenApplication}
                    className="px-7 py-3.5 rounded-lg bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-extrabold text-base transition-colors shadow-lg shadow-blue-600/25 flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    <span>수강 상담 신청</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <a
                    href="#curriculum"
                    className="px-6 py-3.5 rounded-lg bg-[#131d31] hover:bg-[#1a2740] border border-white/15 text-slate-100 font-semibold text-sm transition-colors whitespace-nowrap"
                  >
                    커리큘럼 보기
                  </a>
                </div>
              </div>

              {/* Training Logistics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-white/10">
                <div className="bg-[#111a2c] border border-white/10 rounded-xl p-4 flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#38bdf8] mt-0.5 shrink-0" />
                  <div>
                    <span className="block text-xs font-semibold text-slate-400">훈련기간</span>
                    <span className="text-sm font-bold text-white">6개월 · 965시간</span>
                  </div>
                </div>
                <div className="bg-[#111a2c] border border-white/10 rounded-xl p-4 flex items-start gap-2.5">
                  <span className="text-base leading-none mt-0.5 shrink-0" aria-hidden="true">
                    💰
                  </span>
                  <div className="min-w-0">
                    <span className="block text-xs font-semibold text-slate-400 mb-1">
                      수강료 (원수강료 → 자비부담금)
                    </span>
                    <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                      <span className="text-sm text-slate-400 line-through whitespace-nowrap">
                        17,514,750원
                      </span>
                      <span className="text-xl sm:text-2xl font-black text-[#22d3ee] leading-none whitespace-nowrap">
                        0 ~ 50만원
                      </span>
                      <span className="text-xs font-bold text-[#38bdf8] bg-[#10293d] border border-[#22d3ee]/30 px-2 py-0.5 rounded-full whitespace-nowrap">
                        95% 이상 국비지원
                      </span>
                    </div>
                  </div>
                </div>
                <div className="bg-[#111a2c] border border-white/10 rounded-xl p-4 flex items-start gap-3">
                  <Monitor className="w-4 h-4 text-[#38bdf8] mt-0.5 shrink-0" />
                  <div>
                    <span className="block text-xs font-semibold text-slate-400">훈련방식</span>
                    <span className="text-sm font-bold text-white">100% 집체 · 09:00~18:00</span>
                  </div>
                </div>
                <div className="bg-[#111a2c] border border-[#38bdf8]/30 rounded-xl p-4 flex items-start gap-3">
                  <Calendar className="w-4 h-4 text-[#38bdf8] mt-0.5 shrink-0" />
                  <div>
                    <span className="block text-xs font-semibold text-slate-400">개강일정</span>
                    <span className="text-sm font-bold text-sky-200 whitespace-pre-line">
                      {liveSchedule || '일정 확인 중...'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Cohort Capacity & Employment Target Card */}
            <div className="lg:col-span-5 flex flex-col justify-between bg-[#111a2c]/95 border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl">
              <div>
                <div className="flex items-baseline justify-between gap-2 pb-5 border-b border-white/10">
                  <div>
                    <span className="block text-xs font-semibold text-slate-400 mb-1">
                      기수당 선발 인원 · 전원 취업 목표
                    </span>
                    <div className="text-4xl font-black text-white tabular-nums">
                      20<span className="text-xl font-bold text-slate-300 ml-1">명</span>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#38bdf8]">연 2회 선발</span>
                </div>

                {/* Placement Allocation Visual */}
                <div className="py-6 space-y-4">
                  {/* Visual 20-seat segmented bar */}
                  <div className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-1" aria-hidden="true">
                    {Array.from({ length: 20 }).map((_, idx) => {
                      const isDirect = idx < 10;
                      const isPartner = idx >= 10 && idx < 17;
                      return (
                        <motion.div
                          key={idx}
                          initial={{ opacity: 0, scaleY: 0.2 }}
                          animate={{ opacity: 1, scaleY: 1 }}
                          whileHover={{ scaleY: 1.3 }}
                          transition={{
                            duration: 0.35,
                            delay: 0.08 + idx * 0.025,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className={`h-3 rounded-[3px] origin-bottom ${
                            isDirect
                              ? 'bg-[#2563eb] shadow-sm shadow-blue-500/30'
                              : isPartner
                              ? 'bg-[#38bdf8]/80 border border-dashed border-sky-200'
                              : 'bg-slate-600/70'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <div className="space-y-3 pt-2">
                    {GOODMIT_PLACEMENT_BREAKDOWN.map((row, idx) => (
                      <motion.div
                        key={row.label}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        whileHover={{ x: 4 }}
                        transition={{
                          duration: 0.45,
                          delay: 0.45 + idx * 0.1,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 transition-colors ${
                          row.style === 'solid-primary'
                            ? 'bg-[#172542] border border-[#2563eb]/60'
                            : row.style === 'dashed-accent'
                            ? 'bg-[#121f36] border border-dashed border-[#38bdf8]/60'
                            : 'bg-[#0e1729] border border-white/10'
                        }`}
                      >
                        <span className="text-xs sm:text-sm font-semibold text-slate-200 flex items-center gap-2">
                          {row.style === 'solid-primary' && (
                            <span className="w-2 h-2 rounded-full bg-[#38bdf8] animate-pulse shrink-0" />
                          )}
                          <span>{row.label}</span>
                        </span>
                        <span
                          className={`text-sm sm:text-base font-extrabold tabular-nums ${
                            row.style === 'solid-primary'
                              ? 'text-[#60a5fa]'
                              : row.style === 'dashed-accent'
                              ? 'text-[#38bdf8]'
                              : 'text-slate-300'
                          }`}
                        >
                          {row.count}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.78 }}
                    className="text-xs text-slate-400 leading-relaxed"
                  >
                    점선은 유관기업 채용 규모에 따라 일반기업 취업지원으로 배정되는 자리입니다.
                  </motion.p>
                </div>
              </div>

              <div className="pt-5 border-t border-white/10">
                <div className="flex items-baseline justify-between mb-1">
                  <span className="text-xs font-semibold text-slate-400">취업 목표</span>
                  <span className="text-base font-extrabold text-white">20명 전원</span>
                </div>
                <p className="text-xs text-slate-400">
                  상반기 1기 · 하반기 2기 각 20명 선발 · 수료 후 취업까지 전원 지원
                </p>
              </div>
            </div>
          </div>

          {/* 4 KPI Strip */}
          <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4">
            {GOODMIT_HERO_KPIS.map((kpi) => (
              <div
                key={kpi.label}
                className={`rounded-xl p-5 sm:p-6 ${
                  kpi.highlight
                    ? 'bg-[#2563eb] text-white shadow-xl shadow-blue-600/20'
                    : 'bg-[#111a2c] border border-white/10 text-white'
                }`}
              >
                <div className="text-2xl sm:text-4xl font-extrabold tracking-tight tabular-nums leading-none mb-2">
                  {kpi.value}
                </div>
                <p
                  className={`text-xs font-medium ${
                    kpi.highlight ? 'text-blue-100' : 'text-slate-400'
                  }`}
                >
                  {kpi.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          01 — WHY SOLUTION ENGINEER ACADEMY
      ========================================================= */}
      <section id="overview" className="bg-[#f8fafc] text-slate-900 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="block text-xs font-bold uppercase tracking-widest text-[#2563eb] mb-3">
              01 · WHY THIS ACADEMY
            </span>
            <h2
              className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-snug mb-4"
              style={{ textWrap: 'balance' }}
            >
              교육만 하는 과정이 아니라
              <br />
              채용을 위해 운영하는 과정
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              수백 명 단위로 모집하는 일반 양성과정과 달리, 선도기업의 채용 규모에 맞춰 정원을
              설정했습니다.
            </p>
          </div>

          {/* Comparison Table */}
          <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs mb-10">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50">
                    <th className="py-4 px-5 text-xs font-bold text-slate-500 w-36">구분</th>
                    <th className="py-4 px-5 text-xs font-bold text-slate-500">
                      일반 대규모 양성과정
                    </th>
                    <th className="py-4 px-5 text-xs font-extrabold text-[#2563eb] bg-blue-50/70">
                      Solution Engineer Academy
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 text-xs sm:text-sm">
                  {GOODMIT_COMPARISON_ROWS.map((row) => (
                    <tr key={row.label}>
                      <td className="py-4 px-5 font-bold text-slate-900 whitespace-nowrap">
                        {row.label}
                      </td>
                      <td className="py-4 px-5 text-slate-500">{row.general}</td>
                      <td className="py-4 px-5 font-bold text-slate-900 bg-blue-50/40">
                        {row.academy}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 3 Pillars A, B, C */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {GOODMIT_PILLARS.map((pillar) => (
              <div
                key={pillar.code}
                className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-[#0b1220] text-white font-black text-sm mb-4">
                    {pillar.code}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug mb-3">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                    {pillar.description}
                  </p>
                </div>

                <ul className="space-y-2 pt-4 border-t border-slate-100">
                  {pillar.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-xs sm:text-sm font-semibold text-slate-800"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#2563eb] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          02 — CAREER & PLACEMENT STRUCTURE
      ========================================================= */}
      <section
        id="career-structure"
        className="bg-white text-slate-900 py-16 md:py-24 border-t border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="block text-xs font-bold uppercase tracking-widest text-[#2563eb] mb-3">
              02 · EMPLOYMENT PIPELINE
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
              수료 이후 채용연계 구조
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              기수 20명 전원의 취업을 목표로 합니다. 수료생 전원을 굿모닝아이텍(주) 채용 검토
              인력풀에 등록하고, 그 외 수료생은 유관기업과 일반기업 취업까지 지원합니다.
            </p>
          </div>

          {/* 4-Step Pipeline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {GOODMIT_CAREER_PIPELINE.map((step) => (
              <div
                key={step.num}
                className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#2563eb] text-white text-xs font-bold tabular-nums mb-3">
                    {step.num}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Targets & Certificates Summary */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 mb-14">
            <div className="bg-[#0b1220] text-white rounded-2xl p-6 sm:p-7">
              <span className="block text-xs font-semibold text-sky-300 mb-2">
                굿모닝아이텍(주) 채용 목표
              </span>
              <div className="text-3xl font-extrabold tabular-nums mb-2">20명 / 연간</div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                상반기 10명 · 하반기 10명 (연간 훈련인원 40명의 50%)
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7">
              <span className="block text-xs font-bold text-[#2563eb] mb-2">
                유관기업 추가 채용수요
              </span>
              <div className="text-3xl font-extrabold text-slate-900 tabular-nums mb-2">5~9명</div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                가상화 인프라 분야 유관기업 채용연계. 그 외 수료생은 일반기업 취업지원
              </p>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-7">
              <span className="block text-xs font-bold text-slate-500 mb-3">수료 시 발급</span>
              <ul className="space-y-2 text-xs sm:text-sm font-bold text-slate-900">
                <li className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#2563eb] shrink-0" />
                  <span>선도기업 명의 수료증</span>
                </li>
                <li className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#2563eb] shrink-0" />
                  <span>우수 훈련생 인증서 (회장 명의)</span>
                </li>
                <li className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-[#2563eb] shrink-0" />
                  <span>프로젝트 우수팀 상장</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Interactive Job Roles -> Connected Courses */}
          <div className="bg-[#f8fafc] border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="mb-6">
              <h3 className="text-xl font-bold text-slate-900 mb-1.5">진출 가능 직무</h3>
              <p className="text-xs sm:text-sm text-slate-600">
                직무를 선택하면 해당 직무와 연결된 교과목이 표시됩니다.
              </p>
            </div>

            {/* Role Selector Buttons */}
            <div className="flex flex-wrap gap-2 mb-6">
              {GOODMIT_JOB_ROLES.map((role) => {
                const isSelected = role.id === selectedRole.id;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRoleId(role.id)}
                    className={`px-4 py-2.5 rounded-lg text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-[#0b1220] text-white shadow-sm'
                        : 'bg-white border border-slate-200 text-slate-700 hover:border-slate-400'
                    }`}
                  >
                    {role.title}
                  </button>
                );
              })}
            </div>

            {/* Selected Role Summary */}
            <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 mb-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h4 className="text-base sm:text-lg sm:text-xl font-bold text-slate-900 mb-1">
                  {selectedRole.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {selectedRole.description}
                </p>
              </div>
              <span className="text-xs sm:text-sm font-bold text-[#2563eb] whitespace-nowrap shrink-0 tabular-nums">
                {selectedRole.summary}
              </span>
            </div>

            {/* 8 Subjects Grid Highlighted by Selected Role */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {GOODMIT_SUBJECTS.map((subj) => {
                const isLinked = selectedRole.linkedSubjects.includes(subj.id);
                return (
                  <div
                    key={subj.id}
                    className={`rounded-xl p-4 border transition-all flex flex-col justify-between ${
                      isLinked
                        ? 'bg-blue-50/70 border-[#2563eb] text-slate-900 shadow-xs'
                        : 'bg-white border-slate-200 text-slate-400 opacity-70'
                    }`}
                  >
                    <span className="text-xs sm:text-sm font-bold leading-snug mb-2">
                      {subj.title}
                    </span>
                    <div className="flex items-center justify-between text-xs tabular-nums">
                      <span className={isLinked ? 'font-extrabold text-[#2563eb]' : 'font-medium'}>
                        {subj.totalHours}H
                      </span>
                      {isLinked && (
                        <span className="text-xs font-bold text-[#2563eb]">연계 교과</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          03 — 965H CURRICULUM
      ========================================================= */}
      <section
        id="curriculum"
        className="bg-[#f1f5f9] text-slate-900 py-16 md:py-24 border-t border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <span className="block text-xs font-bold uppercase tracking-widest text-[#2563eb] mb-3">
              03 · CURRICULUM
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
              965시간 커리큘럼
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              네트워크·서버 기초에서 시작해 vSphere·vSAN 핵심 운영, 컨테이너·AWS 확장, 백업·DR 순으로
              쌓아 올리는 Bottom-up 구성입니다.
            </p>
          </div>

          {/* 965H Proportional Stacked Bar */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 mb-8">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-slate-700 mb-3 tabular-nums">
              <span>정규교과 620H</span>
              <span>프로젝트 320H</span>
              <span>기업방문·재량교과 25H</span>
            </div>
            <div className="flex w-full h-9 rounded-lg overflow-hidden text-xs font-bold tabular-nums">
              <div
                style={{ width: '64.2%' }}
                className="bg-[#0b1220] text-white flex items-center px-3.5 whitespace-nowrap"
              >
                정규교과 620H
              </div>
              <div
                style={{ width: '33.2%' }}
                className="bg-[#2563eb] text-white flex items-center px-3.5 whitespace-nowrap"
              >
                프로젝트 320H
              </div>
              <div
                style={{ width: '2.6%' }}
                className="bg-sky-400 text-slate-900 flex items-center justify-center"
                title="기업방문·재량교과 25H"
              />
            </div>
          </div>

          {/* Interactive 1~6 Monthly Tabs */}
          <div className="mb-10">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-4">
              {GOODMIT_MONTHLY_PLANS.map((plan, idx) => {
                const isActive = idx === activeMonthIdx;
                return (
                  <button
                    key={plan.month}
                    type="button"
                    onClick={() => setActiveMonthIdx(idx)}
                    className={`rounded-xl p-4 text-left border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#0b1220] border-[#0b1220] text-white shadow-md'
                        : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300'
                    }`}
                  >
                    <span
                      className={`block text-xs font-bold mb-1 ${
                        isActive ? 'text-[#38bdf8]' : 'text-[#2563eb]'
                      }`}
                    >
                      {plan.month}
                    </span>
                    <p
                      className={`text-xs font-semibold leading-snug line-clamp-2 ${
                        isActive ? 'text-slate-200' : 'text-slate-600'
                      }`}
                    >
                      {plan.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Active Month Detail */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-5 pb-4 border-b border-slate-100">
                <div>
                  <span className="text-xs font-bold text-[#2563eb] tabular-nums">
                    {activeMonth.month} · {activeMonth.hours}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-slate-900 mt-1">
                    {activeMonth.title}
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {activeMonth.modules.map((mod) => (
                  <div
                    key={mod.name}
                    className="bg-slate-50 border border-slate-200/80 rounded-xl px-4 py-3.5 flex items-center justify-between gap-3"
                  >
                    <span className="text-xs sm:text-sm font-bold text-slate-800">{mod.name}</span>
                    <span className="text-xs sm:text-sm font-bold text-[#2563eb] tabular-nums shrink-0">
                      {mod.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 8 Subject Details with Proportional Theory / Practice Bars */}
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <h3 className="text-lg sm:text-xl font-bold text-slate-900">교과목 상세</h3>
              <div className="flex items-center gap-4 text-xs text-slate-600">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-slate-300" />
                  이론
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-xs bg-[#2563eb]" />
                  실기 · 막대 길이는 교과 시간 비례 (최대 150H)
                </span>
              </div>
            </div>

            <div className="space-y-3">
              {GOODMIT_SUBJECTS.map((subj) => {
                const isExpanded = expandedSubjectIds.includes(subj.id);
                const maxBarWidthPct = (subj.totalHours / 150) * 100;
                const theoryPctOfSubj = (subj.theoryHours / subj.totalHours) * 100;
                const practicePctOfSubj = (subj.practiceHours / subj.totalHours) * 100;

                return (
                  <div
                    key={subj.id}
                    className={`bg-white border rounded-2xl overflow-hidden transition-colors ${
                      subj.category === '핵심' ? 'border-[#2563eb]/50' : 'border-slate-200'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleSubject(subj.id)}
                      className="w-full p-5 sm:px-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`text-xs font-extrabold shrink-0 ${
                            subj.category === '핵심'
                              ? 'text-[#2563eb]'
                              : subj.category === '운영'
                              ? 'text-emerald-700'
                              : 'text-slate-500'
                          }`}
                        >
                          {subj.category}
                        </span>
                        <span className="text-sm sm:text-base sm:text-lg font-bold text-slate-900 truncate">
                          {subj.title}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 sm:w-80 shrink-0">
                        <div className="flex-1 h-2.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            style={{ width: `${maxBarWidthPct}%` }}
                            className="h-full flex rounded-full overflow-hidden"
                          >
                            <div
                              style={{ width: `${theoryPctOfSubj}%` }}
                              className="bg-slate-300 h-full"
                            />
                            <div
                              style={{ width: `${practicePctOfSubj}%` }}
                              className="bg-[#2563eb] h-full"
                            />
                          </div>
                        </div>

                        <span className="text-sm font-bold text-slate-900 tabular-nums w-12 text-right shrink-0">
                          {subj.totalHours}H
                        </span>
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-slate-400 shrink-0" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                        )}
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 bg-slate-50/70">
                        <div className="text-xs font-bold text-[#2563eb] mb-3 tabular-nums">
                          이론 {subj.theoryHours}H · 실기 {subj.practiceHours}H
                        </div>
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {subj.topics.map((topic) => (
                            <li
                              key={topic}
                              className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] mt-2 shrink-0" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          04 — 320H PROJECTS
      ========================================================= */}
      <section id="projects" className="bg-[#0b1220] text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <span className="block text-xs font-bold uppercase tracking-widest text-[#38bdf8] mb-3">
              04 · CAPSTONE PROJECTS
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white mb-3">
              실제 구축 사례를 축소한 320시간 프로젝트
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-300 leading-relaxed">
              1차는 공통 기반 통합 실습, 2차는 4개 팀이 서로 다른 운영 시나리오를 수행합니다.
              결과물과 함께 문제정의·해결과정·기술문서를 평가합니다.
            </p>
          </div>

          {/* 5 Project Track Tabs */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 mb-8">
            {GOODMIT_PROJECTS.map((proj) => {
              const isActive = proj.id === activeProject.id;
              return (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setActiveProjectId(proj.id)}
                  className={`rounded-xl p-4 text-left border transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#2563eb] border-[#3b82f6] text-white shadow-lg shadow-blue-600/20'
                      : 'bg-[#111a2c] border-white/10 text-slate-300 hover:border-white/25'
                  }`}
                >
                  <span
                    className={`block text-base font-black tabular-nums mb-0.5 ${
                      isActive ? 'text-white' : 'text-[#38bdf8]'
                    }`}
                  >
                    {proj.tabHours}
                  </span>
                  <span className="text-xs font-semibold block truncate">{proj.tabLabel}</span>
                </button>
              );
            })}
          </div>

          {/* Active Project Detail Card */}
          <div className="bg-[#111a2c] border border-white/10 rounded-2xl p-6 sm:p-8 mb-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Info */}
              <div className={activeProject.showDiagram ? 'lg:col-span-6' : 'lg:col-span-7'}>
                <span className="block text-xs font-bold text-[#38bdf8] mb-2">
                  {activeProject.title}
                </span>
                <h3 className="text-xl font-bold text-white mb-3">
                  {activeProject.subtitle}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  {activeProject.description}
                </p>

                <div className="mb-6">
                  <span className="block text-xs font-bold text-slate-400 mb-2.5">수행 과업</span>
                  <ul className="space-y-2 text-xs sm:text-sm text-slate-200">
                    {activeProject.tasks.map((task) => (
                      <li key={task} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] mt-2 shrink-0" />
                        <span>{task}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <span className="block text-xs font-bold text-slate-400 mb-2.5">제출 산출물</span>
                  <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-200">
                    {activeProject.deliverables.map((deliv, i) => (
                      <React.Fragment key={deliv}>
                        <span>{deliv}</span>
                        {i < activeProject.deliverables.length - 1 && (
                          <span className="text-slate-500">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right: Architecture Diagram (for P1) + Leading Enterprise Case */}
              <div
                className={`${
                  activeProject.showDiagram ? 'lg:col-span-6' : 'lg:col-span-5'
                } space-y-5`}
              >
                {activeProject.showDiagram && activeProject.id === 'p2-hybrid' && (
                  <div className="bg-[#151923] border border-white/10 rounded-xl p-4 sm:p-5">
                    <svg
                      viewBox="0 0 640 340"
                      className="w-full h-auto select-none"
                      role="img"
                      aria-label="On-Premises vSphere와 AWS VPC 간 Site-to-Site VPN 구성 예시도"
                    >
                      {/* Left Dashed Container: On-Premises · vSphere */}
                      <rect
                        x="18"
                        y="26"
                        width="234"
                        height="256"
                        rx="12"
                        fill="none"
                        stroke="#434b61"
                        strokeWidth="1.2"
                        strokeDasharray="4 4"
                      />
                      <text
                        x="38"
                        y="52"
                        fill="#9aa4b8"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        On-Premises · vSphere
                      </text>

                      {/* vCenter · ESXi Cluster */}
                      <rect
                        x="38"
                        y="68"
                        width="194"
                        height="44"
                        rx="8"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="135"
                        y="94"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="12.5"
                        fontWeight="700"
                      >
                        vCenter · ESXi Cluster
                      </text>

                      {/* Web VM & DB VM */}
                      <rect
                        x="38"
                        y="126"
                        width="91"
                        height="44"
                        rx="8"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="83.5"
                        y="152"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="12.5"
                        fontWeight="700"
                      >
                        Web VM
                      </text>

                      <rect
                        x="141"
                        y="126"
                        width="91"
                        height="44"
                        rx="8"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="186.5"
                        y="152"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="12.5"
                        fontWeight="700"
                      >
                        DB VM
                      </text>

                      {/* VPN Gateway */}
                      <rect
                        x="60"
                        y="206"
                        width="150"
                        height="54"
                        rx="8"
                        fill="#0d3d78"
                        stroke="#2b7de0"
                        strokeWidth="1.5"
                      />
                      <text
                        x="135"
                        y="229"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="13"
                        fontWeight="800"
                      >
                        VPN Gateway
                      </text>
                      <text
                        x="135"
                        y="247"
                        textAnchor="middle"
                        fill="#cbd5e1"
                        fontSize="10.5"
                        fontWeight="500"
                      >
                        172.16.0.0/16
                      </text>

                      {/* Right Dashed Container: AWS · VPC 10.20.0.0/16 */}
                      <rect
                        x="388"
                        y="26"
                        width="234"
                        height="256"
                        rx="12"
                        fill="none"
                        stroke="#b57a34"
                        strokeWidth="1.2"
                        strokeDasharray="4 4"
                      />
                      <text
                        x="408"
                        y="52"
                        fill="#d99f55"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        AWS · VPC 10.20.0.0/16
                      </text>

                      {/* Route Table · SG */}
                      <rect
                        x="408"
                        y="68"
                        width="194"
                        height="44"
                        rx="8"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="505"
                        y="94"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="12.5"
                        fontWeight="700"
                      >
                        Route Table · SG
                      </text>

                      {/* EC2 & ALB · S3 */}
                      <rect
                        x="408"
                        y="126"
                        width="91"
                        height="44"
                        rx="8"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="453.5"
                        y="152"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="12.5"
                        fontWeight="700"
                      >
                        EC2
                      </text>

                      <rect
                        x="511"
                        y="126"
                        width="91"
                        height="44"
                        rx="8"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="556.5"
                        y="152"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="12.5"
                        fontWeight="700"
                      >
                        ALB · S3
                      </text>

                      {/* VGW */}
                      <rect
                        x="430"
                        y="206"
                        width="150"
                        height="54"
                        rx="8"
                        fill="#0d3d78"
                        stroke="#2b7de0"
                        strokeWidth="1.5"
                      />
                      <text
                        x="505"
                        y="229"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="13"
                        fontWeight="800"
                      >
                        VGW
                      </text>
                      <text
                        x="505"
                        y="247"
                        textAnchor="middle"
                        fill="#cbd5e1"
                        fontSize="10.5"
                        fontWeight="500"
                      >
                        Customer GW 연동
                      </text>

                      {/* Center Dual Curved IPsec Tunnels */}
                      <path
                        d="M 210 225 Q 320 205 430 225"
                        fill="none"
                        stroke="#5b9ee6"
                        strokeWidth="1.6"
                        strokeDasharray="6 6"
                      />
                      <path
                        d="M 210 241 Q 320 261 430 241"
                        fill="none"
                        stroke="#5b9ee6"
                        strokeWidth="1.6"
                        strokeDasharray="6 6"
                      />

                      <text
                        x="320"
                        y="196"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="12"
                        fontWeight="700"
                      >
                        IPsec Tunnel ×2
                      </text>
                      <text
                        x="320"
                        y="282"
                        textAnchor="middle"
                        fill="#9aa4b8"
                        fontSize="11.5"
                        fontWeight="500"
                      >
                        Site-to-Site VPN
                      </text>

                      {/* Bottom-right label */}
                      <text
                        x="622"
                        y="326"
                        textAnchor="end"
                        fill="#9aa4b8"
                        fontSize="11"
                        fontWeight="500"
                      >
                        구성 예시도
                      </text>
                    </svg>
                  </div>
                )}

                {activeProject.showDiagram && activeProject.id === 'p2-ha' && (
                  <div className="bg-[#151923] border border-white/10 rounded-xl p-4 sm:p-5">
                    <svg
                      viewBox="0 0 640 340"
                      className="w-full h-auto select-none"
                      role="img"
                      aria-label="Load Balancer VIP와 vSphere HA/DRS 고가용성 구성 예시도"
                    >
                      {/* Load Balancer (VIP) -> Master 1, 2, 3 dashed fan-out */}
                      <line
                        x1="320"
                        y1="52"
                        x2="122"
                        y2="82"
                        stroke="#5b9ee6"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />
                      <line
                        x1="320"
                        y1="52"
                        x2="320"
                        y2="82"
                        stroke="#5b9ee6"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />
                      <line
                        x1="320"
                        y1="52"
                        x2="518"
                        y2="82"
                        stroke="#5b9ee6"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />

                      {/* Load Balancer (VIP) */}
                      <rect
                        x="220"
                        y="12"
                        width="200"
                        height="40"
                        rx="8"
                        fill="#0d3d78"
                        stroke="#2b7de0"
                        strokeWidth="1.5"
                      />
                      <text
                        x="320"
                        y="36"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="13"
                        fontWeight="800"
                      >
                        Load Balancer (VIP)
                      </text>

                      {/* Master -> Worker dotted vertical connectors */}
                      <line
                        x1="122"
                        y1="122"
                        x2="122"
                        y2="140"
                        stroke="#68728a"
                        strokeWidth="1.4"
                        strokeDasharray="3 4"
                      />
                      <line
                        x1="320"
                        y1="122"
                        x2="320"
                        y2="140"
                        stroke="#68728a"
                        strokeWidth="1.4"
                        strokeDasharray="3 4"
                      />
                      <line
                        x1="518"
                        y1="122"
                        x2="518"
                        y2="140"
                        stroke="#68728a"
                        strokeWidth="1.4"
                        strokeDasharray="3 4"
                      />

                      {/* Master 1, 2, 3 */}
                      <rect
                        x="40"
                        y="82"
                        width="164"
                        height="40"
                        rx="8"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="122"
                        y="106"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        Master 1
                      </text>

                      <rect
                        x="238"
                        y="82"
                        width="164"
                        height="40"
                        rx="8"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="320"
                        y="106"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        Master 2
                      </text>

                      <rect
                        x="436"
                        y="82"
                        width="164"
                        height="40"
                        rx="8"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="518"
                        y="106"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        Master 3
                      </text>

                      {/* Worker 1, 2 (장애), 3 */}
                      <rect
                        x="40"
                        y="140"
                        width="164"
                        height="40"
                        rx="8"
                        fill="#232838"
                        stroke="#529ce5"
                        strokeWidth="1.4"
                      />
                      <text
                        x="122"
                        y="164"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        Worker 1 · Pods
                      </text>

                      <rect
                        x="238"
                        y="140"
                        width="164"
                        height="40"
                        rx="8"
                        fill="#321a28"
                        stroke="#d93870"
                        strokeWidth="1.5"
                      />
                      <text
                        x="320"
                        y="164"
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="13"
                        fontWeight="700"
                      >
                        Worker 2 ·{' '}
                        <tspan fill="#f472b6">장애</tspan>
                      </text>

                      <rect
                        x="436"
                        y="140"
                        width="164"
                        height="40"
                        rx="8"
                        fill="#232838"
                        stroke="#529ce5"
                        strokeWidth="1.4"
                      />
                      <text
                        x="518"
                        y="164"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        Worker 3 · Pods
                      </text>

                      {/* vSphere HA / DRS dashed container */}
                      <rect
                        x="26"
                        y="224"
                        width="588"
                        height="84"
                        rx="12"
                        fill="none"
                        stroke="#3f475b"
                        strokeWidth="1.2"
                        strokeDasharray="4 4"
                      />
                      <text
                        x="44"
                        y="243"
                        fill="#9aa4b8"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        vSphere HA / DRS
                      </text>

                      {/* Rescheduling curved dashed pink line */}
                      <path
                        d="M 320 194 Q 418 214 506 184"
                        fill="none"
                        stroke="#ec4899"
                        strokeWidth="1.7"
                        strokeDasharray="6 6"
                      />
                      <text
                        x="420"
                        y="218"
                        textAnchor="middle"
                        fill="#f472b6"
                        fontSize="11"
                        fontWeight="600"
                      >
                        재스케줄링
                      </text>

                      {/* ESXi Host 1, 2 (✕), 3 */}
                      <rect
                        x="40"
                        y="253"
                        width="164"
                        height="42"
                        rx="8"
                        fill="#10272a"
                        stroke="#1aa89c"
                        strokeWidth="1.4"
                      />
                      <text
                        x="122"
                        y="278"
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="13"
                        fontWeight="700"
                      >
                        ESXi Host 1
                      </text>

                      <rect
                        x="238"
                        y="253"
                        width="164"
                        height="42"
                        rx="8"
                        fill="#321a28"
                        stroke="#d93870"
                        strokeWidth="1.5"
                      />
                      <text
                        x="320"
                        y="278"
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="13"
                        fontWeight="700"
                      >
                        ESXi Host 2{' '}
                        <tspan fill="#f472b6">✕</tspan>
                      </text>

                      <rect
                        x="436"
                        y="253"
                        width="164"
                        height="42"
                        rx="8"
                        fill="#10272a"
                        stroke="#1aa89c"
                        strokeWidth="1.4"
                      />
                      <text
                        x="518"
                        y="278"
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="13"
                        fontWeight="700"
                      >
                        ESXi Host 3
                      </text>

                      {/* Bottom-right label */}
                      <text
                        x="622"
                        y="330"
                        textAnchor="end"
                        fill="#9aa4b8"
                        fontSize="11"
                        fontWeight="500"
                      >
                        구성 예시도
                      </text>
                    </svg>
                  </div>
                )}

                {activeProject.showDiagram && activeProject.id === 'p2-auto' && (
                  <div className="bg-[#151923] border border-white/10 rounded-xl p-4 sm:p-5">
                    <svg
                      viewBox="0 0 640 340"
                      className="w-full h-auto select-none"
                      role="img"
                      aria-label="Ansible 프로비저닝 자동화 및 Prometheus Grafana 모니터링 구성 예시도"
                    >
                      {/* Ansible -> Target Nodes dashed blue fan-out */}
                      <line
                        x1="146"
                        y1="147"
                        x2="204"
                        y2="54"
                        stroke="#5b9ee6"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />
                      <line
                        x1="146"
                        y1="147"
                        x2="204"
                        y2="116"
                        stroke="#5b9ee6"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />
                      <line
                        x1="146"
                        y1="147"
                        x2="204"
                        y2="178"
                        stroke="#5b9ee6"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />
                      <line
                        x1="146"
                        y1="147"
                        x2="204"
                        y2="240"
                        stroke="#5b9ee6"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />

                      {/* Target Nodes -> Prometheus dotted gray connectors */}
                      <line
                        x1="332"
                        y1="54"
                        x2="378"
                        y2="147"
                        stroke="#68728a"
                        strokeWidth="1.4"
                        strokeDasharray="3 4"
                      />
                      <line
                        x1="332"
                        y1="116"
                        x2="378"
                        y2="147"
                        stroke="#68728a"
                        strokeWidth="1.4"
                        strokeDasharray="3 4"
                      />
                      <line
                        x1="332"
                        y1="178"
                        x2="378"
                        y2="147"
                        stroke="#68728a"
                        strokeWidth="1.4"
                        strokeDasharray="3 4"
                      />
                      <line
                        x1="332"
                        y1="240"
                        x2="378"
                        y2="147"
                        stroke="#68728a"
                        strokeWidth="1.4"
                        strokeDasharray="3 4"
                      />

                      {/* Prometheus -> Grafana dashed blue connector */}
                      <line
                        x1="484"
                        y1="147"
                        x2="502"
                        y2="147"
                        stroke="#5b9ee6"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />

                      {/* Ansible Card */}
                      <rect
                        x="20"
                        y="114"
                        width="126"
                        height="66"
                        rx="8"
                        fill="#0d3d78"
                        stroke="#2b7de0"
                        strokeWidth="1.5"
                      />
                      <text
                        x="83"
                        y="142"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="13.5"
                        fontWeight="800"
                      >
                        Ansible
                      </text>
                      <text
                        x="83"
                        y="160"
                        textAnchor="middle"
                        fill="#cbd5e1"
                        fontSize="10.5"
                        fontWeight="500"
                      >
                        Playbook · Inventory
                      </text>

                      {/* Target Hosts: web-01, web-02, was-01, db-01 */}
                      <rect
                        x="204"
                        y="32"
                        width="128"
                        height="44"
                        rx="8"
                        fill="#232838"
                        stroke="#529ce5"
                        strokeWidth="1.4"
                      />
                      <text
                        x="268"
                        y="58"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        web-01
                      </text>

                      <rect
                        x="204"
                        y="94"
                        width="128"
                        height="44"
                        rx="8"
                        fill="#232838"
                        stroke="#529ce5"
                        strokeWidth="1.4"
                      />
                      <text
                        x="268"
                        y="120"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        web-02
                      </text>

                      <rect
                        x="204"
                        y="156"
                        width="128"
                        height="44"
                        rx="8"
                        fill="#232838"
                        stroke="#529ce5"
                        strokeWidth="1.4"
                      />
                      <text
                        x="268"
                        y="182"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        was-01
                      </text>

                      <rect
                        x="204"
                        y="218"
                        width="128"
                        height="44"
                        rx="8"
                        fill="#232838"
                        stroke="#529ce5"
                        strokeWidth="1.4"
                      />
                      <text
                        x="268"
                        y="244"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        db-01
                      </text>

                      {/* Prometheus Card */}
                      <rect
                        x="378"
                        y="114"
                        width="106"
                        height="66"
                        rx="8"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="431"
                        y="142"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        Prometheus
                      </text>
                      <text
                        x="431"
                        y="160"
                        textAnchor="middle"
                        fill="#cbd5e1"
                        fontSize="10.5"
                        fontWeight="500"
                      >
                        exporter 수집
                      </text>

                      {/* Grafana Card */}
                      <rect
                        x="502"
                        y="70"
                        width="118"
                        height="170"
                        rx="10"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="561"
                        y="96"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        Grafana
                      </text>

                      {/* Grafana Pink Line Graph */}
                      <polyline
                        points="518,136 538,118 554,126 575,109 596,117"
                        fill="none"
                        stroke="#f472b6"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Grafana Bar Chart */}
                      <rect
                        x="518"
                        y="182"
                        width="15"
                        height="42"
                        rx="1.5"
                        fill="#262c3d"
                        stroke="#4e566d"
                        strokeWidth="1.2"
                      />
                      <rect
                        x="539"
                        y="162"
                        width="15"
                        height="62"
                        rx="1.5"
                        fill="#262c3d"
                        stroke="#4e566d"
                        strokeWidth="1.2"
                      />
                      <rect
                        x="560"
                        y="194"
                        width="15"
                        height="30"
                        rx="1.5"
                        fill="#262c3d"
                        stroke="#4e566d"
                        strokeWidth="1.2"
                      />
                      <rect
                        x="581"
                        y="144"
                        width="15"
                        height="80"
                        rx="1.5"
                        fill="#262c3d"
                        stroke="#4e566d"
                        strokeWidth="1.2"
                      />

                      {/* Step Captions */}
                      <text
                        x="175"
                        y="294"
                        textAnchor="middle"
                        fill="#9aa4b8"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        ① 프로비저닝 자동화
                      </text>
                      <text
                        x="490"
                        y="294"
                        textAnchor="middle"
                        fill="#9aa4b8"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        ② 수집 · 가시화
                      </text>

                      {/* Bottom-right label */}
                      <text
                        x="622"
                        y="328"
                        textAnchor="end"
                        fill="#9aa4b8"
                        fontSize="11"
                        fontWeight="500"
                      >
                        구성 예시도
                      </text>
                    </svg>
                  </div>
                )}

                {activeProject.showDiagram && activeProject.id === 'p2-bcdr' && (
                  <div className="bg-[#151923] border border-white/10 rounded-xl p-4 sm:p-5">
                    <svg
                      viewBox="0 0 640 340"
                      className="w-full h-auto select-none"
                      role="img"
                      aria-label="Site A Veeam B&R Site B 재해복구 및 RPO RTO 타임라인 구성 예시도"
                    >
                      {/* Dashed Blue Connectors */}
                      <line
                        x1="176"
                        y1="83"
                        x2="240"
                        y2="83"
                        stroke="#5b9ee6"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />
                      <path
                        d="M 176 145 C 208 145, 208 95, 240 95"
                        fill="none"
                        stroke="#5b9ee6"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />
                      <path
                        d="M 394 150 C 426 150, 426 83, 458 83"
                        fill="none"
                        stroke="#5b9ee6"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />

                      {/* Veeam B&R -> Backup Repository dotted vertical connector */}
                      <line
                        x1="317"
                        y1="112"
                        x2="317"
                        y2="128"
                        stroke="#68728a"
                        strokeWidth="1.4"
                        strokeDasharray="3 4"
                      />

                      {/* Site A (주 사이트) dashed container */}
                      <rect
                        x="18"
                        y="22"
                        width="174"
                        height="170"
                        rx="12"
                        fill="none"
                        stroke="#3f475b"
                        strokeWidth="1.2"
                        strokeDasharray="4 4"
                      />
                      <text
                        x="36"
                        y="45"
                        fill="#9aa4b8"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        Site A (주 사이트)
                      </text>

                      {/* vSphere VM ✕ */}
                      <rect
                        x="34"
                        y="60"
                        width="142"
                        height="46"
                        rx="8"
                        fill="#321a28"
                        stroke="#d93870"
                        strokeWidth="1.5"
                      />
                      <text
                        x="105"
                        y="88"
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="13"
                        fontWeight="700"
                      >
                        vSphere VM{' '}
                        <tspan fill="#f472b6">✕</tspan>
                      </text>

                      {/* AD · DB */}
                      <rect
                        x="34"
                        y="122"
                        width="142"
                        height="46"
                        rx="8"
                        fill="#232838"
                        stroke="#529ce5"
                        strokeWidth="1.4"
                      />
                      <text
                        x="105"
                        y="150"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        AD · DB
                      </text>

                      {/* Veeam B&R Card */}
                      <rect
                        x="240"
                        y="60"
                        width="154"
                        height="52"
                        rx="8"
                        fill="#0d3d78"
                        stroke="#2b7de0"
                        strokeWidth="1.5"
                      />
                      <text
                        x="317"
                        y="83"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="13"
                        fontWeight="800"
                      >
                        Veeam B&amp;R
                      </text>
                      <text
                        x="317"
                        y="100"
                        textAnchor="middle"
                        fill="#cbd5e1"
                        fontSize="10.5"
                        fontWeight="500"
                      >
                        백업 정책 · 보존주기
                      </text>

                      {/* Backup Repository Card */}
                      <rect
                        x="240"
                        y="128"
                        width="154"
                        height="44"
                        rx="8"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="317"
                        y="154"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="12.5"
                        fontWeight="700"
                      >
                        Backup Repository
                      </text>

                      {/* Site B (복구 사이트) dashed container */}
                      <rect
                        x="442"
                        y="22"
                        width="180"
                        height="170"
                        rx="12"
                        fill="none"
                        stroke="#3f475b"
                        strokeWidth="1.2"
                        strokeDasharray="4 4"
                      />
                      <text
                        x="460"
                        y="45"
                        fill="#9aa4b8"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        Site B (복구 사이트)
                      </text>

                      {/* 복구 VM */}
                      <rect
                        x="458"
                        y="60"
                        width="148"
                        height="46"
                        rx="8"
                        fill="#232838"
                        stroke="#529ce5"
                        strokeWidth="1.4"
                      />
                      <text
                        x="532"
                        y="88"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        복구 VM
                      </text>

                      {/* 서비스 재개 */}
                      <rect
                        x="458"
                        y="122"
                        width="148"
                        height="46"
                        rx="8"
                        fill="#232838"
                        stroke="#529ce5"
                        strokeWidth="1.4"
                      />
                      <text
                        x="532"
                        y="150"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        서비스 재개
                      </text>

                      {/* RPO / RTO Timeline Axis */}
                      <line
                        x1="46"
                        y1="252"
                        x2="594"
                        y2="252"
                        stroke="#475569"
                        strokeWidth="1.5"
                      />

                      {/* Milestone 1: 마지막 백업 */}
                      <text
                        x="176"
                        y="232"
                        textAnchor="middle"
                        fill="#cbd5e1"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        마지막 백업
                      </text>
                      <circle cx="176" cy="252" r="5" fill="#60a5fa" />

                      {/* Milestone 2: 장애 발생 */}
                      <text
                        x="314"
                        y="232"
                        textAnchor="middle"
                        fill="#cbd5e1"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        장애 발생
                      </text>
                      <circle cx="314" cy="252" r="5" fill="#ec4899" />

                      {/* Milestone 3: 서비스 복구 */}
                      <text
                        x="484"
                        y="232"
                        textAnchor="middle"
                        fill="#cbd5e1"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        서비스 복구
                      </text>
                      <circle cx="484" cy="252" r="5" fill="#34d399" />

                      {/* RPO & RTO Duration Bars */}
                      <line
                        x1="176"
                        y1="270"
                        x2="312"
                        y2="270"
                        stroke="#f59e0b"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                      <text
                        x="245"
                        y="292"
                        textAnchor="middle"
                        fill="#cbd5e1"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        RPO 데이터 손실 허용
                      </text>

                      <line
                        x1="316"
                        y1="270"
                        x2="484"
                        y2="270"
                        stroke="#22c55e"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                      <text
                        x="399"
                        y="292"
                        textAnchor="middle"
                        fill="#cbd5e1"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        RTO 복구 목표 시간
                      </text>

                      {/* Bottom-right label */}
                      <text
                        x="622"
                        y="328"
                        textAnchor="end"
                        fill="#9aa4b8"
                        fontSize="11"
                        fontWeight="500"
                      >
                        구성 예시도
                      </text>
                    </svg>
                  </div>
                )}

                {activeProject.showDiagram && activeProject.id === 'p1' && (
                  <div className="bg-[#151923] border border-white/10 rounded-xl p-4 sm:p-5">
                    <svg
                      viewBox="0 0 640 340"
                      className="w-full h-auto select-none"
                      role="img"
                      aria-label="vSphere Cluster 3티어 웹서비스 구성 예시도"
                    >
                      {/* Client -> LB dashed connector */}
                      <line
                        x1="94"
                        y1="128"
                        x2="106"
                        y2="128"
                        stroke="#4c93d9"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />

                      {/* Client Box */}
                      <rect
                        x="12"
                        y="106"
                        width="82"
                        height="44"
                        rx="8"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="53"
                        y="132"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        Client
                      </text>

                      {/* LB -> Web VM 1 / Web VM 2 dashed connectors */}
                      <line
                        x1="180"
                        y1="122"
                        x2="222"
                        y2="81"
                        stroke="#4c93d9"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />
                      <line
                        x1="180"
                        y1="136"
                        x2="222"
                        y2="179"
                        stroke="#4c93d9"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />

                      {/* LB Box */}
                      <rect
                        x="106"
                        y="100"
                        width="74"
                        height="56"
                        rx="8"
                        fill="#0d3d78"
                        stroke="#2b7de0"
                        strokeWidth="1.5"
                      />
                      <text
                        x="143"
                        y="124"
                        textAnchor="middle"
                        fill="#ffffff"
                        fontSize="13"
                        fontWeight="800"
                      >
                        LB
                      </text>
                      <text
                        x="143"
                        y="142"
                        textAnchor="middle"
                        fill="#cbd5e1"
                        fontSize="10.5"
                        fontWeight="500"
                      >
                        SSL 종료
                      </text>

                      {/* vSphere Cluster dashed frame */}
                      <rect
                        x="194"
                        y="14"
                        width="434"
                        height="220"
                        rx="12"
                        fill="none"
                        stroke="#3f475b"
                        strokeWidth="1.2"
                        strokeDasharray="4 4"
                      />
                      <text
                        x="212"
                        y="36"
                        fill="#9aa4b8"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        vSphere Cluster
                      </text>

                      {/* Web VM 1 & Web VM 2 -> WAS dashed connectors */}
                      <line
                        x1="324"
                        y1="81"
                        x2="354"
                        y2="104"
                        stroke="#4c93d9"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />
                      <line
                        x1="324"
                        y1="179"
                        x2="354"
                        y2="156"
                        stroke="#4c93d9"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />

                      {/* Web VM 1 */}
                      <rect
                        x="222"
                        y="58"
                        width="102"
                        height="46"
                        rx="8"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="273"
                        y="85"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        Web VM 1
                      </text>

                      {/* Web VM 2 */}
                      <rect
                        x="222"
                        y="156"
                        width="102"
                        height="46"
                        rx="8"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="273"
                        y="183"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        Web VM 2
                      </text>

                      {/* WAS Container */}
                      <rect
                        x="354"
                        y="52"
                        width="114"
                        height="154"
                        rx="10"
                        fill="#1c2233"
                        stroke="#529ce5"
                        strokeWidth="1.5"
                      />
                      <text
                        x="411"
                        y="74"
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="13"
                        fontWeight="800"
                      >
                        WAS
                      </text>

                      {/* FastAPI 1, 2, 3 */}
                      <rect
                        x="368"
                        y="86"
                        width="86"
                        height="29"
                        rx="5"
                        fill="#22283a"
                        stroke="#529ce5"
                        strokeWidth="1.1"
                      />
                      <text
                        x="411"
                        y="104.5"
                        textAnchor="middle"
                        fill="#e2e8f0"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        FastAPI ①
                      </text>

                      <rect
                        x="368"
                        y="123"
                        width="86"
                        height="29"
                        rx="5"
                        fill="#22283a"
                        stroke="#529ce5"
                        strokeWidth="1.1"
                      />
                      <text
                        x="411"
                        y="141.5"
                        textAnchor="middle"
                        fill="#e2e8f0"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        FastAPI ②
                      </text>

                      <rect
                        x="368"
                        y="160"
                        width="86"
                        height="29"
                        rx="5"
                        fill="#22283a"
                        stroke="#529ce5"
                        strokeWidth="1.1"
                      />
                      <text
                        x="411"
                        y="178.5"
                        textAnchor="middle"
                        fill="#e2e8f0"
                        fontSize="11.5"
                        fontWeight="600"
                      >
                        FastAPI ③
                      </text>

                      {/* WAS -> DB VM dashed connector */}
                      <line
                        x1="468"
                        y1="129"
                        x2="496"
                        y2="129"
                        stroke="#4c93d9"
                        strokeWidth="1.5"
                        strokeDasharray="5 5"
                      />

                      {/* DB VM */}
                      <rect
                        x="496"
                        y="106"
                        width="110"
                        height="46"
                        rx="8"
                        fill="#232838"
                        stroke="#434b61"
                        strokeWidth="1.2"
                      />
                      <text
                        x="551"
                        y="133"
                        textAnchor="middle"
                        fill="#f1f5f9"
                        fontSize="13"
                        fontWeight="700"
                      >
                        DB VM
                      </text>

                      {/* Dotted connectors to AD · DNS */}
                      <path
                        d="M 273 202 L 273 283 L 324 283"
                        fill="none"
                        stroke="#68728a"
                        strokeWidth="1.4"
                        strokeDasharray="3 4"
                      />
                      <line
                        x1="411"
                        y1="206"
                        x2="411"
                        y2="260"
                        stroke="#68728a"
                        strokeWidth="1.4"
                        strokeDasharray="3 4"
                      />

                      {/* AD · DNS Box */}
                      <rect
                        x="324"
                        y="260"
                        width="192"
                        height="46"
                        rx="8"
                        fill="#10272a"
                        stroke="#1aa89c"
                        strokeWidth="1.5"
                      />
                      <text
                        x="420"
                        y="287"
                        textAnchor="middle"
                        fill="#f8fafc"
                        fontSize="13"
                        fontWeight="700"
                      >
                        AD · DNS (인증·이름해석)
                      </text>

                      {/* Bottom-right label */}
                      <text
                        x="628"
                        y="330"
                        textAnchor="end"
                        fill="#9aa4b8"
                        fontSize="11"
                        fontWeight="500"
                      >
                        구성 예시도
                      </text>
                    </svg>
                  </div>
                )}

                <div className="bg-[#0d1526] border border-white/10 rounded-xl p-5">
                  <span className="block text-xs font-bold text-[#38bdf8] mb-1.5">
                    선도기업 수행 사례
                  </span>
                  <h4 className="text-sm sm:text-base font-extrabold text-white mb-2">
                    {activeProject.caseTitle}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
                    {activeProject.caseDescription}
                  </p>
                  <div className="text-xs font-semibold text-slate-400">
                    {activeProject.tags.join(' · ')}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Evaluation Schedule & Weights */}
          <div className="bg-[#111a2c] border border-white/10 rounded-2xl p-6 sm:p-7">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div className="lg:col-span-7 grid grid-cols-3 gap-3">
                <div className="bg-[#0b1220] border border-white/10 rounded-xl p-4">
                  <span className="block text-xs font-bold text-slate-400 mb-1">사전 기획 보고</span>
                  <span className="text-sm font-extrabold text-white">착수 후 10% 이내</span>
                </div>
                <div className="bg-[#0b1220] border border-white/10 rounded-xl p-4">
                  <span className="block text-xs font-bold text-slate-400 mb-1">중간점검</span>
                  <span className="text-sm font-extrabold text-white">수행 50% 내외 · 30%</span>
                </div>
                <div className="bg-[#0b1220] border border-[#2563eb]/50 rounded-xl p-4">
                  <span className="block text-xs font-bold text-[#38bdf8] mb-1">최종발표</span>
                  <span className="text-sm font-extrabold text-white">종료 전 · 70%</span>
                </div>
              </div>
              <div className="lg:col-span-5 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-white font-bold block mb-1">평가항목</strong>
                기술구현 · 실무 적용성 · 문제해결 과정 · 협업 및 문서화 · 발표 및 질의응답
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          05 — JOINT OPERATION, INSTRUCTORS & HARDWARE LAB
      ========================================================= */}
      <section id="partnership" className="bg-[#f8fafc] text-slate-900 py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="block text-xs font-bold uppercase tracking-widest text-[#2563eb] mb-3">
              05 · JOINT OPERATION &amp; LAB
            </span>
            <h2
              className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-snug mb-3"
              style={{ textWrap: 'balance' }}
            >
              굿모닝아이텍(주)와 한국정보교육원이
              <br />
              함께 가르칩니다
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              기업은 현장 기술과 채용을, 훈련기관은 강의·실습 인프라와 훈련생 관리를 맡아 한 과정을
              공동으로 운영합니다.
            </p>
          </div>

          {/* Joint Governance 2-Column */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
              <span className="text-xs font-bold text-[#2563eb] block mb-1">선도기업</span>
              <h3 className="text-xl font-bold text-slate-900 mb-4">굿모닝아이텍(주)</h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                {[
                  '현업 직무분석 기반 과정 설계',
                  '현직 솔루션 엔지니어 강의·프로젝트 멘토링',
                  '실제 구축 사례 기반 프로젝트 과제',
                  'HR 인력풀 등록과 채용전형 연계',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2563eb] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
              <span className="text-xs font-bold text-slate-500 block mb-1">파트너기관</span>
              <h3 className="text-xl font-bold text-slate-900 mb-4">한국정보교육원</h3>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700">
                {[
                  '클라우드·인프라 전문 주강사 투입',
                  '실장비 실습실·프로젝트룸 운영',
                  'LMS·출결·상담 등 훈련생 관리',
                  'K-디지털 트레이닝 운영 경험',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-slate-700 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* BHA Certification & Track Record Showcase */}
          <CertificationSealsSection variant="goodmit" />

          {/* Instructors & Mentors */}
          <div className="mb-12">
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">교강사·멘토</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {GOODMIT_INSTRUCTORS.map((inst) => (
                <div key={inst.role} className="bg-white border border-slate-200 rounded-xl p-5">
                  <span className="block text-xs font-bold text-[#2563eb] mb-1.5">{inst.role}</span>
                  <h4 className="text-sm font-extrabold text-slate-900 mb-2">{inst.org}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{inst.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Real Hardware Lab */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
            <div className="max-w-2xl mb-6">
              <span className="block text-xs font-bold text-[#2563eb] mb-1.5">실장비 기반 훈련</span>
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                시뮬레이터가 아닌 실제 서버·네트워크 장비로 실습합니다
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                현장에서 다루는 장비를 직접 설치·구성하고, 장애를 재현해 원인을 찾는 과정까지
                실장비에서 수행합니다.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {GOODMIT_EQUIPMENT_PILLARS.map((item, idx) => {
                const Icons = [Server, HardDrive, Network, ShieldCheck];
                const IconComp = Icons[idx] || Server;
                return (
                  <div key={item.title} className="bg-slate-50 border border-slate-200/80 rounded-xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <IconComp className="w-4 h-4 text-[#2563eb]" />
                      <span className="text-sm font-extrabold text-slate-900">{item.title}</span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                  </div>
                );
              })}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4 pt-6 border-t border-slate-100">
              {GOODMIT_ENVIRONMENT_SPECS.map((spec) => (
                <div key={spec.label}>
                  <span className="block text-xs font-bold text-slate-400 mb-0.5">{spec.label}</span>
                  <p className="text-xs sm:text-sm font-semibold text-slate-800">{spec.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          06 — ELIGIBILITY & SELECTION
      ========================================================= */}
      <section
        id="admission"
        className="bg-white text-slate-900 py-16 md:py-24 border-t border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="block text-xs font-bold uppercase tracking-widest text-[#2563eb] mb-3">
              06 · ADMISSION
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
              지원 자격과 선발 절차
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              학습의지와 성장 가능성을 가장 중요하게 봅니다. 기준이 애매하다면 상담으로 지원 가능
              여부를 먼저 확인하세요.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
            {/* Eligibility Rules */}
            <div className="lg:col-span-6 bg-[#f8fafc] border border-slate-200 rounded-2xl p-6 sm:p-7 flex flex-col justify-between space-y-5">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-slate-900 mb-3">지원 대상</h3>
                <p className="text-sm font-bold text-slate-900 mb-2">
                  전문학사·학사 졸업(예정)자 이상
                </p>
                <div className="bg-white border border-slate-200 rounded-xl p-4 text-xs sm:text-sm text-slate-700">
                  <strong className="block text-slate-900 mb-1">고등학교 졸업자</strong>
                  IT 분야 실무 경력이 있으면 지원 가능 (상담에서 경력 사항을 확인합니다)
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <span className="block text-xs font-bold text-[#2563eb] mb-2">우대</span>
                  <ul className="space-y-1.5 text-xs text-slate-700 font-medium">
                    <li>· 컴퓨터·이공계열 전공</li>
                    <li>· 서버·네트워크·클라우드 학습 경험</li>
                    <li>· 관련 자격 보유</li>
                    <li>· IT 직무 경력</li>
                  </ul>
                </div>
                <div className="bg-white border border-slate-200 rounded-xl p-4">
                  <span className="block text-xs font-bold text-slate-600 mb-2">공통</span>
                  <p className="text-xs text-slate-700 leading-relaxed font-medium">
                    국민내일배움카드 발급 가능자 (미보유 시 상담에서 발급 안내)
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-500">
                비전공자도 지원할 수 있으며, 선발 후 기초가 필요한 훈련생에게 사전학습 자료를
                제공합니다.
              </p>
            </div>

            {/* Interactive Self-Check */}
            <div className="lg:col-span-6 bg-[#0b1220] text-white rounded-2xl p-6 sm:p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-2 mb-5">
                  <h3 className="text-base font-extrabold text-white">간단 적합도 확인</h3>
                  <span className="text-xs text-slate-400">
                    참고용입니다. 선발 결과와는 관계없습니다.
                  </span>
                </div>

                <div className="space-y-4 mb-6">
                  <div>
                    <span className="block text-xs font-semibold text-slate-300 mb-2">
                      최종 학력 (졸업예정 포함)
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setEduLevel('assoc')}
                        className={`py-2.5 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          eduLevel === 'assoc'
                            ? 'bg-[#2563eb] border-[#3b82f6] text-white'
                            : 'bg-[#111a2c] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        전문학사 이상
                      </button>
                      <button
                        type="button"
                        onClick={() => setEduLevel('highschool')}
                        className={`py-2.5 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          eduLevel === 'highschool'
                            ? 'bg-[#2563eb] border-[#3b82f6] text-white'
                            : 'bg-[#111a2c] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        고등학교 졸업
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-300 mb-2">
                      IT 분야 실무 경력
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setHasWorkExp(true)}
                        className={`py-2.5 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          hasWorkExp === true
                            ? 'bg-[#2563eb] border-[#3b82f6] text-white'
                            : 'bg-[#111a2c] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        있음
                      </button>
                      <button
                        type="button"
                        onClick={() => setHasWorkExp(false)}
                        className={`py-2.5 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          hasWorkExp === false
                            ? 'bg-[#2563eb] border-[#3b82f6] text-white'
                            : 'bg-[#111a2c] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        없음
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-300 mb-2">전공</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setMajorType('it')}
                        className={`py-2.5 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          majorType === 'it'
                            ? 'bg-[#2563eb] border-[#3b82f6] text-white'
                            : 'bg-[#111a2c] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        컴퓨터·이공계열
                      </button>
                      <button
                        type="button"
                        onClick={() => setMajorType('non-it')}
                        className={`py-2.5 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          majorType === 'non-it'
                            ? 'bg-[#2563eb] border-[#3b82f6] text-white'
                            : 'bg-[#111a2c] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        그 외 전공
                      </button>
                    </div>
                  </div>

                  <div>
                    <span className="block text-xs font-semibold text-slate-300 mb-2">
                      서버·네트워크·클라우드 학습 경험
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setHasInfraExp(true)}
                        className={`py-2.5 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          hasInfraExp === true
                            ? 'bg-[#2563eb] border-[#3b82f6] text-white'
                            : 'bg-[#111a2c] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        있음
                      </button>
                      <button
                        type="button"
                        onClick={() => setHasInfraExp(false)}
                        className={`py-2.5 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                          hasInfraExp === false
                            ? 'bg-[#2563eb] border-[#3b82f6] text-white'
                            : 'bg-[#111a2c] border-white/10 text-slate-300 hover:border-white/25'
                        }`}
                      >
                        없음
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-[#111a2c] border border-white/10 rounded-xl p-4">
                {suitability ? (
                  <div>
                    <span
                      className={`inline-block text-xs font-extrabold mb-1 ${
                        suitability.tone === 'emerald'
                          ? 'text-emerald-400'
                          : suitability.tone === 'amber'
                          ? 'text-amber-300'
                          : 'text-[#38bdf8]'
                      }`}
                    >
                      {suitability.badge}
                    </span>
                    <p className="text-sm font-bold text-white mb-1">{suitability.title}</p>
                    <p className="text-xs text-slate-300 leading-relaxed">{suitability.desc}</p>
                  </div>
                ) : (
                  <div className="text-xs text-slate-400">
                    <span className="block text-lg font-bold text-slate-500 mb-0.5">–</span>
                    항목을 선택하면 결과가 표시됩니다.
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Selection Steps */}
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-4">선발 절차</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {GOODMIT_SELECTION_STEPS.map((step) => (
                <div key={step.num} className="bg-[#f8fafc] border border-slate-200 rounded-xl p-5">
                  <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-[#0b1220] text-white text-xs font-bold tabular-nums mb-3">
                    {step.num}
                  </span>
                  <h4 className="text-sm sm:text-base sm:text-lg font-bold text-slate-900 mb-1.5">
                    {step.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          07 — 2027 OPERATION SCHEDULE
      ========================================================= */}
      <section
        id="schedule-2027"
        className="bg-[#f1f5f9] text-slate-900 py-16 md:py-24 border-t border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="block text-xs font-bold uppercase tracking-widest text-[#2563eb] mb-3">
              07 · 2027 SCHEDULE
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
              2027년 운영 일정 예정
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              상반기 1기, 하반기 2기로 연 2회 운영할 예정입니다. 아래 일정은 예정이며, 확정 일정은
              모집공고로 안내합니다.
            </p>
          </div>

          {/* Timeline Chart */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7 mb-6 overflow-x-auto">
            <div className="min-w-[760px]">
              {/* Legend */}
              <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-slate-600 mb-5">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-xs bg-amber-400" />
                  모집·선발
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-xs bg-[#2563eb]" />
                  교육 (6개월)
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-xs bg-emerald-500" />
                  취업지원
                </span>
              </div>

              {/* Month Headers */}
              <div className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1 text-center text-xs font-bold text-slate-500 pb-2 border-b border-slate-200 tabular-nums">
                {GOODMIT_TIMELINE_MONTHS.map((m, idx) => (
                  <div key={`${m}-${idx}`}>{m}</div>
                ))}
              </div>

              {/* Cohort Rows */}
              <div className="space-y-4 pt-4">
                {GOODMIT_TIMELINE_TRACKS.map((track) => (
                  <div key={track.label} className="space-y-1.5">
                    <div className="text-xs font-extrabold text-slate-900">{track.label}</div>
                    <div className="grid grid-cols-[repeat(15,minmax(0,1fr))] gap-1 h-8 items-center">
                      <div
                        style={{
                          gridColumn: `${track.recruitCols[0]} / span ${track.recruitCols[1]}`,
                        }}
                        className="h-7 rounded-md bg-amber-100 border border-amber-300 text-amber-900 text-xs font-bold flex items-center justify-center truncate px-2"
                      >
                        {track.label} 모집·선발
                      </div>
                      <div
                        style={{
                          gridColumn: `${track.eduCols[0]} / span ${track.eduCols[1]}`,
                        }}
                        className="h-7 rounded-md bg-[#2563eb] text-white text-xs font-bold flex items-center justify-center truncate px-2"
                      >
                        {track.label} 교육
                      </div>
                      <div
                        style={{
                          gridColumn: `${track.careerCols[0]} / span ${track.careerCols[1]}`,
                        }}
                        className="h-7 rounded-md bg-emerald-100 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center justify-center truncate px-2"
                      >
                        {track.label} 취업지원
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 2 Cohort Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {GOODMIT_TIMELINE_TRACKS.map((track) => (
              <div key={track.label} className="bg-white border border-slate-200 rounded-2xl p-6">
                <div className="flex items-baseline justify-between gap-2 mb-2">
                  <span className="text-sm font-bold text-[#2563eb]">{track.label}</span>
                  <span className="text-xs font-bold text-slate-500">{track.capacity}</span>
                </div>
                <div className="text-xl font-bold text-slate-900 tabular-nums mb-1">
                  {track.period}
                </div>
                <p className="text-xs sm:text-sm text-slate-600">{track.recruit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================
          08 — LEADING COMPANY: GOODMIT
      ========================================================= */}
      <section
        id="leading-company"
        className="bg-white text-slate-900 py-16 md:py-24 border-t border-slate-200/70"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <span className="block text-xs font-bold uppercase tracking-widest text-[#2563eb] mb-3">
              08 · LEADING ENTERPRISE
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900 mb-3">
              선도기업 굿모닝아이텍(주)
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-600 leading-relaxed">
              멀티 클라우드·가상화·정보보안·빅데이터·AI 분야 IT 인프라 전문기업. 공공·금융·제조·유통·서비스
              고객사에 토털 솔루션을 제공합니다.
            </p>
          </div>

          {/* 5 Company Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
            {GOODMIT_COMPANY_STATS.map((stat) => (
              <div key={stat.label} className="bg-slate-50 border border-slate-200 rounded-xl p-5">
                <div className="text-2xl font-extrabold text-slate-900 tabular-nums mb-1">
                  {stat.value}
                </div>
                <span className="text-xs font-medium text-slate-500">{stat.label}</span>
              </div>
            ))}
          </div>

          <div className="text-xs sm:text-sm font-semibold text-slate-600 mb-8">
            2021 일자리창출 정부포상 대통령표창 · VMware by Broadcom 파트너 · Veeam Platinum Partner
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="bg-[#f8fafc] border border-slate-200 rounded-2xl p-6">
              <div className="flex items-center gap-2 text-xs font-bold text-[#2563eb] mb-1.5">
                <Building2 className="w-4 h-4" />
                <span>선도기업</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1.5">굿모닝아이텍(주)</h3>
              <p className="text-xs sm:text-sm text-slate-600">
                과정 설계·운영·평가 총괄, 모집·선발, 채용연계
              </p>
            </div>

            <div className="bg-[#f8fafc] border border-slate-200 rounded-2xl p-6">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-1.5">
                <Building2 className="w-4 h-4" />
                <span>운영지원기관</span>
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1.5">대한상공회의소</h3>
              <p className="text-xs sm:text-sm text-slate-600">
                모집 홍보, HRD-Net 행정, 취업특강·취업플랫폼 지원
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
