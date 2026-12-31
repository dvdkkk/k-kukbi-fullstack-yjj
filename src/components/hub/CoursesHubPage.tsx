import React, { useEffect, useState } from 'react';
import { ArrowRight, Calendar, Clock, Users } from 'lucide-react';
import { COURSE_SUMMARY, METRIC_CARDS } from '../../data/bootcampData';
import { T3Q_HERO_SUMMARY } from '../../data/t3qMobilityData';
import {
  fetchScheduleD8,
  fetchScheduleD9,
  fetchScheduleD10,
  fetchScheduleD11,
} from '../../utils/googleSheetSchedule';
import { ScrollReveal, StaggerContainer, StaggerItem } from '../ScrollReveal';
import hubHeroCampus from '../../assets/images/hub_hero_campus_1798082497736.jpg';
import fullstackThumb from '../../assets/images/ai_chip_bg_1785136049070.jpg';
import cloudThumb from '../../assets/images/hub_cloud_infra_1798082498666.jpg';
import goodmitThumb from '../../assets/images/hub_goodmit_server_1798082498812.jpg';
import mobilityThumb from '../../assets/images/t3q_hero_bg_1798079651536.jpg';

interface CoursesHubPageProps {
  onOpenApplication: () => void;
}

type CourseFilter = 'all' | 'dev' | 'cloud' | 'mobility';

interface HubCourseItem {
  id: string;
  index: string;
  navLabel: string;
  filterKey: Exclude<CourseFilter, 'all'>;
  trackMeta: string;
  title: string;
  summary: string;
  href: string;
  image: string;
  imageAlt: string;
  duration: string;
  time: string;
  capacity: string;
  originalTuition: string;
  finalTuition: string;
  stipend: string;
  scheduleKey: 'fullstack' | 'cloud' | 'goodmit' | 'mobility';
  fallbackSchedule: string;
}

const HUB_COURSES: HubCourseItem[] = [
  {
    id: 'fullstack',
    index: '01',
    navLabel: 'AI풀스택개발',
    filterKey: 'dev',
    trackMeta: 'K-Digital Training · Java·LLM·RAG',
    title: '엔터프라이즈 Java 풀스택 AI 서비스 개발 (LLM·RAG)',
    summary:
      'Java·Spring·React 핵심 개발 역량에 LLM·RAG 기반 AI 서비스 개발과 엔터프라이즈 실무 프로젝트를 더해 바로 투입 가능한 풀스택 개발자로 성장합니다.',
    href: '/fullstack.html',
    image: fullstackThumb,
    imageAlt: 'AI 칩과 소프트웨어 개발 인프라 이미지',
    duration: '6개월 과정',
    time: '09:00~17:50 (월-금)',
    capacity: COURSE_SUMMARY.capacity,
    originalTuition: COURSE_SUMMARY.originalPrice,
    finalTuition: COURSE_SUMMARY.discountedPrice,
    stipend: COURSE_SUMMARY.stipendNote,
    scheduleKey: 'fullstack',
    fallbackSchedule: COURSE_SUMMARY.duration,
  },
  {
    id: 'cloud',
    index: '02',
    navLabel: 'AI클라우드',
    filterKey: 'cloud',
    trackMeta: 'K-Digital Training · 디지털 신기술',
    title: '하이브리드 클라우드 기반 AI 서비스 플랫폼운영 엔지니어 양성과정',
    summary:
      '프라이빗 클라우드(vSphere)와 AWS를 연결한 운영환경에서 컨테이너 배포, Kubernetes·GitOps, 장애 대응, AI 서비스 호스팅까지 1,000시간 훈련합니다.',
    href: '/cloud.html',
    image: cloudThumb,
    imageAlt: '하이브리드 클라우드 데이터센터 서버 환경',
    duration: '6개월 · 1,000시간',
    time: '09:00~17:50 (월-금)',
    capacity: COURSE_SUMMARY.capacity,
    originalTuition: '9,633,112원',
    finalTuition: COURSE_SUMMARY.discountedPrice,
    stipend: '최대 월 80만원 지원',
    scheduleKey: 'cloud',
    fallbackSchedule: '2027.01.18 [6개월 과정]',
  },
  {
    id: 'goodmit',
    index: '03',
    navLabel: 'AI솔루션엔지니어(선도)',
    filterKey: 'cloud',
    trackMeta: '첨단산업·디지털 선도기업 아카데미 · 굿모닝아이텍(주)',
    title: '가상화 기반 Solution Engineer Academy',
    summary:
      '굿모닝아이텍(주)가 직접 과정을 설계하고 채용전형으로 연계하는 연 2회·기수당 20명 소수 정예 가상화·솔루션 엔지니어 양성 과정입니다.',
    href: '/goodmit-cloud.html',
    image: goodmitThumb,
    imageAlt: '고밀도 엔터프라이즈 가상화 서버 및 광케이블 장비',
    duration: '6개월 · 965시간',
    time: '09:00~18:00 (100% 집체)',
    capacity: '20명',
    originalTuition: '17,514,750원',
    finalTuition: '0 ~ 50만원',
    stipend: '30 ~ 80만원 지원',
    scheduleKey: 'goodmit',
    fallbackSchedule: '2027.01.18 [6개월 과정]',
  },
  {
    id: 'mobility',
    index: '04',
    navLabel: '모빌리티AI',
    filterKey: 'mobility',
    trackMeta: 'K-Digital Training · AI Campus · 티쓰리큐(T3Q)',
    title: T3Q_HERO_SUMMARY.courseTitle,
    summary:
      '교통 데이터 분석부터 Vision AI 객체 감지, 디지털 트윈, LLM Agent 기반 통합 교통관제까지 실무 프로젝트로 완성합니다.',
    href: '/t3q-mobility.html',
    image: mobilityThumb,
    imageAlt: '자율주행 스마트 도로와 AI 교통관제 야경',
    duration: '약 4개월 과정',
    time: T3Q_HERO_SUMMARY.time,
    capacity: T3Q_HERO_SUMMARY.capacity,
    originalTuition: T3Q_HERO_SUMMARY.originalTuition,
    finalTuition: T3Q_HERO_SUMMARY.finalTuition,
    stipend: T3Q_HERO_SUMMARY.stipend,
    scheduleKey: 'mobility',
    fallbackSchedule: T3Q_HERO_SUMMARY.period,
  },
];

const FILTER_OPTIONS: { id: CourseFilter; label: string }[] = [
  { id: 'all', label: '전체 과정' },
  { id: 'dev', label: '개발·AI' },
  { id: 'cloud', label: '클라우드·인프라' },
  { id: 'mobility', label: '모빌리티AI' },
];

export const CoursesHubPage: React.FC<CoursesHubPageProps> = ({ onOpenApplication }) => {
  const [activeFilter, setActiveFilter] = useState<CourseFilter>('all');
  const [schedules, setSchedules] = useState<Record<HubCourseItem['scheduleKey'], string>>({
    fullstack: COURSE_SUMMARY.duration,
    cloud: '2027.01.18 [6개월 과정]',
    goodmit: '2027.01.18 [6개월 과정]',
    mobility: T3Q_HERO_SUMMARY.period,
  });

  useEffect(() => {
    let active = true;

    Promise.all([
      fetchScheduleD8(COURSE_SUMMARY.duration),
      fetchScheduleD9('2027.01.18 [6개월 과정]'),
      fetchScheduleD10('2027.01.18 [6개월 과정]'),
      fetchScheduleD11(T3Q_HERO_SUMMARY.period),
    ]).then(([fullstackVal, cloudVal, goodmitVal, mobilityVal]) => {
      if (!active) return;
      setSchedules((prev) => ({
        ...prev,
        fullstack: fullstackVal || prev.fullstack,
        cloud: cloudVal || prev.cloud,
        goodmit: goodmitVal || prev.goodmit,
        mobility: mobilityVal || prev.mobility,
      }));
    });

    return () => {
      active = false;
    };
  }, []);

  const visibleCourses =
    activeFilter === 'all'
      ? HUB_COURSES
      : HUB_COURSES.filter((course) => course.filterKey === activeFilter);

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-[#0a0b0d] text-gray-100 font-sans">
      {/* SECTION 1: Mother Page Hero */}
      <section className="relative pt-24 sm:pt-28 pb-16 sm:pb-20 border-b border-white/10 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={hubHeroCampus}
            alt="한국정보교육원 실무 교육 환경"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center opacity-55"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0d] via-[#0a0b0d]/80 to-[#0a0b0d]/70" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0b0d]/90 via-[#0a0b0d]/55 to-[#0a0b0d]/70" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-semibold text-[#c5a47e] tracking-wide mb-4">
              한국정보교육원 · 실업자 국비지원 교육과정
            </p>
            <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-white leading-[1.15] [text-wrap:balance]">
              현업이 원하는 실무 역량,
              <br />
              4가지 핵심 트랙을 한눈에
            </h1>
            <p className="mt-5 text-base sm:text-lg text-gray-300 font-medium leading-relaxed max-w-2xl">
              AI 풀스택 개발부터 하이브리드 클라우드, 선도기업 가상화 아카데미, 모빌리티AI까지.
              자신의 목표 직무와 일정에 맞는 국비지원 과정을 비교하고 바로 살펴보세요.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#courses"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#c5a47e] hover:bg-[#d4b692] text-black font-bold text-sm transition-colors whitespace-nowrap"
              >
                <span>전체 과정 둘러보기</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenApplication}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>과정 선택 상담 신청</span>
              </button>
            </div>
          </div>

          {/* 3 Institute Proof Metrics (from METRIC_CARDS) */}
          <div className="mt-14 pt-8 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {METRIC_CARDS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight tabular-nums">
                  {metric.value}
                </p>
                <p className="text-sm font-semibold text-[#c5a47e]">{metric.label}</p>
                <p className="text-xs text-gray-400">{metric.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 2: 4-Course Unified Directory */}
      <section
        id="courses"
        className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto scroll-mt-20"
      >
        <ScrollReveal direction="up" distance={24}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-white/10">
            <div>
              <p className="text-xs font-semibold text-[#c5a47e] mb-2">
                모집 중인 국비지원 과정 · 총 {HUB_COURSES.length}개 트랙
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight [text-wrap:balance]">
                현재 개설된 전체 교육과정
              </h2>
            </div>

            {/* Interactive Segmented Filter Control */}
            <div
              className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#14161c] border border-white/10 overflow-x-auto max-w-full"
              role="tablist"
              aria-label="과정 분야 필터"
            >
              {FILTER_OPTIONS.map((option) => {
                const isActive = activeFilter === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveFilter(option.id)}
                    className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#c5a47e] text-black font-bold'
                        : 'text-gray-300 hover:text-white hover:bg-white/[0.06]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <StaggerContainer
          staggerDelay={0.08}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-7 items-stretch"
        >
          {visibleCourses.map((course) => (
            <StaggerItem key={course.id} direction="up" className="h-full">
              <article className="group h-full flex flex-col rounded-2xl bg-[#12141a] border border-white/10 hover:border-[#c5a47e]/50 transition-colors overflow-hidden">
                <a
                  href={course.href}
                  className="relative block aspect-[16/9] overflow-hidden bg-[#181b24]"
                >
                  <img
                    src={course.image}
                    alt={course.imageAlt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12141a] via-[#12141a]/25 to-transparent" />
                </a>

                <div className="flex-1 flex flex-col p-6 sm:p-7">
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-2.5">
                    <span className="font-bold text-[#c5a47e] tabular-nums">{course.index}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{course.trackMeta}</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    <a
                      href={course.href}
                      className="hover:text-[#c5a47e] transition-colors"
                    >
                      {course.navLabel}
                    </a>
                  </h3>

                  <p className="mt-1.5 text-sm font-semibold text-gray-200 leading-snug">
                    {course.title}
                  </p>

                  <p className="mt-3 text-sm text-gray-400 leading-relaxed flex-1">
                    {course.summary}
                  </p>

                  <dl className="mt-6 pt-5 border-t border-white/10 space-y-2.5 text-xs sm:text-sm">
                    <div className="flex items-start justify-between gap-4">
                      <dt className="inline-flex items-center gap-1.5 text-gray-400 shrink-0">
                        <Calendar className="w-3.5 h-3.5 text-[#c5a47e]" />
                        <span>개강일정</span>
                      </dt>
                      <dd className="font-semibold text-gray-100 text-right whitespace-pre-line tabular-nums">
                        {schedules[course.scheduleKey]}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <dt className="inline-flex items-center gap-1.5 text-gray-400 shrink-0">
                        <Clock className="w-3.5 h-3.5 text-[#c5a47e]" />
                        <span>기간·시간</span>
                      </dt>
                      <dd className="font-medium text-gray-200 text-right tabular-nums">
                        {course.duration} · {course.time}
                      </dd>
                    </div>

                    <div className="flex items-center justify-between gap-4">
                      <dt className="inline-flex items-center gap-1.5 text-gray-400 shrink-0">
                        <Users className="w-3.5 h-3.5 text-[#c5a47e]" />
                        <span>모집인원</span>
                      </dt>
                      <dd className="font-semibold text-gray-200 text-right tabular-nums">
                        {course.capacity}
                      </dd>
                    </div>

                    <div className="flex items-baseline justify-between gap-4 pt-1">
                      <dt className="text-gray-400 shrink-0">자비부담금</dt>
                      <dd className="text-right tabular-nums">
                        <span className="text-xs text-gray-500 line-through mr-2">
                          {course.originalTuition}
                        </span>
                        <span className="text-base sm:text-lg font-extrabold text-[#c5a47e]">
                          {course.finalTuition}
                        </span>
                      </dd>
                    </div>
                  </dl>

                  <div className="mt-6 flex items-center gap-3">
                    <a
                      href={course.href}
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-white/[0.07] hover:bg-[#c5a47e] text-white hover:text-black font-bold text-sm transition-colors whitespace-nowrap"
                    >
                      <span>과정 상세보기</span>
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* SECTION 3: Quick Comparison Table */}
      <section className="py-16 sm:py-20 bg-[#0e1015] border-t border-white/10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <ScrollReveal direction="up" distance={24} className="mb-8">
            <p className="text-xs font-semibold text-[#c5a47e] mb-2">과정 비교</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              4개 과정 핵심 정보 비교
            </h2>
          </ScrollReveal>

          <ScrollReveal direction="up" distance={20} delay={0.08}>
            <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#12141a]">
              <table className="w-full min-w-[760px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-xs font-semibold text-gray-400">
                    <th className="py-4 px-5">과정명</th>
                    <th className="py-4 px-4">교육기간</th>
                    <th className="py-4 px-4">모집정원</th>
                    <th className="py-4 px-4">자비부담금</th>
                    <th className="py-4 px-4">훈련장려금</th>
                    <th className="py-4 px-5 text-right">상세페이지</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.07] text-sm">
                  {HUB_COURSES.map((course) => (
                    <tr
                      key={course.id}
                      className="hover:bg-white/[0.03] transition-colors"
                    >
                      <td className="py-4 px-5">
                        <a
                          href={course.href}
                          className="font-bold text-white hover:text-[#c5a47e] transition-colors"
                        >
                          {course.navLabel}
                        </a>
                        <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">
                          {course.trackMeta}
                        </p>
                      </td>
                      <td className="py-4 px-4 text-gray-200 tabular-nums whitespace-nowrap">
                        {course.duration}
                      </td>
                      <td className="py-4 px-4 text-gray-200 tabular-nums whitespace-nowrap">
                        {course.capacity}
                      </td>
                      <td className="py-4 px-4 font-bold text-[#c5a47e] tabular-nums whitespace-nowrap">
                        {course.finalTuition}
                      </td>
                      <td className="py-4 px-4 text-gray-300 tabular-nums">
                        {course.stipend}
                      </td>
                      <td className="py-4 px-5 text-right whitespace-nowrap">
                        <a
                          href={course.href}
                          className="inline-flex items-center gap-1 text-xs font-bold text-gray-200 hover:text-[#c5a47e] transition-colors"
                        >
                          <span>바로가기</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
};
