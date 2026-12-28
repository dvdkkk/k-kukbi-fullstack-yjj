import React, { useState } from 'react';
import { FAQ_ITEMS } from '../data/bootcampData';
import { FaqItem } from '../types';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { ScrollReveal, StaggerContainer, StaggerItem } from './ScrollReveal';

interface FaqSectionProps {
  onOpenApplication: () => void;
  items?: FaqItem[];
  variant?: 'default' | 'cloud' | 'goodmit' | 't3q';
}

export const FaqSection: React.FC<FaqSectionProps> = ({
  items = FAQ_ITEMS,
  variant = 'default',
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(1);

  const toggleFaq = (id: number) => {
    setOpenFaq(openFaq === id ? null : id);
  };

  if (variant === 'cloud' || variant === 'goodmit') {
    return (
      <section
        id="faq"
        className="bg-[#f1f5f9] text-slate-900 py-16 md:py-24 border-t border-slate-200/70 w-full max-w-full"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            {variant === 'goodmit' ? (
              <span className="block text-xs font-bold uppercase tracking-widest text-[#2563eb] mb-3">
                09 · FAQ
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-widest mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                09 — FAQ
              </span>
            )}
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
              자주 묻는 질문
            </h2>
          </div>

          <div className="space-y-4">
            {items.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl bg-white border transition-all ${
                    isOpen ? 'border-blue-300 shadow-sm' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(item.id)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 font-black text-sm flex items-center justify-center shrink-0">
                        Q
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900">
                        {item.question}
                      </h3>
                    </div>

                    <div className="p-2 rounded-lg bg-slate-100 text-slate-500 shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-blue-600" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 border-t border-slate-100">
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-3 pl-11">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  if (variant === 't3q') {
    return (
      <section
        id="faq"
        className="bg-[#0e0f14] text-gray-100 py-16 md:py-24 border-t border-white/10 w-full max-w-full"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#a78bfa] px-3.5 py-1 rounded-full bg-[#8b5cf6]/10 border border-[#8b5cf6]/25 mb-3">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              자주 묻는 질문
            </h2>
          </div>

          <div className="space-y-4">
            {items.map((item) => {
              const isOpen = openFaq === item.id;
              return (
                <div
                  key={item.id}
                  className={`rounded-2xl border transition-all ${
                    isOpen
                      ? 'bg-[#171923] border-[#8b5cf6]/60 shadow-xl shadow-[#8b5cf6]/10'
                      : 'bg-[#14161f] border-white/10 hover:border-white/20'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(item.id)}
                    aria-expanded={isOpen}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-[#8b5cf6]/15 border border-[#8b5cf6]/30 text-[#c4b5fd] font-black text-sm flex items-center justify-center shrink-0">
                        Q
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                        {item.question}
                      </h3>
                    </div>

                    <div className="p-2 rounded-lg bg-white/5 text-gray-400 shrink-0">
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-[#a78bfa]" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 border-t border-white/5">
                      <p className="text-xs sm:text-sm text-gray-200 leading-relaxed pt-3 pl-11">
                        {item.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="faq" className="py-16 md:py-24 bg-[#0a0b0d] relative border-t border-[#c5a47e]/15 overflow-hidden w-full max-w-full">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal direction="up" distance={30}>
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#c5a47e] px-3.5 py-1 rounded-full bg-[#c5a47e]/10 border border-[#c5a47e]/20 inline-block mb-3">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
              자주 묻는 질문
            </h2>
            <p className="mt-3 text-base sm:text-lg text-gray-300 font-medium leading-relaxed">
              수강 신청 전 가장 궁금해하시는<br />질문과 답변을 정리했습니다.
            </p>
          </div>
        </ScrollReveal>

        <StaggerContainer className="max-w-3xl mx-auto space-y-4" staggerDelay={0.08}>
          {items.map((item) => {
            const isOpen = openFaq === item.id;
            return (
              <StaggerItem key={item.id} direction="up">
                <div
                  className={`rounded-2xl transition-all border ${
                    isOpen
                      ? 'bg-[#12141a] border-[#c5a47e]/50 shadow-xl shadow-[#c5a47e]/10'
                      : 'bg-[#12141a] border-[#c5a47e]/15 hover:border-[#c5a47e]/30'
                  }`}
                >
                  <button
                    onClick={() => toggleFaq(item.id)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-[#c5a47e]/10 text-[#c5a47e] font-black text-sm flex items-center justify-center shrink-0">
                        Q
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-white">
                        {item.question}
                      </h3>
                    </div>

                    <div className="p-2 rounded-lg bg-white/5 text-gray-400 shrink-0">
                      {isOpen ? <ChevronUp className="w-5 h-5 text-[#c5a47e]" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-2 border-t border-white/5">
                      <div className="flex items-start gap-3 bg-[#181a22] p-4 rounded-xl border border-white/5">
                        <span className="w-6 h-6 rounded bg-[#c5a47e]/20 text-[#c5a47e] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                          A
                        </span>
                        <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>
    </section>
  );
};

