import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Check,
  ChevronDown,
  Clock,
  Info,
  Lightbulb,
  Users,
} from 'lucide-react';
import { T3Q_ALUMNI_EMPLOYMENT } from '../../data/t3qEmploymentData';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../ScrollReveal';
import { fetchScheduleD11 } from '../../utils/googleSheetSchedule';
import {
  T3Q_AI_USE_CASES,
  T3Q_CAREER_SUPPORT_STEPS,
  T3Q_CURRICULUM_STEPS,
  T3Q_GROWTH_DATA,
  T3Q_HERO_SUMMARY,
  T3Q_JOB_FIELDS,
  T3Q_JOB_ROLES_OVERVIEW,
  T3Q_KEY_POINTS,
  T3Q_POSTER_CURRICULUM_FLOW,
  T3Q_POSTER_PROJECTS,
  T3Q_POSTER_TARGETS,
  T3Q_RECOMMENDED_TARGETS,
} from '../../data/t3qMobilityData';
import t3qHeroBg from '../../assets/images/t3q_hero_bg_1798079651536.jpg';
import t3qPosterBanner from '../../assets/images/t3q_poster_banner.gif';
import t3qStoppedVehicle from '../../assets/images/t3q_stopped_vehicle.gif';
import t3qWrongWay from '../../assets/images/t3q_wrong_way.gif';
import t3qPedestrianAlert from '../../assets/images/t3q_pedestrian_alert.gif';

interface T3qMobilityLandingSectionsProps {
  onOpenApplication: () => void;
}

const USE_CASE_IMAGES: Record<string, { src: string; alt: string }> = {
  stopped: {
    src: t3qStoppedVehicle,
    alt: '도로 위 정지 차량을 AI 카메라가 감지하는 일러스트',
  },
  'wrong-way': {
    src: t3qWrongWay,
    alt: '역주행 차량의 이동 경로를 AI 관제 카메라가 분석하는 일러스트',
  },
  pedestrian: {
    src: t3qPedestrianAlert,
    alt: '횡단보도 및 차도 진입 보행자를 AI CCTV가 감지하는 일러스트',
  },
};

function KeyPointIllustration({ id }: { id: number }) {
  if (id === 1) {
    return (
      <svg viewBox="0 0 96 96" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" fill="none" aria-hidden="true">
        <circle cx="48" cy="48" r="30" stroke="#8b5cf6" strokeWidth="1.75" strokeDasharray="4 4" opacity="0.65" />
        <circle cx="48" cy="48" r="19" stroke="#a78bfa" strokeWidth="2" />
        <ellipse cx="48" cy="48" rx="9" ry="19" stroke="#c4b5fd" strokeWidth="1.5" />
        <path d="M29 48H67" stroke="#c4b5fd" strokeWidth="1.5" />
        <circle cx="48" cy="18" r="4" fill="#a78bfa" />
        <circle cx="78" cy="48" r="3.5" fill="#818cf8" />
        <circle cx="24" cy="66" r="3.5" fill="#c4b5fd" />
        <path d="M48 18L63 33M78 48L67 48M24 66L34 59" stroke="#a78bfa" strokeWidth="1.5" />
      </svg>
    );
  }
  if (id === 2) {
    return (
      <svg viewBox="0 0 96 96" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" fill="none" aria-hidden="true">
        <rect x="16" y="22" width="44" height="50" rx="6" stroke="#a78bfa" strokeWidth="1.8" />
        <rect x="34" y="34" width="46" height="40" rx="6" fill="#171625" stroke="#c4b5fd" strokeWidth="1.8" />
        <path d="M44 64V52M54 64V44M64 64V49M72 64V40" stroke="#a78bfa" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M24 34H42M24 44H30M24 54H30" stroke="#818cf8" strokeWidth="2" strokeLinecap="round" />
        <path d="M43 44L54 39L64 43L72 36" stroke="#e9d5ff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (id === 3) {
    return (
      <svg viewBox="0 0 96 96" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" fill="none" aria-hidden="true">
        <path d="M24 34V24H34M62 24H72V34M72 62V72H62M34 72H24V62" stroke="#a78bfa" strokeWidth="2.2" strokeLinecap="round" />
        <rect x="30" y="34" width="36" height="28" rx="6" stroke="#c4b5fd" strokeWidth="1.8" />
        <circle cx="48" cy="48" r="8" stroke="#a78bfa" strokeWidth="2" />
        <circle cx="48" cy="48" r="3" fill="#e9d5ff" />
        <path d="M18 48H28M68 48H78" stroke="#818cf8" strokeWidth="1.6" strokeDasharray="3 3" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 96 96" className="w-16 h-16 sm:w-20 sm:h-20 shrink-0" fill="none" aria-hidden="true">
      <circle cx="48" cy="48" r="28" stroke="#8b5cf6" strokeWidth="1.8" opacity="0.65" />
      <circle cx="48" cy="48" r="18" stroke="#a78bfa" strokeWidth="1.8" />
      <circle cx="48" cy="48" r="8" stroke="#c4b5fd" strokeWidth="2" />
      <circle cx="48" cy="48" r="2.8" fill="#f3e8ff" />
      <path d="M48 48L68 28" stroke="#a78bfa" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M63 28H69V34" stroke="#c4b5fd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AnimatedGrowthChart() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const [growthPct, setGrowthPct] = useState(0);
  const [endCount, setEndCount] = useState(6);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsInView(true);
        }
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;
    const duration = 1800;
    let rafId = 0;

    const tick = (ts: number) => {
      if (startTime === null) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      setGrowthPct(Math.round(817 * eased));
      setEndCount(Math.round(6 + (55 - 6) * eased));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView]);

  return (
    <div
      ref={containerRef}
      className="max-w-xl mx-auto rounded-2xl bg-[#11131a] border border-white/10 px-4 sm:px-8 pt-8 pb-6 shadow-2xl"
    >
      <svg
        viewBox="0 0 480 210"
        className="w-full h-auto overflow-visible font-sans"
        role="img"
        aria-label="자율주행 시범운행지구 확대 추이: 2020년 6개에서 2025년 55개로 817% 증가"
        style={{ fontFamily: 'inherit' }}
      >
        <defs>
          <linearGradient id="t3qGrowthArea" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id="t3qGrowthStroke" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#818cf8" />
            <stop offset="60%" stopColor="#a78bfa" />
            <stop offset="100%" stopColor="#e879f9" />
          </linearGradient>
          <filter id="t3qGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <clipPath id="t3qAreaReveal">
            <motion.rect
              x="112"
              y="0"
              height="180"
              initial={{ width: 0 }}
              animate={isInView ? { width: 266 } : { width: 0 }}
              transition={{ duration: 1.65, ease: [0.16, 1, 0.3, 1] }}
            />
          </clipPath>
        </defs>

        {/* Horizontal grid lines */}
        <motion.line
          x1="56"
          y1="164"
          x2="424"
          y2="164"
          stroke="#334155"
          strokeWidth="1.2"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5 }}
        />
        <motion.line
          x1="56"
          y1="112"
          x2="424"
          y2="112"
          stroke="#1e293b"
          strokeWidth="1"
          strokeDasharray="4 4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        />
        <motion.line
          x1="56"
          y1="60"
          x2="424"
          y2="60"
          stroke="#1e293b"
          strokeWidth="1"
          strokeDasharray="4 4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        />

        {/* Animated gradient area fill clipped left-to-right */}
        <path
          d="M112 152 C 195 148, 280 120, 368 48 L368 164 L112 164 Z"
          fill="url(#t3qGrowthArea)"
          clipPath="url(#t3qAreaReveal)"
        />

        {/* Subtle glowing shadow curve */}
        <motion.path
          d="M112 152 C 195 148, 280 120, 368 48"
          stroke="#a78bfa"
          strokeWidth="7"
          strokeLinecap="round"
          fill="none"
          opacity="0.28"
          filter="url(#t3qGlow)"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 1.65, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Main crisp curve stroke */}
        <motion.path
          d="M112 152 C 195 148, 280 120, 368 48"
          stroke="url(#t3qGrowthStroke)"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          initial={{ pathLength: 0 }}
          animate={isInView ? { pathLength: 1 } : { pathLength: 0 }}
          transition={{ duration: 1.65, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Dashed vertical guide line at 2025 */}
        <motion.line
          x1="368"
          y1="56"
          x2="368"
          y2="164"
          stroke="#c084fc"
          strokeWidth="1"
          strokeDasharray="3 4"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 0.45 } : { opacity: 0 }}
          transition={{ duration: 0.6, delay: 1.15 }}
        />

        {/* 817% Highlight Pill */}
        <motion.g
          style={{ transformOrigin: '242px 87px' }}
          initial={{ opacity: 0, scale: 0.7, y: 10 }}
          animate={
            isInView
              ? { opacity: 1, scale: [0.7, 1.08, 1], y: 0 }
              : { opacity: 0, scale: 0.7, y: 10 }
          }
          transition={{ duration: 0.75, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <rect
            x="196"
            y="71"
            width="92"
            height="32"
            rx="16"
            fill="#4c1d95"
            stroke="#c4b5fd"
            strokeWidth="1.4"
          />
          <text
            x="242"
            y="92"
            textAnchor="middle"
            fill="#f5f3ff"
            fontSize="14"
            fontWeight="800"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {isInView ? `${growthPct}%` : '0%'}
          </text>
        </motion.g>

        {/* Start Point (2020) */}
        <motion.g
          style={{ transformOrigin: '112px 152px' }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          <circle cx="112" cy="152" r="6" fill="#818cf8" stroke="#0f172a" strokeWidth="2.5" />
          <text
            x="112"
            y="135"
            textAnchor="middle"
            fill="#cbd5e1"
            fontSize="14"
            fontWeight="700"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {T3Q_GROWTH_DATA.startValue}
          </text>
          <text x="112" y="188" textAnchor="middle" fill="#94a3b8" fontSize="13" fontWeight="600">
            {T3Q_GROWTH_DATA.startYear}
          </text>
        </motion.g>

        {/* End Point (2025) with continuous soft radar pulse */}
        <motion.g
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
        >
          {isInView && (
            <motion.circle
              cx="368"
              cy="48"
              r="7.5"
              fill="none"
              stroke="#e879f9"
              strokeWidth="2"
              initial={{ r: 7.5, opacity: 0.85 }}
              animate={{ r: 22, opacity: 0 }}
              transition={{ duration: 1.9, repeat: Infinity, ease: 'easeOut', delay: 1.4 }}
            />
          )}
          <motion.circle
            cx="368"
            cy="48"
            r="7.5"
            fill="#c084fc"
            stroke="#f5f3ff"
            strokeWidth="2.5"
            style={{ transformOrigin: '368px 48px' }}
            animate={isInView ? { scale: [1, 1.22, 1] } : { scale: 1 }}
            transition={{ duration: 0.65, delay: 1.55 }}
          />
          <text
            x="368"
            y="28"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="20"
            fontWeight="800"
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {isInView ? `${endCount}개` : '6개'}
          </text>
          <text x="368" y="188" textAnchor="middle" fill="#e2e8f0" fontSize="13" fontWeight="700">
            {T3Q_GROWTH_DATA.endYear}
          </text>
        </motion.g>
      </svg>

      <p className="mt-2 text-xs text-slate-400">
        {T3Q_GROWTH_DATA.source}
      </p>
    </div>
  );
}

export const T3qMobilityLandingSections: React.FC<T3qMobilityLandingSectionsProps> = ({
  onOpenApplication,
}) => {
  const [openStepIndex, setOpenStepIndex] = useState<number | null>(0);
  const [liveSchedule, setLiveSchedule] = useState<string>(T3Q_HERO_SUMMARY.period);

  useEffect(() => {
    let active = true;
    fetchScheduleD11(T3Q_HERO_SUMMARY.period).then((value) => {
      if (active && value) {
        setLiveSchedule(value);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const marqueeRow1 = T3Q_ALUMNI_EMPLOYMENT.slice(0, 30);
  const marqueeRow2 = T3Q_ALUMNI_EMPLOYMENT.slice(30, 60);
  const doubledRow1 = [...marqueeRow1, ...marqueeRow1];
  const doubledRow2 = [...marqueeRow2, ...marqueeRow2];

  const scrollToCurriculum = () => {
    const el = document.getElementById('curriculum');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-[#0b0c10] text-gray-100 font-sans">
      {/* SECTION 1: Hero Banner & White Course Summary Card */}
      <section id="hero" className="relative w-full bg-[#f8fafc] pt-16 sm:pt-[72px]">
        <div className="relative w-full h-[300px] sm:h-[360px] lg:h-[420px] bg-[#080c14] overflow-hidden">
          <img
            src={t3qHeroBg}
            alt="자율주행 스마트 도로와 AI 교통관제 야경"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#070b14]/90 via-[#070b14]/55 to-[#070b14]/75" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070b14]/85 via-transparent to-[#070b14]/50" />

          <div className="absolute inset-0 flex flex-col justify-between max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
            <div>
              <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-sky-400/70 bg-sky-500/15 backdrop-blur-sm text-sky-200 text-xs font-bold tracking-wide">
                {T3Q_HERO_SUMMARY.kicker}
              </span>
            </div>

            <div className="pb-4 sm:pb-6">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] drop-shadow-[0_4px_20px_rgba(0,0,0,0.45)] [text-wrap:balance]">
                {T3Q_HERO_SUMMARY.heroTitle}
              </h1>
            </div>
          </div>
        </div>

        {/* White Info Card Below Banner */}
        <div className="bg-white border-b border-slate-200 shadow-sm">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 sm:pt-9 pb-5">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-start">
              {/* Left Column */}
              <div className="lg:col-span-6 space-y-5">
                <div>
                  <span className="inline-block text-xs font-bold text-[#2563eb] mb-1.5">
                    {T3Q_HERO_SUMMARY.campus}
                  </span>
                  <h2 className="text-lg sm:text-xl font-bold text-slate-900 leading-snug tracking-tight [text-wrap:balance]">
                    {T3Q_HERO_SUMMARY.courseTitle}
                  </h2>
                </div>

                <div className="grid grid-cols-2 gap-3 max-w-md">
                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3">
                    <span className="block text-xs font-medium text-slate-500 mb-1">
                      {T3Q_HERO_SUMMARY.startLabel}
                    </span>
                    <div className="flex items-center gap-1.5 text-[#2563eb] font-extrabold text-base sm:text-lg tabular-nums">
                      <Clock className="w-4 h-4 shrink-0" />
                      <span>{T3Q_HERO_SUMMARY.startDday}</span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-4 py-3">
                    <span className="block text-xs font-medium text-slate-500 mb-1">
                      {T3Q_HERO_SUMMARY.capacityLabel}
                    </span>
                    <div className="flex items-center gap-1.5 text-slate-900 font-extrabold text-base sm:text-lg tabular-nums">
                      <Users className="w-4 h-4 text-slate-500 shrink-0" />
                      <span>{T3Q_HERO_SUMMARY.capacity}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-5">
                <dl className="space-y-2.5 text-sm">
                  <div className="flex items-start gap-4">
                    <dt className="w-20 shrink-0 font-medium text-slate-500 text-xs sm:text-sm pt-0.5">
                      {T3Q_HERO_SUMMARY.periodLabel}
                    </dt>
                    <dd className="flex items-start gap-1.5 font-bold text-slate-900 tabular-nums">
                      <span className="whitespace-pre-line">{liveSchedule}</span>
                      <span
                        title="개강 및 종료 일정은 내부 운영 사정에 따라 일부 조정될 수 있습니다."
                        className="inline-flex text-sky-500 pt-0.5 shrink-0"
                      >
                        <Info className="w-3.5 h-3.5" />
                      </span>
                    </dd>
                  </div>

                  <div className="flex items-center gap-4">
                    <dt className="w-20 shrink-0 font-medium text-slate-500 text-xs sm:text-sm">
                      {T3Q_HERO_SUMMARY.timeLabel}
                    </dt>
                    <dd className="font-bold text-slate-900 tabular-nums">
                      {T3Q_HERO_SUMMARY.time}
                    </dd>
                  </div>

                  <div className="flex items-center gap-4">
                    <dt className="w-20 shrink-0 font-medium text-slate-500 text-xs sm:text-sm">
                      {T3Q_HERO_SUMMARY.tuitionLabel}
                    </dt>
                    <dd className="flex items-baseline gap-2 tabular-nums">
                      <span className="text-sm text-slate-400 line-through font-medium">
                        {T3Q_HERO_SUMMARY.originalTuition}
                      </span>
                      <span className="text-2xl font-black text-slate-900">
                        {T3Q_HERO_SUMMARY.finalTuition}
                      </span>
                    </dd>
                  </div>

                  <div className="flex items-center gap-4">
                    <dt className="w-20 shrink-0 font-medium text-slate-500 text-xs sm:text-sm">
                      {T3Q_HERO_SUMMARY.stipendLabel}
                    </dt>
                    <dd className="font-bold text-slate-900">
                      {T3Q_HERO_SUMMARY.stipend}
                    </dd>
                  </div>
                </dl>

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <button
                    type="button"
                    onClick={onOpenApplication}
                    className="flex-1 h-12 rounded-xl bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-extrabold text-base transition-colors cursor-pointer shadow-sm"
                  >
                    수강신청
                  </button>
                  <button
                    type="button"
                    onClick={scrollToCurriculum}
                    className="flex-1 h-12 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-bold text-sm transition-colors cursor-pointer"
                  >
                    커리큘럼 보기
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-3.5 border-t border-slate-100 flex justify-center">
              <button
                type="button"
                onClick={scrollToCurriculum}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
              >
                <span>커리큘럼 보기</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Market Insight & Growth Chart */}
      <section className="relative bg-[#0b0c10] py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <ScrollReveal direction="up" distance={28}>
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-400/15 border border-amber-300/30 shadow-[0_0_30px_rgba(251,191,36,0.25)] mb-7">
              <Lightbulb className="w-7 h-7 text-amber-300" />
            </div>

            <p className="text-base sm:text-lg font-medium text-gray-300 leading-relaxed">
              모빌리티 산업의 AI 전환이
              <br />
              빨라지고 있습니다.
            </p>

            <h2 className="mt-3 text-2xl sm:text-4xl font-extrabold text-white leading-snug tracking-tight [text-wrap:balance]">
              AI는 도로 위의 위험을
              <br />
              어떻게 찾아낼까요?
            </h2>

            <div className="mx-auto my-8 flex flex-col items-center gap-1.5" aria-hidden="true">
              <span className="w-1 h-1 rounded-full bg-slate-500" />
              <span className="w-1 h-1 rounded-full bg-slate-500" />
              <span className="w-1 h-1 rounded-full bg-slate-500" />
            </div>

            <p className="text-base sm:text-lg font-bold text-white mb-6">
              {T3Q_GROWTH_DATA.title}
            </p>
          </ScrollReveal>

          {/* Animated SVG Growth Curve Chart */}
          <AnimatedGrowthChart />

          <ScrollReveal direction="up" distance={24} delay={0.1}>
            <p className="mt-10 text-base sm:text-lg text-gray-300 font-medium leading-relaxed">
              정지 차량, 역주행, 보행자 진입 등
              <br />
              도로 위 돌발 상황을 AI로 분석합니다.
            </p>
            <p className="mt-3 text-xl sm:text-2xl font-extrabold text-white leading-snug [text-wrap:balance]">
              교통 데이터를 분석하고 AI 관제에 적용하는
              <br />
              <span className="text-[#c4b5fd]">모빌리티 AX 융합가</span>로 성장하세요.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* SECTION 3: Course Preview Poster (수업 맛보기 이미지) */}
      <section className="bg-[#181920] py-16 sm:py-24 px-3 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-[820px] mx-auto bg-white text-slate-900 rounded-2xl overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.55)]">
          {/* Poster Header */}
          <div className="relative bg-gradient-to-br from-[#0e1019] via-[#131626] to-[#1e1538] pt-10 sm:pt-14 pb-9 sm:pb-12 px-6 sm:px-10 overflow-hidden">
            <div
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-violet-500/20 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-0 left-0 w-64 h-64 rounded-full bg-sky-500/10 blur-3xl"
              aria-hidden="true"
            />

            <ScrollReveal direction="up" distance={24} className="relative z-10 max-w-xl">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-lg bg-white/[0.06] border border-white/10 backdrop-blur-sm mb-5">
                <span className="font-extrabold text-sm sm:text-base tracking-tight text-white">
                  T3Q
                </span>
                <span className="text-slate-500 text-xs font-bold">×</span>
                <span className="font-extrabold text-sm sm:text-base tracking-tight text-sky-300">
                  유티정보
                </span>
              </div>

              <div className="mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-violet-200 text-xs font-bold tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-300" />
                  K-Digital Training · AI Campus
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold leading-[1.2] tracking-tight text-white [text-wrap:balance]">
                모빌리티 AX 융합가
              </h2>
              <p className="mt-2 text-base sm:text-lg font-bold bg-gradient-to-r from-violet-300 via-indigo-200 to-sky-300 bg-clip-text text-transparent">
                (자율주행·교통관제 Vision AI)
              </p>

              <p className="mt-4 text-sm sm:text-base font-medium text-slate-300 leading-relaxed max-w-md">
                교통 데이터 분석부터 AI 기반 통합 관제까지
                <br />
                지능형 교통 서비스를 구현하는 교육과정
              </p>
            </ScrollReveal>

            <ScrollReveal
              direction="up"
              distance={28}
              delay={0.12}
              className="relative z-10 mt-7 sm:mt-8 rounded-2xl p-1.5 bg-gradient-to-br from-white/95 via-indigo-50/95 to-violet-50/95 shadow-[0_20px_60px_rgba(99,102,241,0.28)] ring-1 ring-white/20"
            >
              <div className="rounded-xl overflow-hidden bg-white">
                <img
                  src={t3qPosterBanner}
                  alt="지능형 교통관제와 자율주행 AI 시스템을 표현한 일러스트"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/9] object-cover"
                />
              </div>
            </ScrollReveal>
          </div>

          {/* 01. 직무 이해 */}
          <div className="px-6 sm:px-10 py-14 sm:py-16 bg-[#0d0f17] text-white border-t border-white/[0.08]">
            <ScrollReveal direction="up" distance={24} className="text-center max-w-2xl mx-auto">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-violet-200 text-xs font-bold tracking-widest uppercase">
                01 · 직무 이해
              </span>
              <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-white leading-snug tracking-tight [text-wrap:balance]">
                교통 현장의 문제를 발견하고
                <br />
                AI로 해결하는 모빌리티 융합가란?
              </h3>
              <p className="mt-3 text-sm sm:text-base text-slate-400 font-medium leading-relaxed">
                모빌리티 AX 융합가는 교통·이동 환경에 대한 이해를 바탕으로 AI 기술을 접목하여
                지능형 교통 서비스와 관제 시스템을 개발하는 전문가입니다.
              </p>
            </ScrollReveal>

            <StaggerContainer staggerDelay={0.08} className="mt-9 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {T3Q_JOB_ROLES_OVERVIEW.map((role) => (
                <StaggerItem key={role.num} direction="up">
                  <div className="group h-full rounded-2xl border border-white/[0.09] bg-gradient-to-br from-white/[0.05] to-white/[0.015] p-5 sm:p-6 transition-all hover:border-violet-400/40 hover:bg-white/[0.06]">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500/30 to-violet-500/30 border border-violet-400/35 text-xs font-extrabold text-violet-200 tabular-nums">
                        {role.num}
                      </span>
                      <span className="text-base font-bold text-white tracking-tight">
                        {role.title}
                      </span>
                    </div>
                    <div className="space-y-1 text-xs sm:text-sm text-slate-300 leading-relaxed pl-11">
                      {role.lines.map((line, idx) => (
                        <p key={idx}>{line}</p>
                      ))}
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <ScrollReveal direction="up" distance={20} delay={0.1} className="mt-9 pt-6 border-t border-white/[0.08] text-center">
              <p className="text-sm sm:text-base font-medium text-slate-300 leading-relaxed">
                미래의 교통은 차량의 기술만으로 완성되지 않습니다.
                <br />
                <span className="text-white font-bold">
                  도로와 차량, 교통 인프라를 연결하는 AI 기술
                </span>
                이 필요합니다.
              </p>
            </ScrollReveal>
          </div>

          {/* Full-width Purple Divider Banner */}
          <div className="bg-gradient-to-r from-[#2e1065] via-[#4c1d95] to-[#312e81] px-6 sm:px-10 py-8 sm:py-10 text-center text-white">
            <ScrollReveal direction="up" distance={20}>
              <p className="text-lg sm:text-2xl font-extrabold leading-snug tracking-tight [text-wrap:balance]">
                교통을 이해하는 도메인 역량과
                <br />
                현장에 적용하는 AI 개발 역량의 융합
              </p>
            </ScrollReveal>
          </div>

          {/* 02. 교통 관제의 AI 활용 */}
          <div className="relative px-6 sm:px-10 py-14 sm:py-16 bg-[#0a0c13] text-white border-t border-white/[0.08] overflow-hidden">
            <div
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[560px] h-56 rounded-full bg-indigo-500/12 blur-3xl"
              aria-hidden="true"
            />
            <ScrollReveal direction="up" distance={24} className="relative z-10 text-center">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-indigo-500/15 border border-indigo-400/30 text-indigo-200 text-xs font-bold tracking-widest uppercase">
                02 · 교통 관제의 AI 활용
              </span>
              <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-white leading-snug tracking-tight [text-wrap:balance]">
                교통 현장의 위험 상황을
                <br />
                AI로 감지하고 관제를 지원합니다.
              </h3>
            </ScrollReveal>

            <div className="relative z-10 mt-10 space-y-5">
              {T3Q_AI_USE_CASES.map((item, idx) => {
                const media = USE_CASE_IMAGES[item.id];
                const isReversed = idx % 2 === 1;
                const badgeColor =
                  item.accent === 'rose'
                    ? 'bg-rose-500/15 text-rose-200 border-rose-400/35'
                    : item.accent === 'indigo'
                      ? 'bg-sky-500/15 text-sky-200 border-sky-400/35'
                      : 'bg-violet-500/15 text-violet-200 border-violet-400/35';
                const accentText =
                  item.accent === 'rose'
                    ? 'text-rose-300'
                    : item.accent === 'indigo'
                      ? 'text-sky-300'
                      : 'text-violet-300';

                return (
                  <ScrollReveal
                    key={item.id}
                    direction={isReversed ? 'right' : 'left'}
                    distance={24}
                    delay={idx * 0.05}
                  >
                    <div
                      className={`rounded-2xl bg-[#121521]/90 border border-white/[0.09] hover:border-white/20 transition-all shadow-xl shadow-black/30 p-4 sm:p-5 flex flex-col ${
                        isReversed ? 'sm:flex-row-reverse' : 'sm:flex-row'
                      } gap-5 sm:gap-6 items-center`}
                    >
                      <div className="w-full sm:w-[48%] shrink-0 rounded-xl p-1 bg-white/95 shadow-[0_12px_32px_rgba(15,23,42,0.45)] ring-1 ring-white/20">
                        <div className="rounded-lg overflow-hidden bg-white">
                          <img
                            src={media.src}
                            alt={media.alt}
                            referrerPolicy="no-referrer"
                            className="w-full aspect-[4/3] object-cover"
                          />
                        </div>
                      </div>

                      <div className="flex-1 w-full">
                        <span
                          className={`inline-flex items-center px-2.5 py-1 rounded-md border text-xs font-bold mb-3 ${badgeColor}`}
                        >
                          {item.num}. {item.title}
                        </span>
                        <p className="text-sm sm:text-base font-bold text-white leading-relaxed">
                          {item.description}
                        </p>
                        <div className="mt-4 pt-3.5 border-t border-white/[0.08]">
                          <p className={`text-xs font-bold mb-2 ${accentText}`}>
                            {item.techLabel}
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {item.techs.map((tech) => (
                              <span
                                key={tech}
                                className="inline-flex items-center px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/10 text-xs font-medium text-slate-200"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>

          {/* 02. Curriculum Visual Flow */}
          <div className="px-6 sm:px-10 py-14 sm:py-16 bg-[#0f111a] text-white border-t border-white/[0.08] overflow-hidden">
            <ScrollReveal direction="up" distance={24} className="text-center">
              <span className="inline-flex items-center px-3.5 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-violet-200 text-xs font-bold tracking-widest uppercase">
                02 · Curriculum
              </span>
              <h3 className="mt-4 text-2xl sm:text-3xl font-extrabold text-white leading-snug tracking-tight [text-wrap:balance]">
                교통 데이터 분석부터
                <br />
                AI 기반 교통관제 구현까지
              </h3>
            </ScrollReveal>

            <div className="mt-10 max-w-xl mx-auto relative">
              <div
                className="hidden sm:block absolute left-1/2 top-5 bottom-5 w-px bg-gradient-to-b from-indigo-500/70 via-violet-400/60 to-fuchsia-500/70 -translate-x-1/2"
                aria-hidden="true"
              />
              <div className="space-y-3.5">
                {T3Q_POSTER_CURRICULUM_FLOW.map((item, idx) => {
                  const isEven = idx % 2 === 1;
                  return (
                    <ScrollReveal
                      key={item.title}
                      direction={isEven ? 'right' : 'left'}
                      distance={20}
                      delay={idx * 0.04}
                    >
                      <div
                        className={`relative flex items-center gap-3 sm:gap-5 ${
                          isEven ? 'sm:flex-row-reverse sm:text-right' : 'sm:flex-row sm:text-left'
                        }`}
                      >
                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(139,92,246,0.35)] ring-4 ring-[#0f111a] z-10 sm:mx-auto tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </div>
                        <div className="flex-1 rounded-2xl border border-white/[0.09] bg-white/[0.035] hover:border-violet-400/40 hover:bg-white/[0.055] transition-all px-5 py-3.5 sm:w-[calc(50%-2.25rem)]">
                          <h4 className="text-sm sm:text-base font-bold text-white">{item.title}</h4>
                          <p className="text-xs sm:text-sm text-slate-400 mt-1">{item.subtitle}</p>
                        </div>
                      </div>
                    </ScrollReveal>
                  );
                })}
              </div>
            </div>
          </div>

          {/* PROJECT 01 ~ 03 Purple Band */}
          <div className="bg-gradient-to-b from-[#3b0764] via-[#4c1d95] to-[#5b21b6] px-6 sm:px-12 py-12 sm:py-16 text-white">
            <StaggerContainer staggerDelay={0.1} className="space-y-5">
              {T3Q_POSTER_PROJECTS.map((project) => (
                <StaggerItem key={project.badge} direction="up">
                  <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-5 sm:p-7">
                    <span className="inline-block px-3 py-1 rounded-md bg-white text-[#4c1d95] font-extrabold text-xs tracking-wider mb-3">
                      {project.badge}
                    </span>
                    <h4 className="text-lg sm:text-xl font-bold text-white leading-snug mb-3">
                      {project.title}
                    </h4>
                    <ul className="space-y-1.5 text-sm text-violet-100 leading-relaxed">
                      {project.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2">
                          <span className="text-violet-300 mt-0.5">·</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* 취업 직무 분야 */}
          <div className="px-6 sm:px-10 py-14 sm:py-16 bg-[#0d0f17] text-white border-t border-white/[0.08]">
            <ScrollReveal direction="up" distance={24} className="text-center mb-9">
              <span className="inline-block text-xs font-bold uppercase tracking-widest text-violet-300 mb-2.5">
                CAREER TRACKS
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                취업 직무 분야
              </h3>
            </ScrollReveal>

            <StaggerContainer staggerDelay={0.07} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {T3Q_JOB_FIELDS.map((field, idx) => (
                <StaggerItem key={field.title} direction="up">
                  <div className="group h-full rounded-2xl bg-gradient-to-br from-white/[0.05] to-white/[0.015] border border-white/[0.09] hover:border-violet-400/40 transition-all p-5">
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <h4 className="text-base font-bold text-white tracking-tight">
                        {field.title}
                      </h4>
                      <span className="text-xs font-bold text-violet-300/80 tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {field.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>

          {/* 우선 권장 대상 (inside poster) */}
          <div className="px-6 sm:px-12 py-12 sm:py-16 bg-white border-t border-slate-100">
            <ScrollReveal direction="up" distance={24}>
              <h3 className="text-center text-xl sm:text-2xl font-extrabold text-slate-900 flex items-center justify-center gap-3 mb-7">
                <span className="text-[#6d28d9] text-xs" aria-hidden="true">◆</span>
                <span>우선 권장 대상</span>
                <span className="text-[#6d28d9] text-xs" aria-hidden="true">◆</span>
              </h3>
            </ScrollReveal>

            <StaggerContainer staggerDelay={0.06} className="max-w-lg mx-auto space-y-3">
              {T3Q_POSTER_TARGETS.map((target) => (
                <StaggerItem key={target} direction="up">
                  <div className="flex items-start gap-2.5 text-sm font-bold text-slate-800">
                    <span className="w-5 h-5 rounded-full bg-[#4f46e5] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3 stroke-[3]" />
                    </span>
                    <span>{target}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <ScrollReveal direction="up" distance={16} delay={0.1}>
              <div className="mt-7 max-w-lg mx-auto rounded-xl bg-[#f5f3ff] border border-violet-200 px-5 py-3.5 text-center">
                <p className="text-xs sm:text-sm font-bold text-[#4c1d95] leading-relaxed">
                  ※ 비전공자도 IT 관련 학습 경험이나 프로젝트로 역량을 확인할 수 있다면 지원할 수 있습니다.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* SECTION 4: 핵심 POINT */}
      <section className="relative bg-gradient-to-b from-[#201633] via-[#11101a] to-[#0b0c10] py-20 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-violet-500/20">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal direction="up" distance={28} className="text-center mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#a78bfa] mb-3">
              핵심 POINT
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-snug tracking-tight [text-wrap:balance]">
              모빌리티의 AI 전환
              <br />
              교통 데이터를 분석하는 역량이 중요합니다.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-gray-300 font-medium leading-relaxed max-w-xl mx-auto">
              교통 환경에서 발생하는 다양한 데이터를 분석하고,
              <br className="hidden sm:block" />
              AI 기술을 활용해 안전한 이동 환경을 구현하는 역량을 키웁니다.
            </p>
          </ScrollReveal>

          <StaggerContainer staggerDelay={0.09} className="divide-y divide-white/10 border-t border-b border-white/10">
            {T3Q_KEY_POINTS.map((point) => (
              <StaggerItem key={point.id} direction="up">
                <div className="py-8 sm:py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                  <div className="max-w-xl">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#7c3aed]/25 border border-[#a78bfa]/50 text-[#ddd6fe] text-xs font-bold mb-3 tabular-nums">
                      {point.id}
                    </span>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {point.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                      {point.description}
                    </p>
                  </div>

                  <div className="self-end sm:self-center">
                    <KeyPointIllustration id={point.id} />
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 5: 우선 권장 대상 (Dark 4-Column Cards) */}
      <section className="bg-[#0b0c10] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal direction="up" distance={28} className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#a78bfa] mb-3">
              우선 권장 대상
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight [text-wrap:balance]">
              기존 개발 역량을 모빌리티AI 분야로 확장하고 싶은 분
            </h2>
          </ScrollReveal>

          <StaggerContainer staggerDelay={0.08} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {T3Q_RECOMMENDED_TARGETS.map((item, idx) => (
              <StaggerItem key={idx} direction="up">
                <div className="h-full rounded-2xl bg-[#14161f] border border-white/10 p-6 flex flex-col items-center text-center justify-center min-h-[156px] hover:border-[#8b5cf6]/50 transition-colors">
                  <span className="w-7 h-7 rounded-full bg-[#7c3aed]/20 border border-[#a78bfa]/40 text-[#c4b5fd] flex items-center justify-center mb-4">
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  </span>
                  <p className="text-sm font-bold text-gray-100 leading-relaxed [text-wrap:balance]">
                    {item}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* SECTION 6: 수료 후, 이런 곳으로 취업합니다 */}
      <section className="bg-[#0e0f14] py-20 sm:py-24 border-t border-white/5 overflow-hidden">
        <ScrollReveal direction="up" distance={28} className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            수료 후, <span className="text-[#c084fc]">이런 곳으로 취업합니다</span>
          </h2>
        </ScrollReveal>

        <ScrollReveal direction="none" duration={0.7} delay={0.08} className="relative w-full overflow-hidden space-y-4">
          <div className="flex gap-4 w-max animate-[t3qMarquee_68s_linear_infinite] hover:[animation-play-state:paused] px-4">
            {doubledRow1.map((record, idx) => (
              <div
                key={`r1-${record.id}-${idx}`}
                className="w-64 sm:w-72 shrink-0 rounded-xl bg-[#161822] border border-white/10 p-4 sm:p-5 text-left hover:border-violet-400/40 transition-colors"
              >
                <p className="text-base font-bold text-white truncate">
                  {record.companyName}
                </p>
                <p className="mt-1.5 text-xs text-gray-400 line-clamp-2 leading-relaxed">
                  {record.courseName}
                </p>
              </div>
            ))}
          </div>

          <div className="flex gap-4 w-max animate-[t3qMarqueeReverse_76s_linear_infinite] hover:[animation-play-state:paused] px-4">
            {doubledRow2.map((record, idx) => (
              <div
                key={`r2-${record.id}-${idx}`}
                className="w-64 sm:w-72 shrink-0 rounded-xl bg-[#161822] border border-white/10 p-4 sm:p-5 text-left hover:border-violet-400/40 transition-colors"
              >
                <p className="text-base font-bold text-white truncate">
                  {record.companyName}
                </p>
                <p className="mt-1.5 text-xs text-gray-400 line-clamp-2 leading-relaxed">
                  {record.courseName}
                </p>
              </div>
            ))}
          </div>

          <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-[#0e0f14] to-transparent z-10" />
          <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-[#0e0f14] to-transparent z-10" />
        </ScrollReveal>

        <style>{`
          @keyframes t3qMarquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes t3qMarqueeReverse {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }
        `}</style>
      </section>

      {/* SECTION 7: 취업지원 */}
      <section className="bg-[#0b0c10] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <ScrollReveal direction="up" distance={28} className="text-center mb-14">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#a78bfa] mb-3">
              취업지원
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              수료 후까지 이어지는 취업지원시스템
            </h2>
          </ScrollReveal>

          <div className="relative">
            <div
              className="hidden lg:block absolute left-0 right-0 top-[29px] h-px bg-gradient-to-r from-[#7c3aed]/40 via-[#a78bfa]/70 to-[#7c3aed]/40"
              aria-hidden="true"
            />

            <StaggerContainer staggerDelay={0.1} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-5">
              {T3Q_CAREER_SUPPORT_STEPS.map((step) => (
                <StaggerItem key={step.step} direction="up">
                  <div className="relative">
                    <div className="flex items-center gap-2 mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-400">
                        {step.step}
                      </span>
                    </div>
                    <div className="hidden lg:block w-2.5 h-2.5 rounded-full bg-[#a78bfa] shadow-[0_0_12px_rgba(167,139,250,0.85)] mb-4 relative z-10" />

                    <div className="inline-block rounded-lg bg-[#4c1d95]/45 border border-[#8b5cf6]/40 px-2.5 py-1 mb-3">
                      <h3 className="text-base sm:text-lg font-bold text-[#e9d5ff] leading-snug">
                        {step.title}
                      </h3>
                    </div>

                    <ul className="space-y-1.5 text-sm text-gray-200 font-medium">
                      {step.items.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-[#a78bfa]">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* SECTION 8: 커리큘럼 (STEP 1 ~ STEP 11 Accordion) */}
      <section
        id="curriculum"
        className="bg-[#111218] py-20 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5 scroll-mt-20"
      >
        <div className="max-w-5xl mx-auto">
          <ScrollReveal direction="up" distance={28} className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#a78bfa] mb-3">
              커리큘럼
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-snug tracking-tight">
              전문가로 성장하는
              <br />
              실무완성 커리큘럼
            </h2>
          </ScrollReveal>

          <StaggerContainer staggerDelay={0.05} className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 items-start">
            {T3Q_CURRICULUM_STEPS.map((step, idx) => {
              const isOpen = openStepIndex === idx;
              return (
                <StaggerItem key={step.step} direction="up">
                  <div
                    className={`rounded-2xl border transition-all ${
                      isOpen
                        ? 'bg-[#22242b] border-[#8b5cf6]/60 shadow-xl shadow-black/40'
                        : 'bg-[#22242b]/90 border-white/10 hover:border-white/20 hover:bg-[#22242b]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setOpenStepIndex(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full p-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                    >
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#a78bfa]">
                            {step.step}
                          </span>
                          {step.isProject && (
                            <span className="text-[11px] font-bold text-[#c4b5fd] bg-[#5b21b6]/40 border border-[#8b5cf6]/40 px-2.5 py-0.5 rounded">
                              실무 프로젝트
                            </span>
                          )}
                        </div>
                        <h3 className="text-xl font-bold text-white tracking-tight leading-snug">
                          {step.title}
                        </h3>
                      </div>

                      <ChevronDown
                        className={`w-5 h-5 text-gray-400 shrink-0 mt-1 transition-transform ${
                          isOpen ? 'rotate-180 text-[#a78bfa]' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-1 border-t border-white/10">
                        <ul className="space-y-2 pt-4 text-sm text-gray-300 font-normal leading-snug">
                          {step.items.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <span className="text-[#a78bfa] text-xs mt-0.5">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>
    </div>
  );
};
